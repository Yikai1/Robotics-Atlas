---
id: "rehearse-4b"
name: "Rehearse-4B"
title: "Rehearse-4B on LIBERO: Adding visual mid-training before robot supervision"
date: "2026-12-26"
area: "policy"
topics: ["模型后训练", "视觉表征", "RUA"]
source: "https://huggingface.co/datasets/zcheng256/Rehearse-4B-Data/blob/487dafd74032baa849eced35c4a51f57eb723c2d/README.md#L232-L248"
origin: "atlas-index"
track: "imitation"
grade: "B"
rua: "data"
trace: {"node": "rehearse-4b", "depth": "L3", "url": "https://huggingface.co/datasets/zcheng256/Rehearse-4B-Data/blob/487dafd74032baa849eced35c4a51f57eb723c2d/README.md#L232-L248", "peer": "rua-leaderboard-libero"}
idea: {"en": "An extra visual training stage precedes robot supervision, with matched starting states revealing both gains and regressions.", "zh": "在机器人监督训练前插入一段视觉训练，再从相同起点逐一检查哪些任务改进、哪些退步。"}
cites: []
validation: ["sim"]
---

# Rehearse-4B on LIBERO: Adding visual mid-training before robot supervision

[原始来源](https://huggingface.co/datasets/zcheng256/Rehearse-4B-Data/blob/487dafd74032baa849eced35c4a51f57eb723c2d/README.md#L232-L248)
