---
id: "robodive-v3-motion-gaps"
name: "RoboDive v3"
title: "RoboDive v3 — Speculative Action Selection and Measured Motion Gaps in RoboDojo"
date: "2026-12-25"
area: "systems"
topics: ["实时交互", "推测执行", "RUA", "机械臂"]
source: "https://github.com/VisionChengzhuo/robodive-v3/blob/043d01eb7c87c9f5cfd99825c258cb2e3b5c6592/README.md#L127-L151"
origin: "atlas-index"
track: "latency"
grade: "B"
rua: "long"
trace: {"node": "robodive-v3-motion-gaps", "depth": "L3", "url": "https://github.com/VisionChengzhuo/robodive-v3/blob/043d01eb7c87c9f5cfd99825c258cb2e3b5c6592/README.md#L127-L151", "peer": "robodive-v2-hexashell"}
idea: {"en": "Prepares candidate actions in advance and distinguishes visual selection delays from physical pauses between movements.", "zh": "提前准备下一步候选动作，分别计量等待视觉选择的时间和机械臂两段运动之间的实际停顿。"}
cites: []
validation: ["sim"]
---

# RoboDive v3 — Speculative Action Selection and Measured Motion Gaps in RoboDojo

[原始来源](https://github.com/VisionChengzhuo/robodive-v3/blob/043d01eb7c87c9f5cfd99825c258cb2e3b5c6592/README.md#L127-L151)
