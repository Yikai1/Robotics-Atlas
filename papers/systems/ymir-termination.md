---
id: "ymir-termination"
name: "Ymir · Stop on success"
title: "Ymir: Episode termination and replay for simulated dual-arm manipulation"
date: "2026-12-27"
area: "systems"
topics: ["执行验证", "双臂操作", "机器人操作", "RUA"]
source: "https://github.com/NatureWill/Ymir/blob/f7dde4ff8871ffef7e9ea3a496f6f8d5ada05260/src/sim/episode.ts#L195-L228"
origin: "atlas-index"
track: "runtime"
grade: "B"
rua: "sim"
trace: {"node": "ymir-termination", "depth": "L3", "url": "https://github.com/NatureWill/Ymir/blob/f7dde4ff8871ffef7e9ea3a496f6f8d5ada05260/src/sim/episode.ts#L195-L228", "peer": "2611.25179"}
idea: {"en": "Logs the first successful simulation step and supports immediate termination, delayed stopping or waiting for the demonstrator to finish.", "zh": "记录双臂任务首次达标的时刻，支持立即结束、延迟若干步或等示范动作做完再停止。"}
cites: []
secondary: "evaluation"
---

# Ymir: Episode termination and replay for simulated dual-arm manipulation

[原始来源](https://github.com/NatureWill/Ymir/blob/f7dde4ff8871ffef7e9ea3a496f6f8d5ada05260/src/sim/episode.ts#L195-L228)
