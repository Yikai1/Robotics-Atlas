---
id: "world2code"
name: "World2Code"
title: "Robot Manipulation without Visual Tokens"
date: "2026-12-08"
area: "perception"
topics: ["代码即策略", "视觉表征", "机器人操作", "RUA", "机械臂"]
source: "https://zhangcxlvii.github.io/robot-manipulation-without-visual-tokens/assets/Robot_Manipulation_without_Visual_Tokens_git.pdf"
origin: "atlas-index"
track: "geometry"
grade: "C"
rua: "long"
trace: {"node": "world2code", "depth": "L2", "url": "https://zhangcxlvii.github.io/robot-manipulation-without-visual-tokens/assets/Robot_Manipulation_without_Visual_Tokens_git.pdf#page=6", "peer": "2612.17172"}
idea: {"en": "Camera images become SVG geometry that a language model reads as code to guide object alignment.", "zh": "将相机画面转成描述几何关系的 SVG，让纯语言模型读取图形代码并指挥机械臂对齐物体。"}
cites: []
secondary: "agent"
validation: ["hardware"]
---

# Robot Manipulation without Visual Tokens

[原始来源](https://zhangcxlvii.github.io/robot-manipulation-without-visual-tokens/assets/Robot_Manipulation_without_Visual_Tokens_git.pdf)

## 补充笔记

把观测中的几何关系压缩成可供语言模型处理的矢量表达，再据此编写动作。可分析符号表示保留了哪些操作所需的信息。
