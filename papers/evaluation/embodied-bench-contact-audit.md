---
id: "embodied-bench-contact-audit"
name: "Embodied Bench MuJoCo"
title: "Embodied Bench MuJoCo paired LIBERO and LIBERO-Pro contact audit"
date: "2026-12-24"
area: "evaluation"
topics: ["结果复核", "接触操作", "评测基准"]
source: "https://github.com/SII-ZhangYiFei/embodied-bench-mujoco/blob/41966b6c623aa53077974a3365ea6abdc2757f97/docs/physics/scale/all.md"
origin: "atlas-index"
track: "audit"
grade: "B"
rua: "sim"
trace: {"node": "embodied-bench-contact-audit", "depth": "L3", "url": "https://github.com/SII-ZhangYiFei/embodied-bench-mujoco/blob/41966b6c623aa53077974a3365ea6abdc2757f97/docs/physics/scale/all.md", "peer": "2610.16782"}
idea: {"en": "Compares simulator settings from matched starts and checks successful runs against penetration-depth and contact-force limits.", "zh": "从相同起点对比两种仿真设置，除任务成功外再按穿透深度和接触力复查动作是否物理合理。"}
cites: []
simulation: "verification"
validation: ["sim"]
simContribution: {"en": "Matched starts expose how simulator settings affect penetration and contact forces even in successful trials.", "zh": "从相同初态改变仿真设置，用穿透与接触力复核任务成功是否物理合理。"}
---

# Embodied Bench MuJoCo paired LIBERO and LIBERO-Pro contact audit

[原始来源](https://github.com/SII-ZhangYiFei/embodied-bench-mujoco/blob/41966b6c623aa53077974a3365ea6abdc2757f97/docs/physics/scale/all.md)
