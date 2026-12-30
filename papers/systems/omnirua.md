---
id: "omnirua"
name: "OmniRUA"
title: "OmniRUA — A Unified Model for Real-Time and Full-Duplex Robot-Use Agents"
date: "2026-12-26"
area: "systems"
topics: ["实时交互", "全双工", "RUA"]
source: "https://github.com/boss-server-ops/OmniRUA/blob/25c651fdf9cfa62f52ddca1debe6fc76c2b4c82b/README.md#L119-L154"
origin: "atlas-index"
track: "latency"
grade: "B"
rua: "runtime"
trace: {"node": "omnirua", "depth": "L3", "url": "https://github.com/boss-server-ops/OmniRUA/blob/25c651fdf9cfa62f52ddca1debe6fc76c2b4c82b/README.md#L119-L154", "peer": "2612.34811"}
idea: {"en": "Combines continuous visual monitoring, bilingual speech and action planning in one model so interruptions share context with robot control.", "zh": "在同一模型中持续监看画面、接收中英语音并规划动作，让语音打断和机器人控制共享上下文。"}
cites: ["2204.01691", "2209.07753", "2303.03378", "2306.03310", "2307.05973", "2307.15818", "2406.09246", "2410.08001", "2502.19417", "2607.04434", "2607.14695", "2612.34811"]
secondary: "policy"
report: "https://arxiv.org/abs/2612.45239"
evidence: {"2204.01691": "https://arxiv.org/html/2612.45239v1#bib.bib1", "2307.15818": "https://arxiv.org/html/2612.45239v1#bib.bib4", "2410.08001": "https://arxiv.org/html/2612.45239v1#bib.bib12", "2607.04434": "https://arxiv.org/html/2612.45239v1#bib.bib50", "2303.03378": "https://arxiv.org/html/2612.45239v1#bib.bib3", "2607.14695": "https://arxiv.org/html/2612.45239v1#bib.bib56", "2307.05973": "https://arxiv.org/html/2612.45239v1#bib.bib5", "2406.09246": "https://arxiv.org/html/2612.45239v1#bib.bib8", "2209.07753": "https://arxiv.org/html/2612.45239v1#bib.bib2", "2306.03310": "https://arxiv.org/html/2612.45239v1#bib.bib7", "2502.19417": "https://arxiv.org/html/2612.45239v1#bib.bib15", "2612.34811": "https://arxiv.org/html/2612.45239v1#bib.bib45"}
validation: ["sim", "hardware"]
---

# OmniRUA — A Unified Model for Real-Time and Full-Duplex Robot-Use Agents

[原始来源](https://github.com/boss-server-ops/OmniRUA/blob/25c651fdf9cfa62f52ddca1debe6fc76c2b4c82b/README.md#L119-L154)

## 补充笔记

2026-12-30 核查。[12 月 28 日预印本](https://arxiv.org/html/2612.45239v1)补充了同一项目的消融和实机证据。[官方实现](https://github.com/boss-server-ops/OmniRUA)及 [9B](https://huggingface.co/heart666888/OmniRUA-9B)、[27B](https://huggingface.co/heart666888/OmniRUA-27B) 模型页可访问。

声音进入共享模型时，语音桥将软词嵌入与声学残差结合。视觉监控在中间层提前退出，后台补算后续层缓存；分层缓存保留初始要求及近期片段。用户插话时，系统回退尚未播出的文本，防止模型误以为人已经听到。表 2 对每个模型各做 64 次配对实验，不回退时对未说出口关键词的错误确认率分别为 87.5% 和 100%。

§4.5、图 4 和表 4 中，单张 RTX 5090 上的 9B BF16 控制 Piper 机械臂，六项任务各 30 次，共成功 167/180。实时记录中监控频率 27–35 Hz，从收到音频块到发出停臂指令为 57–85 毫秒，重规划代码为 0.31–1.07 秒。停臂指令延时不包含机械制动。§5 还报告了闲聊触发误停，RUABench Dyn-17 上所有参试模型的任务成功率都为零。
