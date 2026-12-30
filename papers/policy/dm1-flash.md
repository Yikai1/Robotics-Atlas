---
id: "dm1-flash"
name: "DM1-Flash"
title: "DM1-Flash: Towards Dexterous Intelligence"
date: "2026-12-28"
area: "policy"
topics: ["灵巧操作", "机器人基础模型", "机器人操作"]
source: "https://raw.githubusercontent.com/dexmal/opendm/68804d3efef1b905d115448aad725c11e43d6dd4/docs/paper/DM1-Flash-Towards-Dexterous-Intelligence.pdf#page=16"
origin: "atlas-index"
cites: ["2607.04434", "2307.15818", "2310.08864", "2405.12213", "2210.03629", "2303.11366", "2207.05608", "2407.08693", "mujoco", "2304.13705", "2306.03310", "2609.07398", "2610.30876"]
evidence: {"2607.04434": "https://raw.githubusercontent.com/dexmal/opendm/68804d3efef1b905d115448aad725c11e43d6dd4/docs/paper/DM1-Flash-Towards-Dexterous-Intelligence.pdf#page=29", "2307.15818": "https://arxiv.org/html/2612.44337v1#bib.bib1", "2310.08864": "https://arxiv.org/html/2612.44337v1#bib.bib2", "2405.12213": "https://arxiv.org/html/2612.44337v1#bib.bib3", "2210.03629": "https://arxiv.org/html/2612.44337v1#bib.bib4", "2303.11366": "https://arxiv.org/html/2612.44337v1#bib.bib5", "2207.05608": "https://arxiv.org/html/2612.44337v1#bib.bib6", "2407.08693": "https://arxiv.org/html/2612.44337v1#bib.bib9", "mujoco": "https://arxiv.org/html/2612.44337v1#bib.bib15", "2304.13705": "https://arxiv.org/html/2612.44337v1#bib.bib23", "2306.03310": "https://arxiv.org/html/2612.44337v1#bib.bib42", "2609.07398": "https://arxiv.org/html/2612.44337v1#bib.bib50", "2610.30876": "https://arxiv.org/html/2612.44337v1#bib.bib58"}
track: "models"
grade: "B"
rua: "sim"
trace: {"node": "dm1-flash", "depth": "L2", "url": "https://raw.githubusercontent.com/dexmal/opendm/68804d3efef1b905d115448aad725c11e43d6dd4/docs/paper/DM1-Flash-Towards-Dexterous-Intelligence.pdf#page=16", "peer": "rua-leaderboard-robodojo"}
idea: {"en": "The same model executes real manipulation tasks with or without an explicit reasoning and planning step.", "zh": "用同一个灵巧操作模型切换直接行动和先推理再规划两种模式，逐项比较真机任务的表现。"}
validation: ["hardware"]
report: "https://arxiv.org/abs/2612.44337"
---

# DM1-Flash: Towards Dexterous Intelligence

[原始来源](https://raw.githubusercontent.com/dexmal/opendm/68804d3efef1b905d115448aad725c11e43d6dd4/docs/paper/DM1-Flash-Towards-Dexterous-Intelligence.pdf#page=16)

## 引用定位

- [RoboDojo](https://raw.githubusercontent.com/dexmal/opendm/68804d3efef1b905d115448aad725c11e43d6dd4/docs/paper/DM1-Flash-Towards-Dexterous-Intelligence.pdf#page=29)

## 补充笔记

### 2026-12-30 核查 · [arXiv 2612.44337v1](https://arxiv.org/html/2612.44337v1)

同一套模型支持显式推理和直接动作两种执行方式，训练中结合标注的具身推理示范与模拟器在线交互。

图 2 拆开当前可见证据、思考和动作，图 6 展示 MuJoCo 与 Isaac Sim 中的在线训练场景。§6.1 图 1 在 178 个实机操作任务中，DM1-Flash 零样本成功率 62.92%，DM0.5 为 24.16%，GPT-6.3 Astra 为 74.16%。成功试次平均时长分别看 DM1-Flash 的 64 秒和 Astra 的 1,028 秒。成功集合不同，不能把这个比值直接当作配对加速比。
