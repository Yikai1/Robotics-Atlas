---
id: "scaling-touch"
name: "Scaling Touch"
title: "Scaling Touch for Robot Dexterity through Simulation"
date: "2026"
area: "simulation"
topics: ["触觉感知", "仿真平台", "灵巧操作", "灵巧手"]
source: "https://tactilesim.github.io/"
origin: "public-source"
track: "calibration"
grade: "B"
idea: {"en": "Real sensor responses calibrate simulated touch so a dexterous hand can reuse learned contact feedback on hardware.", "zh": "用真实传感器的受力响应标定仿真触觉模型，让机械手把仿真中学到的接触反馈用于真机。"}
cites: []
simulation: "sensors"
validation: ["sim", "hardware"]
simContribution: {"en": "Paired loads and sensor readings calibrate how simulated touch responds to force.", "zh": "用真实载荷与传感器读数标定虚拟触觉的受力响应。"}
---

# Scaling Touch for Robot Dexterity through Simulation

[原始来源](https://tactilesim.github.io/)

## 补充笔记

结合真实传感器受力标定和统一的接触观测模型，研究如何把仿真中学到的触觉反馈迁移到硬件。
