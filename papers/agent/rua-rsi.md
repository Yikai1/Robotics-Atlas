---
id: "rua-rsi"
name: "RUA-RSI"
title: "RUA-RSI: Robot-Use Agents That Build Worlds to Recursively Improve Themselves"
date: "2026-12-22"
area: "agent"
topics: ["自我改进", "RUA", "RDA"]
source: "https://raw.githubusercontent.com/RUA-RSI/RUA-RSI.github.io/5db2c9110bfa2d45ad565d6824f2f15307d2d221/assets/RUA-RSI.pdf#page=5"
origin: "atlas-index"
cites: ["2603.22435", "2606.19980", "2607.00272", "2609.10522", "2609.31760", "2609.38982", "2610.01178", "2610.02204", "2610.10479", "2611.09892", "2611.30047", "2610.13947", "2607.04434", "2609.38905", "2405.05941", "2209.07753", "2306.03310", "2303.11366", "mujoco", "2610.12424", "2609.35575"]
evidence: {"2611.30047": "https://raw.githubusercontent.com/RUA-RSI/RUA-RSI.github.io/5db2c9110bfa2d45ad565d6824f2f15307d2d221/assets/RUA-RSI.pdf#page=10", "2610.13947": "https://arxiv.org/html/2612.43061v1#bib.bib22", "2607.04434": "https://arxiv.org/html/2612.43061v1#bib.bib38", "2609.38905": "https://arxiv.org/html/2612.43061v1#bib.bib34", "2405.05941": "https://arxiv.org/html/2612.43061v1#bib.bib30", "2209.07753": "https://arxiv.org/html/2612.43061v1#bib.bib1", "2306.03310": "https://arxiv.org/html/2612.43061v1#bib.bib13", "2303.11366": "https://arxiv.org/html/2612.43061v1#bib.bib24", "mujoco": "https://arxiv.org/html/2612.43061v1#bib.bib16", "2610.12424": "https://arxiv.org/html/2612.43061v1#bib.bib35", "2609.35575": "https://arxiv.org/html/2612.43061v1#bib.bib19"}
track: "memory"
grade: "S"
rua: "skills"
trace: {"node": "rua-rsi", "depth": "L3", "url": "https://raw.githubusercontent.com/RUA-RSI/RUA-RSI.github.io/5db2c9110bfa2d45ad565d6824f2f15307d2d221/assets/RUA-RSI.pdf#page=5", "peer": "2612.37516"}
idea: {"en": "The agent builds a simulator for rehearsal and retains useful routines, testing local practice and cross-scene reuse separately.", "zh": "智能体为当前场景搭建仿真进行预演，再将有效流程留给新场景，分别测试预演和经验继承的作用。"}
validation: ["sim", "hardware"]
report: "https://arxiv.org/abs/2612.43061"
---

# RUA-RSI: Robot-Use Agents That Build Worlds to Recursively Improve Themselves

[原始来源](https://raw.githubusercontent.com/RUA-RSI/RUA-RSI.github.io/5db2c9110bfa2d45ad565d6824f2f15307d2d221/assets/RUA-RSI.pdf#page=5)

## 引用定位

- [RoboLiveMem](https://raw.githubusercontent.com/RUA-RSI/RUA-RSI.github.io/5db2c9110bfa2d45ad565d6824f2f15307d2d221/assets/RUA-RSI.pdf#page=10)

## 补充笔记

### 2026-12-30 核查 · [arXiv 2612.43061v1](https://arxiv.org/html/2612.43061v1)

智能体从当前画面构建可执行环境，先预演和修改操作程序，再在真实任务中执行。

直接写完整程序和在线逐步执行是两个不同基线。图 2 的插充电器任务先构建局部世界，在预演中发现需要再次测量的位置，执行时保留测量逻辑。表 1 固定 Claude Opus 5.5，在 640 个留出场景每景一次，静态程序 63.3%，在线智能体 67.8%，逐场预演 79.7%，加入预先演化的 Meta Harness 后为 83.6%。

表 4 的跨任务继承另测调用成本。表 6 的 Franka 每任务 5 次，双臂展示的口径不同。预演提升任务完成率，并未逐个验证重建物体的接触参数。保留项目首次公开日期，新增预印本定位。
