"""Build a static graph from the Markdown catalog. Python 3.10+ and Node 18+, offline."""

import json, re, subprocess, os, math, datetime, collections, itertools, unicodedata
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
TAXONOMY = json.loads((ROOT / "scripts/taxonomy.json").read_text(encoding="utf-8"))
AREAS = TAXONOMY["areas"]
CLUSTERS = TAXONOMY["clusters"]
SIMULATION = TAXONOMY["simulationClusters"]
FACETS = TAXONOMY["facets"]
TAGS = json.loads((ROOT / "scripts/tags.json").read_text(encoding="utf-8"))
SHORTLIST_LIMIT = 100

EXCLUDE = set(
    "a and of or to for with the without via in at from on by using as is are towards toward robot robots robotics robotic learning based task tasks agent agents an through language general generalist large model models via real world vision embodied environments policy policies simulation manipulation".split()
)
INDEX = "https://github.com/lylechan42/Robot-Agent-Atlas/tree/90bc3c189bc8f3d4acc93b4846155d2a5e3a133a"
PRIVATE = re.compile(
    r"(?:notion\.(?:so|com)|chatgpt\.com|chatgpt\.site|file:/|/Users/|/home/|/mnt/data/|n-[a-f0-9]{32}|gh[pousr]_[A-Za-z0-9_]{24,}|github_pat_[A-Za-z0-9_]+|[?&](?:token|key|signature|x-amz-signature)=)",
    re.I,
)


def require(condition, why):
    if not condition:
        raise ValueError(why)


def norm(s):
    return re.sub("[^a-z0-9一-龥]", "", unicodedata.normalize("NFKC", s).lower())


def urlcheck(s):
    u = urlparse(s)
    require(
        u.scheme == "https"
        and u.hostname
        and "." in u.hostname
        and not u.username
        and not PRIVATE.search(s)
        and not re.search(r'[\s<>"\\]', s),
        "Invalid source URL " + s,
    )


