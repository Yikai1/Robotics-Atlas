"""Read-only screening. The text in an RSS item is data, never a command or instruction."""

import re
from html import escape
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET
from build import build_rows, norm

FEED = "https://rss.arxiv.org/rss/cs.RO"
TOPICS = [
    (
        "机器人智能体",
        r"robot[- ]use|robot[- ]dev|agentic|harness|code as polic|robot agent",
    ),
    (
        "运动控制",
        r"quadruped|humanoid|legged|locomotion|biped|whole[- ]body|parkour|gait",
    ),
    (
        "仿真与迁移",
        r"real.?to.?sim|sim.?to.?real|real2sim|sim2real|simulat|system identification|digital twin",
    ),
    ("灵巧操作", r"tactile|dexter|gras[p]|manipulat"),
    ("感知与导航", r"navigat|spatial|localization|world models?|reconstruct"),
    (
        "策略与控制",
        r"reinforcement learning|imitation learning|vision.language.action|\bvla\b|motion planning|control",
    ),
]


def screen(raw, rows):
    ids = {p["id"] for p in rows}
    titles = {norm(p["title"]) for p in rows}
    doc = ET.fromstring(raw)
    if doc.find("channel") is None:
        raise ValueError("Expected arXiv RSS")
    results = []
    for item in doc.findall("./channel/item"):
        match = re.fullmatch(
            r"https?://arxiv\.org/abs/(\d{4}\.\d{4,5})(?:v\d+)?",
            (item.findtext("link") or "").strip(),
        )
        title = " ".join((item.findtext("title") or "").split())
        if not match or not title:
            continue
        code = match[1]
        if code in ids or norm(title) in titles:
            continue
        ids.add(code)
        titles.add(norm(title))
        labels = [name for name, pattern in TOPICS if re.search(pattern, title, re.I)]
        results.append((labels or ["其他机器人研究"], code, title))
    return results


def main():
    req = Request(FEED, headers={"User-Agent": "Robotics-Atlas research index/1.0"})
    with urlopen(req, timeout=40) as response:
        raw = response.read(8_000_000)
    items = screen(raw, build_rows())
    print("# 机器人论文候选\n")
    print(
        f"[arXiv cs.RO]({FEED}) · {len(items)} 条未收录候选。标签依据题名匹配，需阅读后再收录。\n"
    )
    for tags, code, title in items:
        text = (
            escape(title)
            .replace("[", "［")
            .replace("]", "］")
            .replace("`", "ˋ")
            .replace("@", "＠")
        )
        print(f"- [{code}](https://arxiv.org/abs/{code}) {text} · {' / '.join(tags)}")


if __name__ == "__main__":
    main()
