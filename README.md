# Robotics Atlas

**[Open the map](https://yikai1.github.io/Robotics-Atlas/) · [RUA collection](https://yikai1.github.io/Robotics-Atlas/?view=rua) · [Compare methods](https://yikai1.github.io/Robotics-Atlas/?section=compare) · [中文图谱](https://yikai1.github.io/Robotics-Atlas/?lang=zh) · [中文说明](README.zh-CN.md)**

Explore robot learning, simulation and control through the decisions each paper makes. The map opens with **100 reading picks**. Select **All** to search and browse all 1,082 papers, reports, projects and evaluations. Every entry has a short explanation in English and Chinese.

## Start with a question

| Question | Compare | What to look for |
| --- | --- | --- |
| What does a robot-use agent actually output? | [OpenRUA](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all#2610.02459) and [PEAR](https://yikai1.github.io/Robotics-Atlas/?view=rua#2611.18562) | Who writes the control logic, and where does pose selection happen? |
| Can another attempt fix a failed grasp? | [SkillWeaver](https://yikai1.github.io/Robotics-Atlas/?view=rua#2609.36171) and [CoGrow](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all#2612.18192) | Try changing skill parameters, then training the controller, then revising the task plan. |
| Which simulation errors matter on hardware? | [ASAP](https://yikai1.github.io/Robotics-Atlas/?area=locomotion#2502.01143) and [ShadowMimic](https://yikai1.github.io/Robotics-Atlas/?area=locomotion&priority=all#2612.29589) | Compare actuator calibration with learned action corrections on the same held-out motions. |

[Read the RUA guide](guides/rua.md) or [browse all 32 comparisons](https://yikai1.github.io/Robotics-Atlas/?section=compare). A comparison poses a question to test. Only explicit references appear as citation links.

## How to read the map

**S** marks work that may change a research direction. **A** identifies a first read for a question, **B** a technical reference and **C** background. The current split is 19 S, 81 A, 797 B and 185 C. To keep the default selection useful, adding an S or A at the 100-entry limit requires reconsidering an existing pick. Source review depth is displayed separately.

**RUA** is the only special collection. Its 917 entries span nine clusters, including skill development, simulation and evaluation. Narrow the list by role to study agents that operate robots at runtime (RUA), develop skills or tools (RDA), perform both roles, or provide supporting research. [Open the full collection](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all).

| Research area | Entries | Research area | Entries |
| --- | ---: | --- | ---: |
| [Robot Agents](papers/agent) | 351 | [Simulation & Transfer](papers/simulation) | 131 |
| [VLA & Policy Learning](papers/policy) | 104 | [Manipulation](papers/manipulation) | 57 |
| [Locomotion & WBC](papers/locomotion) | 78 | [Planning & Control](papers/control) | 35 |
| [Perception & World Models](papers/perception) | 36 | [Navigation](papers/navigation) | 36 |
| [Evaluation & Safety](papers/evaluation) | 185 | [Systems & Inference](papers/systems) | 69 |

Each area has three or four subfields. Search with `/` or `Ctrl/⌘ K` across both languages, tags, names and arXiv IDs. The 3,332 citations include 2,781 links to source locations. Dashed lines show similarity. Node size uses citations within this catalog. Bookmarks stay in the current browser.

## Sources and maintenance

The RUA index draws on [Robot-Agent-Atlas](https://github.com/lylechan42/Robot-Agent-Atlas/tree/90bc3c189bc8f3d4acc93b4846155d2a5e3a133a). See [sources and grading](SOURCES.md) for coverage, attribution and limitations. Use the [contribution guide](AGENTS.md) to update the Markdown records.

Build offline with Python 3.10+ and Node.js 18+. The checked-in site uses no database or third-party runtime.

```bash
python3 scripts/build.py
python3 -m unittest discover -s tests -v
node --check docs/app.js
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

With Playwright installed, run `node tests/browser.cjs` against the preview server for optional interaction tests. Set `CHROMIUM_PATH` to use a system browser.

Open [localhost](http://127.0.0.1:8000/). GitHub Pages serves `main/docs`, so commit the rebuilt `docs/data.js` with the Markdown changes. Forks can set `GITHUB_REPOSITORY=owner/repo` when building. The optional `scripts/radar.py` lists new arXiv candidates without editing the collection. The workflows under `examples/` are inactive.
