---
id: "robota-pd"
name: "Robota-PD"
title: "Robota-PD: Compressing Reasoning and Accelerating Training in Robot-Use Agents via Privileged Distillation"
date: "2026-12-22"
area: "policy"
topics: ["模型蒸馏", "特权信息", "RUA", "RDA"]
source: "https://robota-ai.github.io/robota-pd/"
origin: "atlas-index"
track: "imitation"
grade: "B"
rua: "control"
trace: {"node": "robota-pd", "depth": "L3", "url": "https://raw.githubusercontent.com/robota-ai/robota-pd/4fc59eb55be1b7404a601c3160be0ebe2454b9bf/index.html", "peer": "2611.18562"}
idea: {"en": "A frozen teacher attempts the same initial state with extra reasoning or simulator access and changes only the student's rewards and advantages.", "zh": "学生和冻结教师从同一场景各自试做，教师可用更长推理或仿真真值，学生只通过奖励和优势获得额外监督。"}
cites: ["2607.08448", "2607.00272", "2612.13193", "2611.18562", "2612.06021", "2612.17172", "2610.40799", "2306.03310", "2607.04434", "2610.28589", "2010.11251", "2107.04034"]
report: "https://arxiv.org/abs/2612.46308"
validation: ["sim"]
evidence: {"2607.08448": "https://arxiv.org/html/2612.46308v1#bib.bib2", "2607.00272": "https://arxiv.org/html/2612.46308v1#bib.bib3", "2612.13193": "https://arxiv.org/html/2612.46308v1#bib.bib6", "2611.18562": "https://arxiv.org/html/2612.46308v1#bib.bib7", "2612.06021": "https://arxiv.org/html/2612.46308v1#bib.bib10", "2612.17172": "https://arxiv.org/html/2612.46308v1#bib.bib11", "2610.40799": "https://arxiv.org/html/2612.46308v1#bib.bib12", "2306.03310": "https://arxiv.org/html/2612.46308v1#bib.bib15", "2607.04434": "https://arxiv.org/html/2612.46308v1#bib.bib16", "2610.28589": "https://arxiv.org/html/2612.46308v1#bib.bib39", "2010.11251": "https://arxiv.org/html/2612.46308v1#bib.bib45", "2107.04034": "https://arxiv.org/html/2612.46308v1#bib.bib46"}
comparisons: [{"id": "2611.18562", "en": "PEAR learns from task outcomes. Robota-PD adds a teacher outcome at the same start, so match tools and compute.", "zh": "PEAR 以任务成败训练动作推理。Robota-PD 额外使用同一起点上冻结教师的结果，需分开控制工具和总算力。"}]
---

# Robota-PD: Compressing Reasoning and Accelerating Training in Robot-Use Agents via Privileged Distillation

[原始来源](https://robota-ai.github.io/robota-pd/)

## 补充笔记

### 2026-12-30 核查 · [arXiv 2612.46308v1](https://arxiv.org/html/2612.46308v1)

学生和冻结教师从同一场景各自试做，教师可用更长推理或仿真真值，学生只通过奖励和优势获得额外监督。

PEAR 直接依据任务结果做强化学习。这里对齐的是起点和成败，学生无需拟合教师的长推理文本。§2.1 的 Beyond-teacher Boost 还会加强教师整组失败而学生独立成功的样本。Fast 用高推理预算教师压缩低预算学生的决策，Lite 给学生多视角定位与测量工具，教师另有真值。

图 5 在同为低推理预算的 LIBERO 四套共 2,000 回合中，PEAR 到 Fast 成功率 13.3%→46.3%，每轮思考 920→370 tokens。零样本 RoboDojo 的 328 回合为 17.7%→29.3%。表 1 在三套各 500 回合、约 4,700 等效 H100 小时下，Lite 为 72.7%，复现 PEAR 为 33.9%。但零训练时工具已让基模从 1.9% 到 10.8%，官方较长训练的 PEAR 为 81.4%。算力匹配的系统差值不能全部归给蒸馏。表 3 的真实图像定位测试不等同于实机执行。
