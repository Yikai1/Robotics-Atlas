---
id: "human2sim-persim"
name: "RS2R · Human2Sim · Persim Labs"
title: "Persim Labs: Dexterous Intelligence from Human Experience"
date: "2026-12-16"
area: "simulation"
topics: ["灵巧操作", "人类视频", "机器人操作", "灵巧手", "系统辨识", "残差强化学习", "RDA", "Sim2Real"]
source: "https://persimlabs.ai/blog/announcement/"
origin: "atlas-index"
track: "calibration"
grade: "B"
rua: "sim"
trace: {"node": "human2sim-persim", "depth": "L2", "url": "https://persimlabs.ai/blog/announcement/#human2sim-env", "peer": "2611.31002"}
idea: {"en": "A human video seeds a reference, then residual policies improve in simulation while real playing errors drive simulator recalibration and local command edits.", "zh": "从人的演奏视频得到参考动作，再交替训练残差策略、用实机错误校准模拟器，并对剩余偏差局部修改关节指令。"}
cites: ["2607.00272", "2606.19980", "2612.07934", "2610.28480", "2611.18562"]
secondary: "control"
validation: ["sim", "hardware"]
report: "https://arxiv.org/abs/2612.46234"
simulation: "calibration"
simContribution: {"en": "Replaying measured positions and commanded targets separately helps isolate contact and drive errors, with ranking checked on fixed real performances.", "zh": "分别重放实测关节和原始指令来分离接触与驱动误差，用固定的实机演奏版本检验重标定能否改善排序。"}
evidence: {"2607.00272": "https://arxiv.org/html/2612.46234v1#bib.bib8", "2606.19980": "https://arxiv.org/html/2612.46234v1#bib.bib9", "2612.07934": "https://arxiv.org/html/2612.46234v1#bib.bib10", "2610.28480": "https://arxiv.org/html/2612.46234v1#bib.bib116", "2611.18562": "https://arxiv.org/html/2612.46234v1#bib.bib130"}
---

# Persim Labs: Dexterous Intelligence from Human Experience

[原始来源](https://persimlabs.ai/blog/announcement/)

## 补充笔记

### Recursive Sim-to-Real: Co-Evolving a Simulator and a Policy through Physical Self-Improvement

2026-12-30 核查。12 月 16 日项目发布已展示人类视频到模拟练习的流程，[12 月 29 日技术报告](https://arxiv.org/abs/2612.46234)给出同一项目的双手演奏实验、仿真重标定与误差分析。沿用原项目记录。

**哪些部分持续改变。** 从人类视频重定向出双臂和双手共 54 关节参考轨迹。仿真内 PPO 以 60 Hz 预测有界残差，可以看到琴键角度和后续目标。上机执行预先生成的关节位置序列，不在线读取琴键修正动作。用演奏记录分别回放实测关节和原始命令，前者检查指尖接触与琴键模型，后者再计入驱动响应。编程智能体调整参数，以历史实机结果校验，下一轮从真机表现最好的轨迹重新开始。接近成功时还直接局部修正指令。[§2、表 1](https://arxiv.org/html/2612.46234v1#S2)

**仿真能不能选对下一次修改。** [表 4、§4.1–4.2](https://arxiv.org/html/2612.46234v1#S4) 固定同一组 172 个演奏版本，重新拟合后模拟与真机错误数的 Spearman 相关系数从 0.30 到 0.84。仅看真机错误少于 30 个的版本时又降至 0.35。另一个案例中，在某次演奏上拟合可以找回本次 93 处中的 80 处错误，到下一版只找到 21 处中的一处。部分轨迹参与了标定，这些数字不能当成跨新任务的独立泛化结果。

**结果与局限。** [表 2](https://arxiv.org/html/2612.46234v1#S3) 的四项任务都曾达到零错误，前三项采用连续三次完整运行中最差一次，第四项是另一套实现，每版只试一次。两条路线从同一轨迹开始的对照中，直接改程序最低仍有 38 处错误，但基线仍在缓慢进步，且目标记录后来做过修订。策略、参考轨迹和模拟器共同变化，不能从该对照归因出某个模块的净收益。项目页提供视频，尚未核实完整训练数据和模型权重。
