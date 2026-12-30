---
id: "versal"
name: "Versal"
title: "Versal: Generalizable, Language-Steerable Control Across Every Robot"
date: "2026-12-25"
area: "agent"
topics: ["跨本体迁移", "指令跟随", "RUA"]
source: "https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=13"
origin: "atlas-index"
cites: ["2502.19417", "2603.16861", "2606.27375", "2607.04434", "2609.24170", "2611.18562"]
evidence: {"2502.19417": "https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=18", "2603.16861": "https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=18", "2606.27375": "https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=18", "2607.04434": "https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=17", "2609.24170": "https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=18", "2611.18562": "https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=18"}
track: "planning"
grade: "B"
rua: "control"
trace: {"node": "versal", "depth": "L2", "url": "https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=13", "peer": "2611.34778"}
idea: {"en": "A planner delegates routine motions through language, monitors progress and takes direct control when the policy needs help.", "zh": "规划器用语言把常规动作派给通用控制策略，持续检查进度，遇到困难时再直接接手。"}
validation: ["sim", "hardware"]
report: "https://arxiv.org/abs/2612.44211"
---

# Versal: Generalizable, Language-Steerable Control Across Every Robot

[原始来源](https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=13)

## 引用定位

- [Hi Robot](https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=18)
- [MolmoB0T](https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=18)
- [ABC-Sim](https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=18)
- [RoboDojo](https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=17)
- [Astra trials](https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=18)
- [PEAR](https://latentversetech.com/assets/docs/versal_technical_report.pdf#page=18)

## 补充笔记

2026-12-30 核查。12 月 28 日公开的 [arXiv 版本](https://arxiv.org/html/2612.44211v1) 与技术报告为同一工作。保留首次公开日期、原始报告与引用定位。

第 3.1 节、图 7–8 在 YAM、Tianji、LimX 上测试相同检查点，22 类任务按每方法、每平台、每任务 10 次计。Versal 在 YAM 上均值为 92.7%，在未见平台 Tianji 与 LimX 上分别为 50.9% 和 54.1%，两者等权为 52.5%，对应的 Poke Aurora 为 33.4%。跨平台仍有较大差距，Astribot S1 和 Moz1 只给出定性执行结果。

第 3.4 节图 13 对应另一组 RoboDojo 仿真测试，共 42 个任务、每任务 3 个布局。高层模型以语言下发可由底层策略执行的步骤，精细对齐或切换阶段时接管。平均加速 1.45 倍，视觉语言模型调用减少 45%。这组系统开销与单一检查点在真机上的成功率须分别解释。
