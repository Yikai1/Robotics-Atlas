---
id: "dunk-test-audit"
name: "Robot Success Audit"
title: "100% on the dunk test, zero dunks: what robot success rates actually count"
date: "2026-12-21"
area: "evaluation"
topics: ["结果复核", "执行验证"]
source: "https://github.com/oniani1/robot-success-audit/blob/8ea4998a70c662ad84290b3831125e6153621c85/basketball/paired-test/learning/README.md"
origin: "atlas-index"
track: "audit"
grade: "B"
rua: "sim"
trace: {"node": "dunk-test-audit", "depth": "L3", "url": "https://github.com/oniani1/robot-success-audit/blob/8ea4998a70c662ad84290b3831125e6153621c85/basketball/paired-test/learning/README.md", "peer": "2611.08318"}
idea: {"en": "Compares benchmark rewards with actual ball passages through the hoop to identify misleading measures of robotic dunking.", "zh": "在机器人投篮任务中逐次核对得分和篮球真实穿筐事件，检查奖励是否会鼓励取巧动作。"}
cites: []
validation: ["sim"]
simulation: "verification"
simContribution: {"en": "Ball and rim trajectories reveal when a proximity rule credits a near miss as a basket.", "zh": "逐步跟踪篮球与篮筐的相对运动，检查距离判据是否误把靠近当作进球。"}
---

# 100% on the dunk test, zero dunks: what robot success rates actually count

[原始来源](https://github.com/oniani1/robot-success-audit/blob/8ea4998a70c662ad84290b3831125e6153621c85/basketball/paired-test/learning/README.md)
