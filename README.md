# Robotics Atlas

**[在线图谱](https://yikai1.github.io/Robotics-Atlas/) · [RUA 专题](https://yikai1.github.io/Robotics-Atlas/?view=rua#2611.18562) · [Locomotion RL 专题](https://yikai1.github.io/Robotics-Atlas/?view=loco#2107.04034)**

面向机器人研究的交互式论文地图。通过引用关系追踪技术来源，也可以从同一方法切入，比较不同任务、机器人形态和训练条件下的工作。

**[RUA 阅读路线](guides/rua.md) · [Locomotion RL 阅读路线](guides/locomotion.md) · [收录与更新](AGENTS.md) · [数据说明](SOURCES.md)**

## 从一个问题开始

- **谁在控制机器人？** 从 [OpenRUA](papers/agent/2610.02459.md)、[PEAR](papers/agent/2611.18562.md) 和 [CoGrow](papers/agent/2612.18192.md) 比较脚本编排、原生动作与可训练的低层技能。
- **足式策略怎样应对陌生地形？** 从 [RMA](papers/locomotion/2107.04034.md) 开始，沿着图谱阅读本体感知适应、地形感知、跑酷和全身控制。
- **数字场景与真实交互是否一致？** 进入 [仿真方向](papers/simulation)，从场景几何、接触参数与实机验收分别判断。

## 图谱范围

首版收录 1,056 项公开研究，包括论文、技术报告、工程项目与评测记录。其中 214 项附中文速览。其余条目提供题名、可核查来源、主题和关联工作。当前内容仍以智能体操作和评测为主。

| 研究方向 | 首版记录 | 研究方向 | 首版记录 |
|---|---:|---|---:|
| [机器人智能体](papers/agent) | 339 | [仿真与迁移](papers/simulation) | 131 |
| [VLA 与策略学习](papers/policy) | 97 | [操作与灵巧手](papers/manipulation) | 56 |
| [运动与全身控制](papers/locomotion) | 78 | [规划与控制](papers/control) | 33 |
| [感知与世界模型](papers/perception) | 36 | [导航与空间推理](papers/navigation) | 34 |
| [评测与安全](papers/evaluation) | 183 | [系统与推理部署](papers/systems) | 69 |

每项工作有一个主要目录和多个标签。RUA 专题跨越多个目录，初始包含 475 项工作。Locomotion RL 专题初始包含 46 篇核心与基础论文，细分为 11 条技术路线。专题计数可以相交。图内被引数只反映当前索引范围。

## 阅读方式

在图谱中按 `/` 或 `⌘ K` 搜索论文名、关键词、标签或 arXiv 编号。点击节点或切换到文献库浏览，使用「一跳」查看所选论文相邻的工作。「引用」展示有方向的引文，「相似」按题名、技术主题和共同参考文献计算。图谱支持拖动、缩放、浏览器内收藏和单篇链接。首版共有 3,044 条引用，其中 2,493 条有可点击的原文定位。

## 构建与发布

Python 3.10+ 和 Node.js 18+ 即可，无需安装第三方包。首次构建和更新由同一命令完成。

```bash
python3 scripts/build.py
python3 -m unittest discover -s tests -v
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

在浏览器打开 [本地预览](http://127.0.0.1:8000/)。可选的环境变量 `GITHUB_REPOSITORY` 取值为 `owner/repo`，用于生成 GitHub 原始记录链接。GitHub Actions 在运行时提供该变量。

当前 GitHub Pages 直接发布 `main` 的 `/docs`。更新论文时运行 `GITHUB_REPOSITORY=Yikai1/Robotics-Atlas python3 scripts/build.py` 并一同提交 `docs/data.js`。网页本身无需第三方登录和数据库。

## 候选论文

运行 `python3 scripts/radar.py` 可以从 [arXiv cs.RO](https://rss.arxiv.org/rss/cs.RO) 按编号和题名筛选未收录工作。脚本仅输出候选，不修改文献库。自动构建及每日候选筛选的示例配置保存在 `examples/workflows`，当前未启用。
