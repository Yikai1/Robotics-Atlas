---
id: "embodiinfer-tuning"
name: "EmbodiInfer · Kernel tuning"
title: "Agent-driven kernel optimization: profiling to whole-model benchmarks"
date: "2026-10-28"
area: "systems"
topics: ["部署加速", "算子优化", "评测基准", "RDA"]
source: "https://github.com/BUAA-CI-LAB/EmbodiInfer/blob/3de90b810a0c1ae1b84ea9e8d3a726f8073c490f/docs/proposals/0008-kernel-tuning.md"
origin: "atlas-index"
track: "latency"
grade: "B"
rua: "runtime"
trace: {"node": "embodiinfer-tuning", "depth": "L3", "url": "https://github.com/BUAA-CI-LAB/EmbodiInfer/blob/3de90b810a0c1ae1b84ea9e8d3a726f8073c490f/docs/proposals/0008-kernel-tuning.md", "peer": "2612.10445"}
idea: {"en": "Uses profiling to guide kernel edits by coding agents and replays identical observations to measure whole-model savings.", "zh": "让编程智能体依据性能分析改写 GPU 算子，再回放相同观测核对整模型实际节约的时间。"}
cites: []
---

# Agent-driven kernel optimization: profiling to whole-model benchmarks

[原始来源](https://github.com/BUAA-CI-LAB/EmbodiInfer/blob/3de90b810a0c1ae1b84ea9e8d3a726f8073c490f/docs/proposals/0008-kernel-tuning.md)
