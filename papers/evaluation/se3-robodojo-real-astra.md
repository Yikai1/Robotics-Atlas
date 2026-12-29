---
id: "se3-robodojo-real-astra"
name: "SE3 RoboDojo Real"
title: "RoboDojo Real Evaluation of GPT-6.3 Astra Max Fast in Zero-Shot Operation"
date: "2026-12-16"
area: "evaluation"
topics: ["结果复核", "真机评测", "零样本泛化", "RUA"]
source: "https://huggingface.co/datasets/se3labs/real-robodojo-eval-gpt-6-3-astra-zeroshot/blob/a00b4a03a886e6a5482a06cb5258565b0d542ee7/meta/episodes/chunk-000/file-000.parquet"
origin: "atlas-index"
track: "audit"
grade: "B"
rua: "audit"
trace: {"node": "se3-robodojo-real-astra", "depth": "L3", "url": "https://huggingface.co/datasets/se3labs/real-robodojo-eval-gpt-6-3-astra-zeroshot/blob/a00b4a03a886e6a5482a06cb5258565b0d542ee7/meta/episodes/chunk-000/file-000.parquet", "peer": "2612.36158"}
idea: {"en": "Independently checks final states after zero-shot hardware trials to identify false completion claims and successes recorded as timeouts.", "zh": "在真机零样本操作后独立复查终态，统计模型自报完成却未成功和超时却已成功的情况。"}
cites: []
validation: ["hardware"]
---

# RoboDojo Real Evaluation of GPT-6.3 Astra Max Fast in Zero-Shot Operation

[原始来源](https://huggingface.co/datasets/se3labs/real-robodojo-eval-gpt-6-3-astra-zeroshot/blob/a00b4a03a886e6a5482a06cb5258565b0d542ee7/meta/episodes/chunk-000/file-000.parquet)
