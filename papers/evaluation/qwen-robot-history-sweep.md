---
id: "qwen-robot-history-sweep"
name: "Qwen · Robot history"
title: "Qwen4-35B-A3B and Qwen3.5-4B robot finetunes across five template and memory settings"
date: "2026-12-24"
area: "evaluation"
topics: ["结果复核", "记忆检索", "RUA"]
source: "https://huggingface.co/datasets/LehongWu/qwen4-35b-qwen35-4b-robot-eval-1223/resolve/7530fbfb78940295133c275558f3be9461e42e72/robot_five_settings.csv"
origin: "atlas-index"
track: "analysis"
grade: "C"
rua: "harness"
trace: {"node": "qwen-robot-history-sweep", "depth": "L3", "url": "https://huggingface.co/datasets/LehongWu/qwen4-35b-qwen35-4b-robot-eval-1223/resolve/7530fbfb78940295133c275558f3be9461e42e72/robot_five_settings.csv", "peer": "2611.16009"}
idea: {"en": "Varies prompt templates and retained history while tracking repeated actions, grasp attempts and timely completion separately.", "zh": "更换提示模板和保留的历史信息，分别统计重复动作、发生抓取和按时完成整项任务的次数。"}
cites: []
validation: ["sim"]
---

# Qwen4-35B-A3B and Qwen3.5-4B robot finetunes across five template and memory settings

[原始来源](https://huggingface.co/datasets/LehongWu/qwen4-35b-qwen35-4b-robot-eval-1223/resolve/7530fbfb78940295133c275558f3be9461e42e72/robot_five_settings.csv)
