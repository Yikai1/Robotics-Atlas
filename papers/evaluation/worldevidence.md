---
id: "worldevidence"
name: "WorldEvidence"
title: "WorldEvidence: From Physical Experience to Decisions with World Models"
date: "2026-12-29"
area: "evaluation"
track: "audit"
topics: ["世界模型", "规划评估", "物理反馈"]
source: "https://doi.org/10.21203/rs.3.rs-12242340/v1"
origin: "public-source"
grade: "B"
cites: []
idea: {"en": "Vary evidence acquisition and action ranking under a fixed budget, then compare regret with actual completion.", "zh": "固定交互预算，改变物理证据的采集时机与候选排序，区分选择损失和完成率。"}
report: "https://www.researchsquare.com/article/rs-12242340/v1"
---

# WorldEvidence: From Physical Experience to Decisions with World Models

[原始来源](https://doi.org/10.21203/rs.3.rs-12242340/v1)

## 补充笔记

2027-01-02 核查。固定交互预算，改变物理证据的采集时机与候选排序，区分选择损失和完成率。

[实验目录](https://github.com/Open-WMEMAI-Lab/WorldEvidence/blob/main/results/catalog.csv)将采集、动作对应与决策测试分开。12月31日发布的[实现](https://github.com/Open-WMEMAI-Lab/WorldEvidence)提供重新聚合和检查点比较入口。

[PLA05R结果](https://github.com/Open-WMEMAI-Lab/WorldEvidence/tree/main/results/pla/pla05r/gawm)的两个汇总文件中，LeWM的平均后悔值由2.396降至0.798弧度，GAWM则由2.425升至2.993。两个模型在该组的成功数前后都为零，排序变化不能替代任务完成证据。
