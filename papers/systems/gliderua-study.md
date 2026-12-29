---
id: "gliderua-study"
name: "GlideRUA"
title: "GlideRUA: Physical-Reversibility-Gated Speculative Execution for Real-Time Robot-Use Agents"
date: "2026-12-22"
area: "systems"
topics: ["实时交互", "推测执行", "RUA"]
source: "https://github.com/SanMumumu/GlideRUA/blob/0c234726e7ca1f159a91144f03fa6c088ece4a9b/logs/iccv_realtime_preempt.json"
origin: "atlas-index"
track: "latency"
grade: "B"
rua: "control"
trace: {"node": "gliderua-study", "depth": "L3", "url": "https://github.com/SanMumumu/GlideRUA/blob/0c234726e7ca1f159a91144f03fa6c088ece4a9b/logs/iccv_realtime_preempt.json", "peer": "2612.14929"}
idea: {"en": "Uses physical reversibility to decide which actions may begin speculatively before a stronger model confirms, replaces or stops them.", "zh": "按动作在物理上能否撤回决定是否让机器人提前动手，等强模型返回后再保留、替换或停止动作。"}
cites: []
validation: ["sim"]
---

# GlideRUA: Physical-Reversibility-Gated Speculative Execution for Real-Time Robot-Use Agents

[原始来源](https://github.com/SanMumumu/GlideRUA/blob/0c234726e7ca1f159a91144f03fa6c088ece4a9b/logs/iccv_realtime_preempt.json)
