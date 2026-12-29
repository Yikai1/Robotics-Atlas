# Robotics Atlas 机器人研究图谱

**[中文图谱](https://yikai1.github.io/Robotics-Atlas/?lang=zh) · [RUA 专题](https://yikai1.github.io/Robotics-Atlas/?view=rua&lang=zh) · [方法对照](https://yikai1.github.io/Robotics-Atlas/?section=compare&lang=zh) · [English](README.md)**

全库收录 1,082 项论文、报告、工程和评测，每项都提供中英文核心思路。图谱默认展示 100 项精选，点击「全部」可以展开完整目录。搜索始终覆盖全库，按 `/` 或 `Ctrl/⌘ K` 可查论文名、方法、技术标签或 arXiv 编号。

## 从一个问题开始

| 研究问题 | 对照工作 | 观察重点 |
| --- | --- | --- |
| 智能体把决策交给了谁？ | [OpenRUA](papers/agent/2610.02459.md) 和 [PEAR](papers/agent/2611.18562.md) | 前者让编程智能体写 ROS 2 程序，后者用仿真奖励训练模型直接选末端位姿。 |
| 已有技能解决不了任务时怎么办？ | [SkillWeaver](papers/agent/2609.36171.md) 和 [CoGrow](papers/agent/2612.18192.md) | 看改变技能参数能否恢复，再看是否需要重训控制器或改写高层计划。 |
| 仿真单步预测更准，真机就一定更稳吗？ | [ASAP](papers/locomotion/2502.01143.md) 和 [ShadowMimic](papers/locomotion/2612.29589.md) | 在相同留出动作上分别检查单步误差和整段动作完成率。 |

[阅读 RUA 指南](guides/rua-zh.md) 或 [浏览 32 组方法对照](https://yikai1.github.io/Robotics-Atlas/?section=compare&lang=zh)。对照中的验证建议可用于设计实验，不能据此断言某篇论文做过相应实验。

## 研究方向与阅读顺序

全库按十个研究方向组织，每个方向下设置三至四个子类。运动控制归入 [Locomotion & WBC](https://yikai1.github.io/Robotics-Atlas/?lang=zh&area=locomotion&priority=all)。具体方法仍可用标签检索。

[RUA 专题](https://yikai1.github.io/Robotics-Atlas/?view=rua&lang=zh&priority=all)跨方向收录 917 项工作，分为九类。专题中有 527 项涉及运行时操控（RUA），264 项涉及技能或工具开发（RDA），其中 97 项兼具两种角色。另有 223 项提供评测、仿真或其他背景。专题中的 87 项进入精选。

| 优先级 | 建议阅读场景 | 数量 |
| --- | --- | ---: |
| S | 可能改变研究方向的关键证据 | 19 |
| A | 回答某个问题时优先阅读 | 81 |
| B | 解决具体技术问题时查阅 | 797 |
| C | 了解背景、早期方案或相关案例 | 185 |

图谱用实线表示引用，用虚线表示相似。共记录 3,332 条引用，其中 2,781 条有原文定位。节点大小反映库内被引量。分级、上游复核深度和被引量是三个独立指标。

[来源与分级](SOURCES.md) · [收录与更新](AGENTS.md) · [构建与发布](README.md#sources-and-maintenance)
