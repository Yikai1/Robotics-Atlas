---
id: "chamber"
name: "Chamber"
title: "Chamber: Independent checks for agent-built scenes and embodied rollouts"
date: "2026-12-26"
area: "evaluation"
topics: ["执行验证", "场景生成"]
source: "https://github.com/tsinghua-fib-lab/chamber/blob/bd09d29ce740fedce018b80076ef706b426e251f/reports/live_model_eval.md#L39-L54"
origin: "atlas-index"
track: "audit"
grade: "B"
rua: "sim"
trace: {"node": "chamber", "depth": "L3", "url": "https://github.com/tsinghua-fib-lab/chamber/blob/bd09d29ce740fedce018b80076ef706b426e251f/reports/live_model_eval.md#L39-L54", "peer": "2611.12177"}
idea: {"en": "Reads agent-generated 3D files with an independent checker to verify dimensions, contacts, stability and other requirements.", "zh": "用独立程序直接读取智能体交付的三维文件，逐项检查尺寸、接触和稳定性等要求。"}
cites: []
---

# Chamber: Independent checks for agent-built scenes and embodied rollouts

[原始来源](https://github.com/tsinghua-fib-lab/chamber/blob/bd09d29ce740fedce018b80076ef706b426e251f/reports/live_model_eval.md#L39-L54)
