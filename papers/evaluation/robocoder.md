---
id: "robocoder"
name: "robocoder"
title: "robocoder: Testing agent-written MuJoCo controllers on withheld starts"
date: "2026-12-13"
area: "evaluation"
topics: ["代码即策略", "仿真平台", "RDA"]
source: "https://github.com/jdoseph/robocoder/blob/bf34d873710789b7d140b7527abbe60ce3b8538e/README.md#L58-L67"
origin: "atlas-index"
track: "analysis"
grade: "B"
rua: "skills"
trace: {"node": "robocoder", "depth": "L3", "url": "https://github.com/jdoseph/robocoder/blob/bf34d873710789b7d140b7527abbe60ce3b8538e/README.md#L58-L67", "peer": "2612.35259"}
idea: {"en": "Agent-written MuJoCo controllers are frozen after development and retested from hidden starts to expose overfitting.", "zh": "开发阶段只开放几个起点，冻结智能体写的 MuJoCo 控制器后再换起点，检查代码是否只适合开发场景。"}
cites: []
validation: ["sim"]
---

# robocoder: Testing agent-written MuJoCo controllers on withheld starts

[原始来源](https://github.com/jdoseph/robocoder/blob/bf34d873710789b7d140b7527abbe60ce3b8538e/README.md#L58-L67)