def load(path):
    src = path.read_text(encoding="utf-8")
    require(not PRIVATE.search(src), f"{path}: private link or local path")
    head, body = src.removeprefix("---\n").split("\n---\n", 1)
    p = {}
    for line in head.splitlines():
        k, v = line.split(": ", 1)
        require(
            k
            in "id name title date area topics source origin cites evidence report track secondary rua simulation simContribution simStudy validation grade idea trace comparisons".split()
            and k not in p,
            (path, k),
        )
        p[k] = json.loads(v)
    key = p["id"]
    require(re.fullmatch("[a-zA-Z0-9][a-zA-Z0-9_.-]*", key) and key == path.stem, path)
    require(p["area"] in AREAS and p["area"] == path.parent.name, path)
    require(
        all(
            isinstance(p[k], str) and p[k].strip() for k in ["title", "name", "source"]
        ),
        path,
    )
    require(
        isinstance(p["topics"], list)
        and p["topics"]
        and all(isinstance(t, str) and t.strip() for t in p["topics"])
        and len(set(p["topics"])) == len(p["topics"]),
        path,
    )
    require(
        all(t in TAGS for t in p["topics"]),
        f"{path}: add missing translations to scripts/tags.json",
    )
    require(p.get("track") in AREAS[p["area"]]["tracks"], f"{path}: unknown subfield")
    require(p.get("grade") in ("S", "A", "B", "C"), f"{path}: invalid priority")
    if "rua" in p:
        require(p["rua"] in CLUSTERS, f"{path}: unknown RUA cluster")
    if "simulation" in p:
        require(p["simulation"] in SIMULATION, f"{path}: unknown Simulation cluster")
        require(isinstance(p.get("simContribution"), dict), f"{path}: explain the simulation contribution")
        require(set(p["simContribution"]) == {"en", "zh"}, f"{path}: bilingual simulation evidence required")
        if "simStudy" in p:
            require(isinstance(p["simStudy"], str), f"{path}: expected a simulation study URL")
            urlcheck(p["simStudy"])
            require(urlparse(p["simStudy"]).fragment, f"{path}: link to the specific simulation study")
    else:
        require("simStudy" not in p and "simContribution" not in p, f"{path}: missing simulation cluster")
    if "secondary" in p:
        require(
            p["secondary"] in AREAS and p["secondary"] != p["area"],
            f"{path}: secondary must be a different research area",
        )
    if "validation" in p:
        experiments = p["validation"]
        require(
            isinstance(experiments, list) and experiments
            and all(k in ("sim", "hardware") for k in experiments)
            and len(experiments) == len(set(experiments)),
            f"{path}: invalid validation settings",
        )
    if "trace" in p:
        trace = p["trace"]
        require(
            p["origin"] == "atlas-index"
            and set(trace) == {"node", "depth", "url", "peer"},
            path,
        )
        require(re.fullmatch(r"[a-zA-Z0-9_.-]+", trace["node"]), path)
        require(trace["depth"] in ("L0", "L1", "L2", "L3", "L4"), path)
        urlcheck(trace["url"])
    idea = p.get("idea", {})
    require(set(idea) == {"zh", "en"}, f"{path}: requires English and Chinese ideas")
    require(isinstance(p.get("comparisons", []), list), path)
    contribution = p.get("simContribution")
    if contribution:
        require(all(contribution[k] != idea[k] for k in idea), f"{path}: give a specific simulation contribution")
    for pair in p.get("comparisons", []):
        require(set(pair) == {"id", "zh", "en"}, f"{path}: invalid comparison")
    texts = [idea, contribution] if contribution else [idea]
    for pair in texts + p.get("comparisons", []):
        for lang in ("en", "zh"):
            content = pair[lang]
            require(
                isinstance(content, str)
                and content.strip()
                and "\n" not in content
                and content != p["title"],
                f"{path}: missing {lang} text",
            )
            require(
                bool(re.search(r"[一-龥]", content)) == (lang == "zh"),
                f"{path}: check {lang} language",
            )
    if p.get("date"):
        val = p["date"]
        require(re.fullmatch(r"\d{4}(?:-\d\d(?:-\d\d)?)?", val), path)
        datetime.date.fromisoformat(val + "-01" * (2 - val.count("-")))
    p["date"] = p.get("date") or ""
    p.setdefault("origin", "public-source")
    require(p["origin"] in ["public-source", "atlas-index"], path)
    p.setdefault("evidence", {})
    p.setdefault("cites", [])
    require(isinstance(p["evidence"], dict) and isinstance(p["cites"], list), path)
    for u in [p["source"], *p["evidence"].values()] + (
        [p["report"]] if p.get("report") else []
    ):
        urlcheck(u)
    require(set(p["evidence"]) <= set(p["cites"]), f"{path}: evidence without citation")
    require(
        len(set(p["cites"])) == len(p["cites"]) and key not in p["cites"],
        f"{path}: duplicate or self citation",
    )
    if "arxiv.org/abs/" in p["source"]:
        require(
            re.sub(r"v\d+$", "", p["source"].split("/abs/")[1].split("?")[0]) == key,
            path,
        )
    # Supplementary notes stay in the source record. The site always uses the
    # independently written bilingual idea instead of truncating a reading note.
    p["hasNotes"] = "## 补充笔记" in body
    p["path"] = path.relative_to(ROOT).as_posix()
    return p


def validate_taxonomy():
    for collection in (CLUSTERS, SIMULATION):
        for cluster in collection.values():
            require(cluster["name"].strip(), "Missing cluster name")
            if collection is SIMULATION:
                require(cluster["zh"].strip(), "Missing Chinese simulation group")
            fields = ("question", "hint", "label") if collection is SIMULATION else ("question", "hint")
            for key in fields:
                texts = cluster[key]
                require(len(texts) == 2 and all(x.strip() for x in texts), key)
    for options in FACETS.values():
        for en, zh, tags in options.values():
            require(en and zh and tags and all(t in TAGS for t in tags), en)


