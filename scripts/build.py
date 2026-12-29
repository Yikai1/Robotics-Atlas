"""Build a static graph from the Markdown catalog. Python 3.10+ and Node 18+, offline."""

import json, re, subprocess, os, math, datetime, collections, itertools, unicodedata
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
AREAS = {
    "agent": "机器人智能体",
    "simulation": "物理仿真与迁移",
    "policy": "VLA 与策略学习",
    "manipulation": "操作与灵巧手",
    "locomotion": "运动与全身控制",
    "control": "规划与控制",
    "perception": "感知与世界模型",
    "navigation": "导航与空间推理",
    "evaluation": "评测与安全",
    "systems": "系统与推理部署",
}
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
            in "id name title date area topics source origin cites evidence report".split()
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
    m = re.search(r"^## 研究速览\s*\n(.+?)(?=\n## |\Z)", body, re.S | re.M)
    p["note"] = m.group(1).strip() if m else ""
    p["path"] = path.relative_to(ROOT).as_posix()
    return p


def build_rows():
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
    for row in rows:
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
    repo = os.getenv("GITHUB_REPOSITORY", "")
    if repo:
        require(re.fullmatch(r"[\w.-]+/[\w.-]+", repo), "invalid repository")
    data = dict(
        groups=list(AREAS.values()),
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
        sum(bool(p["note"]) for p in rows),
        "reading notes",
    )


if __name__ == "__main__":
    main()
