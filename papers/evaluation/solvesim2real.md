---
id: "solvesim2real"
name: "SolveSim2Real"
title: "SolveSim2Real: Physicist–Judge Loop for RoboCasa OpenDrawer"
date: "2026-12-27"
area: "evaluation"
topics: ["Sim2Real", "系统辨识", "仿真迁移"]
source: "https://github.com/Ido-Zuk-Git/solvesim2real/blob/7f4e4b279769fe1434a96dd55038cf4131c7bffa/contributions/robocasa/open-drawer/2026-12-26-nevobiton8-r1/cases/open_drawer-R01/ruling.md#L36-L60"
origin: "atlas-index"
track: "audit"
grade: "B"
rua: "sim"
trace: {"node": "solvesim2real", "depth": "L3", "url": "https://github.com/Ido-Zuk-Git/solvesim2real/blob/7f4e4b279769fe1434a96dd55038cf4131c7bffa/contributions/robocasa/open-drawer/2026-12-26-nevobiton8-r1/cases/open_drawer-R01/ruling.md#L36-L60", "peer": "2610.41857"}
idea: {"en": "Adding early closing resistance to a drawer tests whether a physics correction changes outcomes from matched starts.", "zh": "在抽屉刚开启时补上闭合阻力，对照相同起点的执行结果，检验物理修正是否改变评测结论。"}
cites: []
secondary: "simulation"
simulation: "verification"
validation: ["sim"]
simContribution: {"en": "Matched reruns with added drawer resistance reveal sensitivity to a missing physical constraint.", "zh": "同起点修改抽屉的关闭阻力，检验遗漏的物理约束是否改变判定。"}
---

# SolveSim2Real: Physicist–Judge Loop for RoboCasa OpenDrawer

[原始来源](https://github.com/Ido-Zuk-Git/solvesim2real/blob/7f4e4b279769fe1434a96dd55038cf4131c7bffa/contributions/robocasa/open-drawer/2026-12-26-nevobiton8-r1/cases/open_drawer-R01/ruling.md#L36-L60)
