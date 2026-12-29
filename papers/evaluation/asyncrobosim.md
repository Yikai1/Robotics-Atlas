---
id: "asyncrobosim"
name: "AsyncRoboSim"
title: "Simulation for Evaluating Robot Policies Should Be Asynchronous and Real-Time"
date: "2026-06-25"
area: "evaluation"
topics: ["仿真平台", "实时交互", "异步推理"]
source: "https://siddancha.github.io/asyncrobosim/paper.pdf"
origin: "atlas-index"
track: "audit"
grade: "A"
rua: "sim"
trace: {"node": "asyncrobosim", "depth": "L2", "url": "https://siddancha.github.io/asyncrobosim/paper.pdf#page=15", "peer": "2611.03103"}
idea: {"en": "Physics advances during inference so policy rankings reflect real-time command delays when compared with hardware.", "zh": "在策略推理期间让仿真物理照常推进，把动作延迟的影响带入与真机的策略排名比较。"}
cites: []
secondary: "simulation"
simulation: "validation"
validation: ["sim", "hardware"]
simContribution: {"en": "Hardware rankings test whether advancing physics during inference improves simulated evaluation.", "zh": "让物理在推理时继续推进，用真机排序检验时钟设置的预测价值。"}
---

# Simulation for Evaluating Robot Policies Should Be Asynchronous and Real-Time

[原始来源](https://siddancha.github.io/asyncrobosim/paper.pdf)
