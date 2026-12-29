---
id: "sim2real-robot-identification"
name: "sim2real-robot-identification"
title: "sim2real-robot-identification"
date: ""
area: "simulation"
topics: ["系统辨识", "Sim2Real", "机械臂"]
source: "https://github.com/iit-DLSLab/sim2real-robot-identification"
origin: "public-source"
track: "calibration"
grade: "B"
idea: {"en": "Matching simulated responses to hardware recordings calibrates dynamics for quadrupeds and robot arms before training.", "zh": "对照真机记录和仿真响应，估计四足机器人或机械臂的动力学参数来校准训练环境。"}
cites: []
simulation: "calibration"
validation: ["sim"]
simContribution: {"en": "Hardware logs provide target responses for fitting robot dynamics in a simulator.", "zh": "直接以真机记录和仿真响应的差异校准可复用的机器人动力学模型。"}
---

# sim2real-robot-identification

[原始来源](https://github.com/iit-DLSLab/sim2real-robot-identification)

## 补充笔记

通过对照真实硬件记录与仿真器响应，估计四足机器人和机械臂的模型参数，便于校准训练环境。