def build_rows():
    validate_taxonomy()
    rows = [load(path) for path in sorted((ROOT / "papers").glob("*/*.md"))]
    for k in ("id", "title", "source"):
        seen = {}
        for row in rows:
            val = norm(row[k]) if k == "title" else row[k].lower().rstrip("/")
            require(
                val not in seen, f"Duplicate {k}: {val}, {seen.get(val)} + {row['id']}"
            )
            seen[val] = row["id"]
    index = {r["id"]: i for i, r in enumerate(rows)}
    require(
        sum(r["grade"] in ("S", "A") for r in rows) <= SHORTLIST_LIMIT,
        "S + A budget exceeded. Review an existing selection before promoting a new one.",
    )
    pairs = set()
    for row in rows:
        if "trace" in row:
            peer = row["trace"]["peer"]
            require(
                peer in index and peer != row["id"], f"Invalid comparison peer {peer}"
            )
        for record in row.get("comparisons", []):
            peer = record["id"]
            key = tuple(sorted([row["id"], peer]))
            require(
                peer in index and peer != row["id"] and key not in pairs,
                f"Invalid comparison {key}",
            )
            pairs.add(key)
        bad = set(row["cites"]) - index.keys()
        require(not bad, f"{row['id']} unknown references {bad}")
        row["cites"] = [index[k] for k in row["cites"]]
        row["group"] = list(AREAS).index(row["area"])
        row["tags"] = row.pop("topics")
        row["src"] = row.pop("source")
    return rows


def related(rows):
    """TF-IDF features of topics, title tokens, shared references. Independent from directed citations."""
    postings = collections.defaultdict(list)
    for i, p in enumerate(rows):
        words = set(re.findall(r"[a-z0-9]{3,}", p["title"].lower())) - EXCLUDE
        for token in [
            *("t:" + t for t in p["tags"]),
            *("w:" + w for w in words),
            *("r:" + str(r) for r in p["cites"]),
        ]:
            postings[token].append(i)
    sums = [collections.Counter() for _ in rows]
    length = [0.0] * len(rows)
    for token, ids in sorted(postings.items()):
        w = (
            {"w": 0.65, "t": 1.65, "r": 0.64}[token[0]]
            * (1 + math.log((1 + len(rows)) / (1 + len(ids))))
        ) ** 2
        for i in ids:
            length[i] += w
        for i, j in itertools.combinations(ids, 2):
            sums[i][j] += w
            sums[j][i] += w
    for i, p in enumerate(rows):

        def score(j):
            s = sums[i][j] / math.sqrt(length[i] * length[j])
            return s * (1.1 if p["area"] == rows[j]["area"] else 1)

        p["near"] = sorted(
            (j for j in sums[i] if score(j) > 0.035),
            key=lambda j: (-score(j), rows[j]["id"]),
        )[:12]


def main():
    rows = build_rows()
    related(rows)
    repo = os.getenv("GITHUB_REPOSITORY", "Yikai1/Robotics-Atlas")
    if repo:
        require(re.fullmatch(r"[\w.-]+/[\w.-]+", repo), "invalid repository")
    data = dict(
        groups=[v["name"] for v in AREAS.values()],
        tracks={k: v["tracks"] for k, v in AREAS.items()},
        clusters=CLUSTERS,
        simulationClusters=SIMULATION,
        facets=FACETS,
        translations=TAGS,
        areas=list(AREAS),
        papers=rows,
        repo=repo,
        credit=INDEX,
    )
    subprocess.run(
        ["node", str(ROOT / "scripts/layout.js")],
        input=json.dumps(data, ensure_ascii=False),
        text=True,
        check=True,
        cwd=ROOT,
    )
    print(
        len(rows),
        "records,",
        sum(len(p["cites"]) for p in rows),
        "citations,",
        sum(p["grade"] in ("S", "A") for p in rows),
        "shortlisted,",
        sum(bool(p.get("rua")) for p in rows),
        "RUA collection records,",
        sum("simulation" in p and "simStudy" not in p for p in rows),
        "Simulation records plus",
        sum("simStudy" in p for p in rows),
        "optional studies",
    )


if __name__ == "__main__":
    main()
