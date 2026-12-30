# Robotics Atlas

**[Open the map](https://yikai1.github.io/Robotics-Atlas/) · [Simulation collection](https://yikai1.github.io/Robotics-Atlas/?view=simulation) · [RUA collection](https://yikai1.github.io/Robotics-Atlas/?view=rua) · [Compare methods](https://yikai1.github.io/Robotics-Atlas/?section=compare) · [中文图谱](https://yikai1.github.io/Robotics-Atlas/?lang=zh) · [中文说明](README.zh-CN.md)**

Explore robot learning, simulation and control through the decisions each paper makes. The map opens with **100 reading picks**. Select **All** to search and browse all 1,090 papers, reports, projects and evaluations. Every entry has a short explanation in English and Chinese.

## Start with a question

| Question | Compare | What to look for |
| --- | --- | --- |
| What does a robot-use agent actually output? | [OpenRUA](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all#2610.02459) and [PEAR](https://yikai1.github.io/Robotics-Atlas/?view=rua#2611.18562) | Who writes the control logic, and where does pose selection happen? |
| Can another attempt fix a failed grasp? | [SkillWeaver](https://yikai1.github.io/Robotics-Atlas/?view=rua#2609.36171) and [CoGrow](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all#2612.18192) | Try changing skill parameters, then training the controller, then revising the task plan. |
| Which simulation errors matter on hardware? | [ASAP](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=calibration#2502.01143) and [ShadowMimic](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=calibration&priority=all#2612.29589) | Compare actuator calibration with learned action corrections on the same held-out motions. |

[Read the Simulation guide](guides/simulation.md), [follow the RUA guide](guides/rua.md) or [browse all 56 comparisons](https://yikai1.github.io/Robotics-Atlas/?section=compare). A comparison poses a question to test. Only explicit references appear as citation links.

## How to read the map

**S** marks work that may change a research direction. **A** identifies a first read for a question, **B** a technical reference and **C** background. The current split is 19 S, 81 A, 805 B and 185 C. To keep the default selection useful, adding an S or A at the 100-entry limit requires reconsidering an existing pick. Source review depth is displayed separately.

### Collections

**[Simulation](https://yikai1.github.io/Robotics-Atlas/?view=simulation)** opens with 126 works on building, calibrating and testing simulators across nine groups. Start with the [reading guide](guides/simulation.md), [16 S/A picks](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=SA) or [19 comparisons](https://yikai1.github.io/Robotics-Atlas/?view=simulation&section=compare&priority=all). [Include component studies](https://yikai1.github.io/Robotics-Atlas/?view=simulation&studies=1) adds 12 application papers with independent simulation evidence. Find work that uses simulators in the full catalog under [Simulation trials](https://yikai1.github.io/Robotics-Atlas/?validation=sim&priority=all&section=list).

**[RUA](https://yikai1.github.io/Robotics-Atlas/?view=rua)** opens with 65 core S/A picks tagged for robot use (RUA) or development (RDA). Choose [S + A](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=SA) for 87 picks including related studies, or [All](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all) for 917 works in nine clusters. Filter by either role, their intersection or supporting work.

### Research areas

| Robot intelligence | Entries | Robot development | Entries |
| --- | ---: | --- | ---: |
| [Perception & World Modeling](papers/perception) | 46 | [Data & Demonstrations](papers/data) | 66 |
| [Task Planning & Reasoning](papers/agent) | 319 | [Simulation & Dynamics](papers/simulation) | 106 |
| [Policy Learning & Adaptation](papers/policy) | 151 | [Systems & Deployment](papers/systems) | 76 |
| [Motion Planning & Control](papers/control) | 64 | [Evaluation & Analysis](papers/evaluation) | 262 |

The eight areas contain 24 subfields. Each work has one primary contribution and up to one secondary area. The main Simulation view shares 86 records with RUA, or 94 including component studies. Each work counts once in the catalog. **Refine by** combines task, embodiment, method, transfer, validation and research focus. Try [locomotion and RL](https://yikai1.github.io/Robotics-Atlas/?task=locomotion&method=rl&priority=all) or [simulated and physical trials](https://yikai1.github.io/Robotics-Atlas/?view=simulation&validation=both&priority=all). Missing tags indicate incomplete coverage.

Search with `/` or `Ctrl/⌘ K` across both languages, tags, names and arXiv IDs. The 3,397 citations include 2,846 links to source locations. Dashed lines show similarity. Node size uses citations within this catalog. Bookmarks stay in the current browser.

## Sources and maintenance

The RUA index draws on [Robot-Agent-Atlas](https://github.com/lylechan42/Robot-Agent-Atlas/tree/90bc3c189bc8f3d4acc93b4846155d2a5e3a133a). See [sources and grading](SOURCES.md) for coverage, attribution and limitations. Use the [contribution guide](AGENTS.md) to update the Markdown records.

Build offline with Python 3.10+ and Node.js 18+. A fresh checkout needs a build before tests or preview. The static site uses no database or third-party runtime.

```bash
python3 scripts/build.py
python3 -m unittest discover -s tests -v
node --check docs/app.js
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

With Playwright installed, run `node tests/browser.cjs` against the preview server for optional interaction tests. Set `CHROMIUM_PATH` to use a system browser.

Open [localhost](http://127.0.0.1:8000/).

### Automatic publishing

Commit the Markdown records and any required taxonomy or tag edits. Git ignores the generated index and deployment marker. The [Pages workflow](.github/workflows/pages.yml) builds and checks pull requests, then publishes verified builds from `main` directly to GitHub Pages. The workflow can also be run manually on `main`. It never commits generated files to the repository.

Check [the workflow run](https://github.com/Yikai1/Robotics-Atlas/actions/workflows/pages.yml) and compare the [deployed revision](https://yikai1.github.io/Robotics-Atlas/revision.txt) with the commit SHA. The [live index](https://yikai1.github.io/Robotics-Atlas/data.js) stays at the same URL. Full notes link to the Markdown sources.

For forks, set **Settings → Pages → Source** to **GitHub Actions**. Actions supplies `GITHUB_REPOSITORY` automatically. When building locally for a fork, set `GITHUB_REPOSITORY=owner/repo`. The optional `scripts/radar.py` lists arXiv candidates without editing the collection. Its example workflow remains inactive.
