---
id: "airdive-look-again"
name: "AirDive"
title: "AirDive: When Should a Robot Look Again?"
date: "2026-12-20"
area: "perception"
topics: ["主动感知", "实时交互", "视觉感知", "RUA"]
source: "https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=37"
report: "https://arxiv.org/abs/2612.47757"
origin: "atlas-index"
cites: ["2609.32862", "2610.01939", "2610.30051", "2612.14929", "2612.26902"]
evidence: {"2609.32862": "https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=84", "2610.01939": "https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=84", "2610.30051": "https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=84", "2612.14929": "https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=84", "2612.26902": "https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=84"}
track: "active"
grade: "A"
rua: "control"
trace: {"node": "airdive-look-again", "depth": "L3", "url": "https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=37", "peer": "2612.24820"}
idea: {"en": "The agent searches the current RGB-D image for a grasp matching the instruction and requests another view only if uncertainty remains.", "zh": "先在当前彩色深度图里寻找符合指令的替代抓法，仍无法确定目标时才请求换个角度再看。"}
validation: ["sim"]
---

# AirDive: When Should a Robot Look Again?

[原始来源](https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=37)

## 补充笔记

2027-01-01 核查。[2026-12-30 发布的 v1](https://arxiv.org/pdf/2612.47757v1)。作者的 [AirDive 仓库](https://github.com/modaxiansheng/AirDive) 与早期技术报告一致。表1在4,552组配对起点固定底层策略，对照直接抓取与主动再观察。按校准集分组的挽救数减去破坏数，选择哪些组值得再次观察。图1和表7表明，仅更换等长任务清单，四个策略间的胜负差距在首次命中时平均移动8.65个百分点，追踪到释放时为6.35个百分点。任务组成会改变排名，不能把一次榜单外推到所有抓取任务。

## 引用定位

- [RoboFoundry](https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=84)
- [PyRUA-Lean](https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=84)
- [LIBERO-10 frontier models](https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=84)
- [SpecRUA](https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=84)
- [StreamRUA](https://github.com/modaxiansheng/AirDive/blob/ebd3febfe902e318a051bef63944667a312badcb/docs/paper/AirDive-TR.pdf#page=84)
