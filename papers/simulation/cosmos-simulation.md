---
id: "cosmos-simulation"
name: "Cosmos Simulation"
title: "Interactive World Simulation with Cosmos for Physical AI"
date: "2026"
area: "simulation"
topics: ["世界模型", "视频生成", "视觉感知"]
source: "https://research.nvidia.com/labs/cosmos-lab/cosmos-simulation/"
origin: "public-source"
track: "physics"
grade: "B"
idea: {"en": "Post-training turns a video generator into an interactive simulator that updates its predictions as control commands arrive.", "zh": "对视频生成模型做后训练，让它在连续交互中根据新到的控制指令更新后续画面。"}
cites: []
secondary: "perception"
simulation: "world"
validation: ["sim"]
simContribution: {"en": "The generator incorporates new control inputs during ongoing video simulation.", "zh": "将视频预测改为接受连续控制输入的交互过程。"}
---

# Interactive World Simulation with Cosmos for Physical AI

[原始来源](https://research.nvidia.com/labs/cosmos-lab/cosmos-simulation/)

## 补充笔记

通过后训练把 Cosmos 生成模型转成可连续响应控制指令的场景预测器，支持交互式世界模拟。
