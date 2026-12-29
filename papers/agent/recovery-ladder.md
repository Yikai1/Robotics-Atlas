---
id: "recovery-ladder"
name: "RecoveryLadder"
title: "RecoveryLadder: Rescuing Failing VLA Policies with World Models and Robot-Use Agents"
date: "2026-12-26"
area: "agent"
topics: ["失败恢复", "世界模型", "VLA", "RUA"]
source: "https://github.com/JerryPlain/RecoveryLadder/blob/7e0f39d75549b88b8a761b2e4a605c10f73b6e4f/README.md#L99-L165"
origin: "atlas-index"
cites: ["2611.30101", "2611.32238", "2611.40769", "2612.19034"]
evidence: {"2611.30101": "https://github.com/JerryPlain/RecoveryLadder/blob/7e0f39d75549b88b8a761b2e4a605c10f73b6e4f/README.md#L175", "2611.32238": "https://github.com/JerryPlain/RecoveryLadder/blob/7e0f39d75549b88b8a761b2e4a605c10f73b6e4f/README.md#L178", "2611.40769": "https://github.com/JerryPlain/RecoveryLadder/blob/7e0f39d75549b88b8a761b2e4a605c10f73b6e4f/README.md#L174", "2612.19034": "https://github.com/JerryPlain/RecoveryLadder/blob/7e0f39d75549b88b8a761b2e4a605c10f73b6e4f/README.md#L175"}
track: "feedback"
grade: "B"
rua: "runtime"
trace: {"node": "recovery-ladder", "depth": "L3", "url": "https://github.com/JerryPlain/RecoveryLadder/blob/7e0f39d75549b88b8a761b2e4a605c10f73b6e4f/README.md#L99-L165", "peer": "s2ctrl"}
idea: {"en": "Brief corrections and agent takeover support recovery, with further checks after the gripper releases the object.", "zh": "受扰后先尝试短时纠偏，再按需交给智能体接管，松开夹爪后继续检查任务是否仍然成功。"}
validation: ["sim"]
---

# RecoveryLadder: Rescuing Failing VLA Policies with World Models and Robot-Use Agents

[原始来源](https://github.com/JerryPlain/RecoveryLadder/blob/7e0f39d75549b88b8a761b2e4a605c10f73b6e4f/README.md#L99-L165)

## 引用定位

- [Agent on Guard](https://github.com/JerryPlain/RecoveryLadder/blob/7e0f39d75549b88b8a761b2e4a605c10f73b6e4f/README.md#L175)
- [Boundary-aware policies](https://github.com/JerryPlain/RecoveryLadder/blob/7e0f39d75549b88b8a761b2e4a605c10f73b6e4f/README.md#L178)
- [RoboVerify](https://github.com/JerryPlain/RecoveryLadder/blob/7e0f39d75549b88b8a761b2e4a605c10f73b6e4f/README.md#L174)
- [PLAMI](https://github.com/JerryPlain/RecoveryLadder/blob/7e0f39d75549b88b8a761b2e4a605c10f73b6e4f/README.md#L175)
