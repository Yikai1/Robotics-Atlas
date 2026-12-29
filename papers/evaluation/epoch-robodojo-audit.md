---
id: "epoch-robodojo-audit"
name: "Epoch AI · RoboDojo audit"
title: "RoboDojo-Sim (LLM + harness) – Benchmark review"
date: "2026-12-02"
area: "evaluation"
topics: ["结果复核", "Harness 编排", "评测基准", "RUA"]
source: "https://epoch.ai/benchmarks/robodojo-sim/review#scoring-errors"
origin: "atlas-index"
track: "audit"
grade: "B"
rua: "audit"
trace: {"node": "epoch-robodojo-audit", "depth": "L3", "url": "https://epoch.ai/benchmarks/robodojo-sim/review#scoring-errors", "peer": "2609.24170"}
idea: {"en": "Constructs counterexamples to task scoring rules and recomputes rankings with and without replacement runs.", "zh": "逐项构造判分反例，再用重测前后的成绩重排榜单，检验评分规则和重测对排名的影响。"}
cites: []
simulation: "verification"
simContribution: {"en": "Counterexamples exercise simulated task checkers to reveal the effect of scoring errors.", "zh": "按仿真任务定义构造反例并实际执行判分程序，量出判据错误的影响。"}
---

# RoboDojo-Sim (LLM + harness) – Benchmark review

[原始来源](https://epoch.ai/benchmarks/robodojo-sim/review#scoring-errors)
