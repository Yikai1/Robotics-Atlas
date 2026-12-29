---
id: "s2ctrl"
name: "S²Ctrl"
title: "S²Ctrl: Speculative Steering for Non-Blocking VLA Control"
date: "2026-12-28"
area: "systems"
topics: ["部署加速", "VLA", "推测执行", "RUA"]
source: "https://github.com/Chujie-Wang/S2Ctrl/blob/6b6dfd3dffac3b6e9b29c07a3b64283a6149d94c/README.md#L32-L61"
origin: "atlas-index"
track: "latency"
grade: "A"
rua: "runtime"
trace: {"node": "s2ctrl", "depth": "L3", "url": "https://github.com/Chujie-Wang/S2Ctrl/blob/6b6dfd3dffac3b6e9b29c07a3b64283a6149d94c/README.md#L32-L61", "peer": "2611.30188"}
idea: {"en": "A vision-language model locates targets in parallel while a small network checks current observations and policy intent before intervening.", "zh": "让视觉语言模型在后台标出任务目标，轻量模块对照最新观测和动作意图，决定是否要纠正正在运行的策略。"}
cites: []
validation: ["sim"]
---

# S²Ctrl: Speculative Steering for Non-Blocking VLA Control

[原始来源](https://github.com/Chujie-Wang/S2Ctrl/blob/6b6dfd3dffac3b6e9b29c07a3b64283a6149d94c/README.md#L32-L61)
