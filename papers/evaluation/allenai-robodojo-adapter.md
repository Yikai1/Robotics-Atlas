---
id: "allenai-robodojo-adapter"
name: "AllenAI · RoboDojo adapter"
title: "VLA Evaluation Harness · RoboDojo reproduction and Verified failure accounting"
date: "2026-12-25"
area: "evaluation"
topics: ["结果复核", "基准复测", "Harness 编排", "VLA", "执行验证"]
source: "https://github.com/allenai/vla-evaluation-harness/blob/2a309983a49fb6f601172fbee524d9574d9d6532/docs/reproductions/robodojo.md#L8-L46"
origin: "atlas-index"
track: "audit"
grade: "B"
rua: "audit"
trace: {"node": "allenai-robodojo-adapter", "depth": "L3", "url": "https://github.com/allenai/vla-evaluation-harness/blob/2a309983a49fb6f601172fbee524d9574d9d6532/docs/reproductions/robodojo.md#L8-L46", "peer": "2607.04434"}
idea: {"en": "Reproduces evaluations while tracking skipped layouts, recoverable physics errors and zero-scored trials to clarify which runs count.", "zh": "复现实验时逐项记录跳过的布局、可恢复的物理错误和计零的失败，查明哪些回合真正进入成绩。"}
cites: []
---

# VLA Evaluation Harness · RoboDojo reproduction and Verified failure accounting

[原始来源](https://github.com/allenai/vla-evaluation-harness/blob/2a309983a49fb6f601172fbee524d9574d9d6532/docs/reproductions/robodojo.md#L8-L46)
