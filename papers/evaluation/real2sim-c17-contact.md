---
id: "real2sim-c17-contact"
name: "Real2Sim Solver · C17"
title: "Real2Sim Solver C17 contact ablation for two-cup manipulation"
date: "2026-12-21"
area: "evaluation"
topics: ["物理仿真", "接触操作", "Real2Sim", "机器人操作", "RDA"]
source: "https://github.com/SamdianJ/real2sim-solver/blob/9a0eea79b288871a1d543216a18c27771b70dc3c/evidence/C17/audit.json"
origin: "atlas-index"
track: "audit"
grade: "B"
rua: "sim"
trace: {"node": "real2sim-c17-contact", "depth": "L3", "url": "https://github.com/SamdianJ/real2sim-solver/blob/9a0eea79b288871a1d543216a18c27771b70dc3c/evidence/C17/audit.json", "peer": "2607.19190"}
idea: {"en": "Disabling finger–cup collisions under identical commands tests whether contact metrics detect a failed lift.", "zh": "保持控制命令相同并关闭手指与杯子的碰撞，检查接触指标能否识别杯子实际没有被搬起。"}
cites: []
simulation: "verification"
validation: ["sim"]
simContribution: {"en": "Disabling finger–cup collisions provides a negative control for contact metrics.", "zh": "关闭手指与杯子的碰撞作为负对照，测试接触指标能否识别虚假抓取。"}
---

# Real2Sim Solver C17 contact ablation for two-cup manipulation

[原始来源](https://github.com/SamdianJ/real2sim-solver/blob/9a0eea79b288871a1d543216a18c27771b70dc3c/evidence/C17/audit.json)
