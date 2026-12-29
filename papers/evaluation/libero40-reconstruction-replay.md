---
id: "libero40-reconstruction-replay"
name: "LIBERO 40 · Reconstruction"
title: "LIBERO 40 · Evidence requests in single-view reconstruction and replay in simulator-assisted scenes"
date: "2026-12-25"
area: "evaluation"
topics: ["Real2Sim", "三维重建", "仿真迁移", "RDA"]
source: "https://huggingface.co/datasets/Wang-Pengyu/LIBERO40-Real2Sim/resolve/944d15fa408e2258ee82122a73ce84239914c53d/comparison/tasks.csv"
origin: "atlas-index"
track: "audit"
grade: "B"
rua: "sim"
trace: {"node": "libero40-reconstruction-replay", "depth": "L3", "url": "https://huggingface.co/datasets/Wang-Pengyu/LIBERO40-Real2Sim/resolve/944d15fa408e2258ee82122a73ce84239914c53d/comparison/tasks.csv", "peer": "2607.19190"}
idea: {"en": "The study checks what one camera reveals and replays matched actions in simulator-assisted reconstructions to detect outcome changes.", "zh": "先检查单视角录像是否足以重建，再在有仿真测量辅助的场景中重放相同动作，逐项比较成败。"}
cites: []
simulation: "verification"
validation: ["sim"]
simContribution: {"en": "Matched action replay checks outcome preservation and documents where reconstruction needs privileged measurements.", "zh": "回放同一动作，对照重建前后的成败，明确哪些场景依赖额外仿真测量。"}
---

# LIBERO 40 · Evidence requests in single-view reconstruction and replay in simulator-assisted scenes

[原始来源](https://huggingface.co/datasets/Wang-Pengyu/LIBERO40-Real2Sim/resolve/944d15fa408e2258ee82122a73ce84239914c53d/comparison/tasks.csv)
