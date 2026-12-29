---
id: "learning-to-stabilize"
name: "Learning to Stabilize"
title: "Learning to Stabilize: A Policy-Based Approach to Physics Simulation Parameter Control"
date: "2026-12"
area: "simulation"
topics: ["物理仿真", "求解器", "强化学习"]
source: "https://yinchu-liu.github.io/publications/learning-to-stabilize.html"
origin: "public-source"
track: "physics"
grade: "B"
idea: {"en": "A learned controller adjusts solver settings from simulation state to balance stability, computation and excessive damping.", "zh": "让策略根据当前物理状态动态调节求解器参数，在稳定计算的同时限制额外开销和过度阻尼。"}
cites: []
simulation: "physics"
validation: ["sim"]
simContribution: {"en": "The learned controller tunes the solver itself, trading runtime against instability and excessive damping.", "zh": "控制策略直接调节求解器参数，考察数值稳定性、耗时和过度阻尼。"}
---

# Learning to Stabilize: A Policy-Based Approach to Physics Simulation Parameter Control

[原始来源](https://yinchu-liu.github.io/publications/learning-to-stabilize.html)

## 补充笔记

让策略根据仿真状态动态选择求解参数，在计算成本、数值稳定和过度阻尼之间取舍。
