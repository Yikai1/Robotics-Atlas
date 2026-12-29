---
id: "steel"
name: "Steel"
title: "Steel: Scaling Simulation Across Robots, Tasks, and Worlds"
date: "2026-11"
area: "simulation"
topics: ["物理仿真", "求解器"]
source: "https://www.skild.ai/blogs/steel"
origin: "public-source"
track: "physics"
grade: "C"
idea: {"en": "A Newton rigid-body solver batches dissimilar robots and tasks so heterogeneous simulations can advance together.", "zh": "让 Newton 刚体求解器在同一批次处理不同机器人和任务，使异构场景可以并行推进。"}
cites: []
secondary: "systems"
simulation: "physics"
validation: ["sim"]
---

# Steel: Scaling Simulation Across Robots, Tasks, and Worlds

[原始来源](https://www.skild.ai/blogs/steel)

## 补充笔记

在 Newton 物理引擎中实现面向异构批次的刚体求解器，让不同机器人和任务能共同参与并行仿真。
