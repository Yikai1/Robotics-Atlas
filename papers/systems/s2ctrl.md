---
id: "s2ctrl"
name: "S²Ctrl"
title: "S²Ctrl: Speculative Steering for Non-Blocking VLA Control"
date: "2026-12-28"
area: "systems"
topics: ["部署加速", "VLA", "推测执行", "RUA"]
source: "https://github.com/Chujie-Wang/S2Ctrl/blob/6b6dfd3dffac3b6e9b29c07a3b64283a6149d94c/README.md#L32-L61"
origin: "atlas-index"
track: "latency"
grade: "A"
rua: "runtime"
trace: {"node": "s2ctrl", "depth": "L3", "url": "https://github.com/Chujie-Wang/S2Ctrl/blob/6b6dfd3dffac3b6e9b29c07a3b64283a6149d94c/README.md#L32-L61", "peer": "2611.30188"}
idea: {"en": "A vision-language model locates targets in parallel while a small network checks current observations and policy intent before intervening.", "zh": "让视觉语言模型在后台标出任务目标，轻量模块对照最新观测和动作意图，决定是否要纠正正在运行的策略。"}
report: "https://arxiv.org/abs/2612.45130"
cites: ["2303.04137","2304.13705","2306.03310","2405.12213","2406.09246","2612.29072"]
validation: ["sim"]
---

# S²Ctrl: Speculative Steering for Non-Blocking VLA Control

[原始来源](https://github.com/Chujie-Wang/S2Ctrl/blob/6b6dfd3dffac3b6e9b29c07a3b64283a6149d94c/README.md#L32-L61)

[arXiv v1](https://arxiv.org/html/2612.45130v1) · [官方实现与检查点](https://github.com/Chujie-Wang/S2Ctrl)

## 补充笔记

2026-12-30 核查。

与等待大模型返回后再操作的串行流程相比，底层策略持续执行，独立 VLM 提前定位任务物体。只训练 171 万参数的 CTSA，在结果返回时结合当前执行状态决定是否介入。第 3 节与表 2 将有益纠错和误干预分开统计。

表 1 的 LIBERO-Pro 四类扰动共 8,000 对，直接执行均值 62.50%，加入引导后 65.81%，物体扰动反降 1.25 个百分点。表 2 的 2,000 对中撤去 CTSA 会把有害干预从 19 次增至 197 次。表 3 另测 240 对位置和任务扰动，在线 27B 成功 120 次，固定第 15 步返回则为 133 次。理想时序会高估实用收益。

官方仓库的 Pretrained CTSA Checkpoint 小节列出 checkpoints/ctsa_s2ctrl.pt，共 1,713,122 个参数，发布的是对齐模块。

2027-01-01 核查。[2026-12-30 发布的 v2](https://arxiv.org/pdf/2612.45130v2)。表2加入仅用运动学、时序和夹爪状态的34维门控网络，排除视觉令牌与语义输入。完整模型与该对照的干预率接近（7.85%和8.10%）。2,000组仿真配对中完整模型独胜100次、独负50次，净增2.50个百分点。该对照减弱了干预频次的混杂，仍不能分离每种视觉和语义特征的贡献。
