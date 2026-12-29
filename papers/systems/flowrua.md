---
id: "flowrua"
name: "FlowRUA"
title: "FlowRUA — Full-duplex robot control with streaming speech"
date: "2026-12-26"
area: "systems"
topics: ["实时交互", "语音交互", "全双工", "RUA"]
source: "https://github.com/ZihengXu-Xukespear/FlowRUA/blob/e86d6774b166065e93fde8f5a7570d67bf7e4c21/README.md#L137-L152"
origin: "atlas-index"
track: "latency"
grade: "B"
rua: "runtime"
trace: {"node": "flowrua", "depth": "L3", "url": "https://github.com/ZihengXu-Xukespear/FlowRUA/blob/e86d6774b166065e93fde8f5a7570d67bf7e4c21/README.md#L137-L152", "peer": "2612.26902"}
idea: {"en": "Holds actuator targets at speech onset to limit unwanted motion while transcription and replanning finish.", "zh": "检测到用户开口就先保持执行器目标，等语音识别和规划完成后再切换任务，减少打断期间的误动作。"}
cites: []
validation: ["sim"]
---

# FlowRUA — Full-duplex robot control with streaming speech

[原始来源](https://github.com/ZihengXu-Xukespear/FlowRUA/blob/e86d6774b166065e93fde8f5a7570d67bf7e4c21/README.md#L137-L152)
