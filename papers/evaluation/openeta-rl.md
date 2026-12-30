---
id: "openeta-rl"
name: "OpenETA-RL"
title: "η₀-RL: Towards General Embodied Intelligence"
date: "2026-12-25"
area: "evaluation"
topics: ["模型后训练", "强化学习", "RUA"]
source: "https://github.com/OpenMOSS/OpenETA-RL/blob/7d96f70e14e59f7b34f420428b0a0ff8d8c0147c/assets/ETA0-RL.pdf#page=7"
origin: "atlas-index"
track: "analysis"
grade: "B"
rua: "harness"
trace: {"node": "openeta-rl", "depth": "L3", "url": "https://github.com/OpenMOSS/OpenETA-RL/blob/7d96f70e14e59f7b34f420428b0a0ff8d8c0147c/assets/ETA0-RL.pdf#page=7", "peer": "2612.40976"}
idea: {"en": "Matched trials clarify task instructions before revealing scoring code to isolate the effect of additional evaluation information.", "zh": "在相同任务上逐步补全提示中的验收条件、开放评分文件，区分指令清晰度与额外信息的影响。"}
cites: ["2609.24170", "2306.03310", "2607.04434", "2307.15818", "2406.09246", "2204.01691", "2207.05608", "2209.07753", "2307.05973", "2608.03924", "2607.00272", "2607.08448", "2610.02459", "2610.01939", "2610.28589", "2611.18562", "2612.02557"]
report: "https://arxiv.org/abs/2612.45317"
validation: ["sim", "hardware"]
evidence: {"2609.24170": "https://arxiv.org/html/2612.45317v1#bib.bib48", "2306.03310": "https://arxiv.org/html/2612.45317v1#bib.bib1", "2607.04434": "https://arxiv.org/html/2612.45317v1#bib.bib53", "2307.15818": "https://arxiv.org/html/2612.45317v1#bib.bib16", "2406.09246": "https://arxiv.org/html/2612.45317v1#bib.bib17", "2204.01691": "https://arxiv.org/html/2612.45317v1#bib.bib25", "2207.05608": "https://arxiv.org/html/2612.45317v1#bib.bib27", "2209.07753": "https://arxiv.org/html/2612.45317v1#bib.bib26", "2307.05973": "https://arxiv.org/html/2612.45317v1#bib.bib28", "2608.03924": "https://arxiv.org/html/2612.45317v1#bib.bib49", "2607.00272": "https://arxiv.org/html/2612.45317v1#bib.bib35", "2607.08448": "https://arxiv.org/html/2612.45317v1#bib.bib36", "2610.02459": "https://arxiv.org/html/2612.45317v1#bib.bib37", "2610.01939": "https://arxiv.org/html/2612.45317v1#bib.bib33", "2610.28589": "https://arxiv.org/html/2612.45317v1#bib.bib38", "2611.18562": "https://arxiv.org/html/2612.45317v1#bib.bib6", "2612.02557": "https://arxiv.org/html/2612.45317v1#bib.bib7"}
---

# η₀-RL: Towards General Embodied Intelligence

[原始来源](https://github.com/OpenMOSS/OpenETA-RL/blob/7d96f70e14e59f7b34f420428b0a0ff8d8c0147c/assets/ETA0-RL.pdf#page=7)

## 补充笔记

### 2026-12-30 核查 · [arXiv 2612.45317v1](https://arxiv.org/html/2612.45317v1)

让编程策略轮换五种智能体接口进行异步仿真强化学习，并在训练中审查任务描述、验收器和环境故障。

与 PEAR 预测下一末端位姿不同，策略可根据任务决定是否调用规划和控制工具。§3 轮换接口并关闭跨回合记忆，附表 7 区分训练内与留出任务。

实机部分在 Franka 与 AgileX PiPER 上逐任务、逐模型各 10 次，由人核查终态。双臂叠盘从 Qwen 基线 0/10 到 10/10，插槽从 0/10 到 6/10。任务规模小，训练中接口多样性、验收修正和策略更新耦合，不能单归因于某个优化器。[项目](https://openmoss.ai/OpenETA-RL/) · [作者代码入口](https://github.com/OpenMOSS/OpenETA-RL)
