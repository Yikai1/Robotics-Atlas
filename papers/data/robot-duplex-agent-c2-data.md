---
id: "robot-duplex-agent-c2-data"
name: "LIBERO events C2"
title: "robot-duplex-agent-c2-data"
date: "2026-12-20"
area: "data"
track: "synthetic"
topics: ["行为数据集", "指令切换", "示范生成"]
source: "https://huggingface.co/datasets/robot-duplex-agent/robot-duplex-agent-c2-data"
origin: "public-source"
grade: "B"
cites: ["2306.03310"]
idea: {"en": "Pair original LIBERO demonstrations with rollouts containing within-episode changes and record each episode source.", "zh": "保留原始LIBERO示范，并给回合中途改变目标或环境的轨迹记录来源和事件。"}
validation: ["sim"]
---

# robot-duplex-agent-c2-data

[原始来源](https://huggingface.co/datasets/robot-duplex-agent/robot-duplex-agent-c2-data)

## 补充笔记

2027-01-02 核查。保留原始LIBERO示范，并给回合中途改变目标或环境的轨迹记录来源和事件。

数据卡介绍的早期批次含7286回合，其中1693条来自原示范。2027-01-02新增的[元数据](https://huggingface.co/datasets/robot-duplex-agent/robot-duplex-agent-c2-data/blob/8c6ff9e8300ec061def5f30a89c68e5a9406bc50/20270101T2333Z-dataset/dataset/rda/libero-events/meta/info.json)记录10赫兹、10145回合、1672836帧。逐条汇总[回合清单](https://huggingface.co/datasets/robot-duplex-agent/robot-duplex-agent-c2-data/blob/8c6ff9e8300ec061def5f30a89c68e5a9406bc50/20270101T2333Z-dataset/dataset/rda/libero-events/episodes.json)得到original 1693、none 4746、edited 3706，含2697次目标重定位和1183次障碍插入。

两版复用原示范，不能直接相加。新版字段分组与早期不同，不将全部新增轨迹视为独立成功示范，也未核验每帧图像或下游训练增益。
