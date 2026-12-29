---
id: "omnidive-streaming"
name: "OmniDive · Streaming"
title: "Full-Duplex Streaming Is More Than CUA: Building OmniDive Across vLLM and vLLM-Omni"
date: "2026-12-19"
area: "systems"
topics: ["实时交互", "全双工", "RUA"]
source: "https://dex-gem.ai/blog/omnidive-full-duplex-inference/#step-boundary-cancellation-full-noise-cold-replacement"
origin: "atlas-index"
track: "latency"
grade: "A"
rua: "runtime"
trace: {"node": "omnidive-streaming", "depth": "L3", "url": "https://dex-gem.ai/blog/omnidive-full-duplex-inference/#step-boundary-cancellation-full-noise-cold-replacement", "peer": "2611.03103"}
idea: {"en": "Selects commands within an action chunk using elapsed simulation steps to align streaming predictions with ongoing motion.", "zh": "按推理期间已经过去的仿真步数选取动作段中的对应位置，让流式输出跟上实际运动进度。"}
cites: []
validation: ["sim"]
---

# Full-Duplex Streaming Is More Than CUA: Building OmniDive Across vLLM and vLLM-Omni

[原始来源](https://dex-gem.ai/blog/omnidive-full-duplex-inference/#step-boundary-cancellation-full-noise-cold-replacement)
