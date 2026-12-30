---
id: "actbridge-review"
name: "ActBridge · code review"
title: "ActBridge Agent before and after RoboDojo code review"
date: "2026-12-16"
area: "evaluation"
topics: ["结果复核", "代码即策略", "RUA"]
source: "https://github.com/yaowu-ai/actbridge-robodojo-submission/blob/9cc47a6394a4fe8d8d32246639494f6d0c6603d5/README.md#L20-L46"
origin: "atlas-index"
track: "audit"
grade: "B"
rua: "audit"
trace: {"node": "actbridge-review", "depth": "L3", "url": "https://github.com/yaowu-ai/actbridge-robodojo-submission/blob/9cc47a6394a4fe8d8d32246639494f6d0c6603d5/README.md#L20-L46", "peer": "2611.08318"}
idea: {"en": "Removes step-limit access and layout-specific skills, then compares scores from matched starts before and after code review.", "zh": "移除读取步数限制和针对特定布局调过的技能，在相同起点复测代码审查前后的成绩。"}
cites: ["2204.01691", "2207.05608", "2209.07753", "2209.11302", "2210.03629", "2304.13705", "2305.16291", "2306.03310", "2307.05973", "2307.15818", "2406.09246", "2511.04831", "2607.04434", "2610.01939", "2610.12369", "2610.18867", "2610.23479", "2611.01112", "2611.34750"]
report: "https://arxiv.org/abs/2612.44558"
evidence: {"2204.01691": "https://arxiv.org/html/2612.44558v1#bib.bib2", "2307.15818": "https://arxiv.org/html/2612.44558v1#bib.bib4", "2607.04434": "https://arxiv.org/html/2612.44558v1#bib.bib7", "2610.23479": "https://arxiv.org/html/2612.44558v1#bib.bib9", "2610.12369": "https://arxiv.org/html/2612.44558v1#bib.bib11", "2207.05608": "https://arxiv.org/html/2612.44558v1#bib.bib12", "2307.05973": "https://arxiv.org/html/2612.44558v1#bib.bib13", "2406.09246": "https://arxiv.org/html/2612.44558v1#bib.bib17", "2610.18867": "https://arxiv.org/html/2612.44558v1#bib.bib19", "2611.34750": "https://arxiv.org/html/2612.44558v1#bib.bib20", "2209.07753": "https://arxiv.org/html/2612.44558v1#bib.bib21", "2306.03310": "https://arxiv.org/html/2612.44558v1#bib.bib22", "2511.04831": "https://arxiv.org/html/2612.44558v1#bib.bib26", "2610.01939": "https://arxiv.org/html/2612.44558v1#bib.bib28", "2209.11302": "https://arxiv.org/html/2612.44558v1#bib.bib29", "2611.01112": "https://arxiv.org/html/2612.44558v1#bib.bib31", "2305.16291": "https://arxiv.org/html/2612.44558v1#bib.bib32", "2210.03629": "https://arxiv.org/html/2612.44558v1#bib.bib35", "2304.13705": "https://arxiv.org/html/2612.44558v1#bib.bib36"}
validation: ["sim"]
---

# ActBridge Agent before and after RoboDojo code review

[原始来源](https://github.com/yaowu-ai/actbridge-robodojo-submission/blob/9cc47a6394a4fe8d8d32246639494f6d0c6603d5/README.md#L20-L46)

## 补充笔记

2026-12-30 核查。[12 月 28 日论文](https://arxiv.org/html/2612.44558v1)与[公开评测日志](https://github.com/yaowu-ai/actbridge-robodojo-submission)对应同一套 ActBridge Agent。模型把任务描述转成 Python，通过 SAM 3 分割和多相机几何定位目标，再调用带 IK 检查的双臂接口；思考阶段不推进仿真。最终版本去掉剩余步数信息、从测试布局试跑中积累的技能和建议，并在独立标定场景估计运动常数。

§6.2 表 3 在种子 0、34 个计分任务各 50 回合下做配对。由 v1.0 到 v1.3，按任务等权为 60.1 降至 38.2 分，按四个维度等权为 63.29 降至 40.97 分。表 2 委员会用种子 3 测 v1.3 得 43.48 分，榜单沿用较早名称。分数不能当作二元成功率。三批改动之间未分开复测，因此无法精确分摊步数信息与经验泄漏各自贡献。
