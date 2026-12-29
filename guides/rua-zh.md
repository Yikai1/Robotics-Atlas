# Robot-use agents 阅读路线

[English](rua.md) · [打开 RUA 专题](https://yikai1.github.io/Robotics-Atlas/?view=rua&lang=zh)

设想机械臂能抓起钥匙，却总是对不准锁孔。**插入失败后，系统能改什么？** 用这个假设场景读下面四篇论文，可以看到四种不同的干预方式。各篇原文的实验任务不同。

| 从这篇开始 | 方法改在哪一层 | 放到插钥匙的例子里怎么判断 |
|---|---|---|
| [OpenRUA](../papers/agent/2610.02459.md) | 编程智能体查阅 ROS 2 文档，自己读取传感器并编写运动控制程序。 | 哪些测量和纠偏步骤是智能体现场写出来的？ |
| [PEAR](../papers/agent/2611.18562.md) | 用仿真奖励训练推理模型，让它看图读指令后直接给出下一个末端位姿。 | 移动锁孔和只改指令，模型能否分别调整动作？ |
| [SkillWeaver](../papers/agent/2609.36171.md) | 视觉语言模型搜索已有闭环技能的组合与参数，验收成功轨迹后用作训练示范。 | 调整抓取参数能否解决插入问题？只看图像的学生策略能否学会？ |
| [CoGrow](../papers/agent/2612.18192.md) | 先针对卡住的阶段训练控制器，学习停滞后再修改规划器划分技能的方式。 | 成功是因为接触控制更准，还是上一步把钥匙摆到了更容易插入的姿态？ |

OpenRUA 和 PEAR 适合比较模型与工具各自承担的控制工作。SkillWeaver 和 CoGrow 进一步追问谁来开发技能。专题同时覆盖执行任务的机器人使用智能体（RUA）、负责开发技能的机器人研发智能体（RDA），以及相关训练和评测工作。一项工作可以兼具两种角色。

## 九个研究方向

点击方向名可查看该方向所有优先级的工作。表中配对按研究问题组织，实际引用关系见各篇记录。

| 研究方向 | 建议并读 | 如何判断差异 |
|---|---|---|
| [RUA & Post-training](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=control&lang=zh) | [PEAR-Go](../papers/agent/2612.29072.md) · [PyRUA-Coder](../papers/systems/2612.17172.md) | 前者把练习切短并限制冗长推理，后者把多步动作写进代码。分开数模型调用次数和实际动作步数。 |
| [Harnesses & Generalization](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=harness&lang=zh) | [PARIS](../papers/agent/2612.34830.md) · [Uni-MemRSI](../papers/agent/2612.41662.md) | 换一批起点，检查撤掉教师后学生能否独立执行，以及物体移动后保存的流程是否仍然适用。 |
| [Skills & Experience Reuse](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=skills&lang=zh) | [ASPIRE](../papers/agent/2607.00272.md) · [Cléo](../papers/agent/2612.07934.md) | 冻结调试好的技能库或训练好的学生策略，逐项记录部署时哪些步骤仍需要智能体参与。 |
| [Long-horizon Evaluation](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=long&lang=zh) | [RoboDojo](../papers/evaluation/2607.04434.md) · [WEDex](../papers/manipulation/2612.40532.md) | 区分阶段得分和反复完成整项任务的能力。分别数有多少次进入接触阶段、其中多少次接触成功。 |
| [Reconstruction & Transfer](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=sim&lang=zh) | [RoboRAS](../papers/simulation/2612.12589.md) · [SimuGuard](../papers/evaluation/2610.41857.md) | 根据实测标定误差确定合理的随机化范围。遇到异常接触先回放，修复物理参数后再让策略闭环重跑。 |
| [Inference & Monitoring](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=runtime&lang=zh) | [ReSteer](../papers/evaluation/2603.17300.md) · [JevStream-RUA](../papers/agent/mosi-spoken-corrections.md) | 动作执行到一半时更改指令，记录机械臂什么时候真正转向新目标，以及最后有没有完成。 |
| [Demonstration Quality](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=data&lang=zh) | [FOCUS](../papers/policy/2612.29411.md) · [CuraEval](../papers/evaluation/2610.38221.md) | 学生从画面里能看出教师为什么这样动吗？固定相机输入、训练预算和检查点选择规则再比较。 |
| [Navigation & Spatial Reasoning](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=nav&lang=zh) | [LM-Nav](../papers/navigation/2207.04429.md) · [Nav-RUA](../papers/navigation/2612.20497.md) | 分别换路线和换建筑，区分识别地标与复用旧地图两种能力。 |
| [Benchmark Audits](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=audit&lang=zh) | [Native-RUA 时钟复测](../papers/evaluation/native-rua-robodojo-clock.md) · [PyRUA-Coder 评分复核](../papers/evaluation/pyrua-robolab-audit.md) | 模型思考时仿真是否继续推进？物体没有提起也可能拿满进度分吗？比较总分前先查这两项。 |

## 怎样判断一次改进是否有效

1. **对齐起点。** 记下相机视角、标定、动作接口、初始工具、重试次数和仅仿真可见的状态，分开训练布局与测试布局。
2. **算清练习成本。** 并读 [RAX](../papers/agent/2610.22496.md) 和 [ENPIRE](../papers/agent/2606.19980.md)。除了实际耗时，还要记录各机器人累计工时、并行数、复位次数与人工介入。
3. **检验留下的能力。** 冻结程序、策略或记忆，在相同起点分别启用与关闭，既数救回了几次，也数丢掉了几次原有成功。[RUA-Forget](../papers/agent/2612.41181.md) 展示了为什么要分情况看。物体滑落后清空旧对话有助于恢复，仍然抓稳时同样做却可能让机器人放弃正确计划。
