# Robotics Atlas 机器人研究图谱

**[中文图谱](https://yikai1.github.io/Robotics-Atlas/?lang=zh) · [仿真专题](https://yikai1.github.io/Robotics-Atlas/?view=simulation&lang=zh) · [RUA 专题](https://yikai1.github.io/Robotics-Atlas/?view=rua&lang=zh) · [方法对照](https://yikai1.github.io/Robotics-Atlas/?section=compare&lang=zh) · [English](README.md)**

全库收录 1,090 项论文、报告、工程和评测，每项都提供中英文核心思路。图谱默认展示 100 项精选，点击「全部」可以展开完整目录。搜索始终覆盖全库，按 `/` 或 `Ctrl/⌘ K` 可查论文名、方法、技术标签或 arXiv 编号。

## 从一个问题开始

| 研究问题 | 对照工作 | 观察重点 |
| --- | --- | --- |
| 智能体把决策交给了谁？ | [OpenRUA](papers/agent/2610.02459.md) 和 [PEAR](papers/policy/2611.18562.md) | 前者让编程智能体写 ROS 2 程序，后者用仿真奖励训练模型直接选末端位姿。 |
| 已有技能解决不了任务时怎么办？ | [SkillWeaver](papers/data/2609.36171.md) 和 [CoGrow](papers/agent/2612.18192.md) | 看改变技能参数能否恢复，再看是否需要重训控制器或改写高层计划。 |
| 仿真单步预测更准，真机就一定更稳吗？ | [ASAP](papers/simulation/2502.01143.md) 和 [ShadowMimic](papers/simulation/2612.29589.md) | 在相同留出动作上分别检查单步误差和整段动作完成率。 |

[仿真阅读指南](guides/simulation-zh.md) · [RUA 阅读指南](guides/rua-zh.md) · [浏览 56 组方法对照](https://yikai1.github.io/Robotics-Atlas/?section=compare&lang=zh)。对照中的验证建议可用于设计实验，不能据此断言某篇论文做过相应实验。

## 研究方向与阅读顺序

全库按主要贡献分为 8 个方向、24 个子方向，每项工作可以另有一个副方向。全库统计只计主方向。左侧「交叉筛选」可以组合任务、本体、方法、迁移、验证条件和研究问题。试试 [Locomotion × RL](https://yikai1.github.io/Robotics-Atlas/?lang=zh&task=locomotion&method=rl&priority=all) 或 [Real2Sim × 评测](https://yikai1.github.io/Robotics-Atlas/?lang=zh&transfer=real2sim&area=evaluation&priority=all)。未标注的条件仍待确认。

| Robot Intelligence | 数量 | Robot Development | 数量 |
| --- | ---: | --- | ---: |
| [Perception & World Modeling](papers/perception) | 46 | [Data & Demonstrations](papers/data) | 66 |
| [Task Planning & Reasoning](papers/agent) | 319 | [Simulation & Dynamics](papers/simulation) | 106 |
| [Policy Learning & Adaptation](papers/policy) | 151 | [Systems & Deployment](papers/systems) | 76 |
| [Motion Planning & Control](papers/control) | 64 | [Evaluation & Analysis](papers/evaluation) | 262 |

### 两个跨方向专题

[Simulation 仿真专题](https://yikai1.github.io/Robotics-Atlas/?view=simulation&lang=zh) 默认展示 9 组共 126 项仿真构建、标定与检验工作。可选 [16 项 S/A 精选](https://yikai1.github.io/Robotics-Atlas/?view=simulation&lang=zh&priority=SA) 或 [19 组方法对照](https://yikai1.github.io/Robotics-Atlas/?view=simulation&lang=zh&section=compare&priority=all)。[纳入独立验证的仿真模块](https://yikai1.github.io/Robotics-Atlas/?view=simulation&studies=1&lang=zh) 可再看 12 项附原文定位的跨方向研究。查找使用仿真的工作，请用全库的[仿真试验筛选](https://yikai1.github.io/Robotics-Atlas/?lang=zh&validation=sim&priority=all&section=list)。

[RUA 专题](https://yikai1.github.io/Robotics-Atlas/?view=rua&lang=zh) 默认展示 65 项带有 RUA 或 RDA 角色的 S/A 工作。切到 [S + A](https://yikai1.github.io/Robotics-Atlas/?view=rua&lang=zh&priority=SA) 可看含相关研究在内的 87 项精选。[完整专题](https://yikai1.github.io/Robotics-Atlas/?view=rua&lang=zh&priority=all) 收录 917 项工作，分为九类，其中 527 项涉及运行时操控（RUA），264 项涉及技能或工具开发（RDA），97 项兼具两种角色。两个专题默认共享 86 项记录，纳入独立仿真模块后共享 94 项。

| 优先级 | 建议阅读场景 | 数量 |
| --- | --- | ---: |
| S | 可能改变研究方向的关键证据 | 19 |
| A | 回答某个问题时优先阅读 | 81 |
| B | 解决具体技术问题时查阅 | 805 |
| C | 了解背景、早期方案或相关案例 | 185 |

图谱用实线表示引用，用虚线表示相似。共记录 3,397 条引用，其中 2,846 条有原文定位。节点大小反映库内被引量。分级、上游复核深度和被引量是三个独立指标。

[来源与分级](SOURCES.md) · [收录与更新](AGENTS.md) · [构建与发布](README.md#sources-and-maintenance)

## 自动构建与发布

日常收录只提交论文 Markdown 和必要的标签、分类源文件。[GitHub Actions](.github/workflows/pages.yml) 自动生成图谱索引并执行校验。拉取请求只做校验，`main` 通过后直接发布网站。生成的 `docs/data.js` 和部署版本标记均不进入 Git 历史。

在[工作流运行记录](https://github.com/Yikai1/Robotics-Atlas/actions/workflows/pages.yml)检查构建和部署结果，用[线上版本](https://yikai1.github.io/Robotics-Atlas/revision.txt)核实实际发布的提交。[在线索引](https://yikai1.github.io/Robotics-Atlas/data.js)地址不变。首次本地预览或测试前需运行 `python3 scripts/build.py`。派生仓库请将 Pages 发布源设为 GitHub Actions。
