# Simulation · 怎样判断仿真是否可信

[打开图谱](https://yikai1.github.io/Robotics-Atlas/?lang=zh&view=simulation&priority=all#2610.28585) · [浏览 19 组对照](https://yikai1.github.io/Robotics-Atlas/?view=simulation&section=compare&priority=all&lang=zh) · [含独立验证的仿真模块](https://yikai1.github.io/Robotics-Atlas/?view=simulation&studies=1&section=list&priority=all&lang=zh) · [English](simulation.md)

**移去论文里的策略成绩后，还能具体说出它构建、修正或检验了什么仿真对象吗？** 先用这个问题筛选，再看论文将什么当作主要成果。有三种去向。

| 去向 | 判断依据 | 例子 |
|---|---|---|
| 专题默认显示 | 主要成果是可执行环境、物理或传感模型、仿真运行机制、标定方法，或检验仿真可信度的证据 | [SceneRig](https://arxiv.org/abs/2610.28585) 用物理试跑迭代修正场景。[DreamTamer](https://arxiv.org/html/2612.39173v2#S4.SS3) 固定真机动作，研究学习式模拟器的预测波动。 |
| 打开「纳入独立验证的仿真模块」 | 整篇研究侧重其他问题，但有能单独找到的仿真方法及检验。每项都附原文定位 | [SimVLA](https://arxiv.org/html/2610.11248v1#A3.T3) 的附录 C 单独验证了机械臂辨识。[RUABench](https://arxiv.org/html/2612.25287v2#S5.T4) 单测仿真并发与计时。 |
| 在全库查找 | 仿真提供训练样本、奖励、搜索空间或考试环境，主要改动落在策略、数据或执行流程上 | [PEAR](https://arxiv.org/abs/2611.18562) 训练决策模型，[RMA](https://arxiv.org/abs/2107.04034) 让控制器在线适应，[Code as DAgger](https://arxiv.org/abs/2612.10332) 采集纠错数据。 |

默认显示 **126 项**，涵盖全部阅读级别。开关另加 **12 项**。选择 S + A 只改变阅读优先级。查看[所有已标注仿真试验的工作](https://yikai1.github.io/Robotics-Atlas/?lang=zh&validation=sim&priority=all&section=list)，可以同时找到仿真研究及其应用。该标签只说明已记录的验证条件，未标注的工作仍可能使用仿真。

## 从一次抽屉拉取失败开始

假设一套策略能在仿真里打开抽屉，上机却只拉动几毫米。在换策略前，先确定第一次分歧发生在何处。以下问题是建议的诊断实验，论文各有自己的测试条件。

| 要查的环节 | 建议并读 | 固定什么、检查什么 |
|---|---|---|
| [Real2Sim 场景重建](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=scene&lang=zh) | [SceneRig](../papers/simulation/2610.28585.md) 与 [SimNet++](../papers/simulation/2612.13621.md) | 对齐实景尺寸与相机。启动重力、保持机器人静止，检查抽屉是否自己滑动。 |
| [可交互资产与场景生成](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=assets&lang=zh) | [USDCraft v2](../papers/simulation/2612.03411.md) 与 [RoboCodeVerse](../papers/simulation/2612.10470.md) | 卸下控制器，沿关节全行程检查轴、限位、把手碰撞体与柜体干涉。 |
| [系统辨识与标定](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=calibration&lang=zh) | [PokeBot](../papers/simulation/2612.25144.md) 与 [WareVerse](../papers/simulation/2612.41737.md) | 分别用空载和带载轨迹约束驱动与物体参数。留出另一档速度，检查摩擦与延迟是否相互抵消。 |
| [物理建模与接触求解](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=physics&lang=zh) | [MuJoCo](../papers/simulation/mujoco.md) 与 [DiffTaichi](../papers/simulation/1910.00935.md) | 固定指令，分别改变步长和求解容差。记录起滑时刻与穿透。若依赖梯度，再检查碰撞附近的导数。 |
| [传感器与触觉仿真](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=sensors&lang=zh) | [TACTO](../papers/simulation/2012.08456.md) 与 [Taxim](../papers/simulation/2109.04027.md) | 固定压头和载荷。先查接触斑，再查光照和标记点位移，避免把成像偏差归到摩擦。 |
| [学习式与混合仿真](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=world&lang=zh) | [ProWorld](../papers/simulation/2610.15294.md) 与 [DreamTamer](../papers/perception/2612.39173.md) | 同一初态分别拉、推、停。检查画面中的手与把手是否一起运动，再固定动作换种子，核对成败。 |
| [仿真平台与运行机制](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=platform&lang=zh) | [Isaac Gym](../papers/simulation/2108.10470.md) 与 [Isaac Lab](../papers/simulation/2511.04831.md) | 固定物理步、控制抽取率和环境数，分开测纯物理、加相机、完整闭环的耗时，同时核对传感器时间戳。 |
| [仿真正确性检验](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=verification&lang=zh) | [SimuGuard](../papers/evaluation/2610.41857.md) 与 [SimAudit](../papers/evaluation/2611.25179.md) | 关闭指尖碰撞作为负对照。若抽屉仍被拉动，先查物理和约束。若没动却通过，先查验收代码。 |
| [仿真与实机一致性](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=validation&lang=zh) | [SIMPLER](../papers/evaluation/2405.05941.md) 与 [TwinTrial](../papers/evaluation/2612.26425.md) | 对齐起点与时钟，先比较相同动作的轨迹，再检查逐次成败和策略排名。用真机复跑衡量结果自身的波动。 |

## 容易混淆的四条边界

**场景、资产与数据。** 目标是还原这一台真实设备时，看关节、碰撞与动作重放。目标是生成一类可动设备时，看生成规则与单个资产能否独立运行。[SimScale](https://arxiv.org/abs/2611.41502) 提供类别级程序生成器，另行检查几何与覆盖，归资产。同组留下的另一项 [InSpatio-R2S2R](https://arxiv.org/abs/2612.21930) 从照片和标定信息构建能试运行的工作区，归场景重建。只重排示范、为轨迹补标签、对旧录像改背景的工作留在数据方向。几何对齐仍可参考 [AHa-3D](../papers/simulation/2612.15487.md)，图像误差不足以证明接触可信。

**辨识与适应。** 问实测数据最后改了谁。[ASAP](../papers/simulation/2502.01143.md) 将补偿放回模拟环境，[ShadowMimic](../papers/simulation/2612.29589.md) 可离线标定执行器。[TAM](../papers/simulation/2606.06218.md) 在线修正下发力矩。它仍在全库 Simulation & Dynamics 方向。域随机化只有在估计或检验仿真参数分布本身时才进入本专题。

**仿真评测与用仿真评策略。** [RoboDojo](../papers/evaluation/2607.04434.md) 的基准任务衡量策略能力。专门构造反例检查其[判分器](../papers/evaluation/epoch-robodojo-audit.md)属于正确性检验。检验通过仍不能推出仿真成绩预测真机成绩。[SIMPLER 图 2](https://arxiv.org/html/2405.05941v1#S3.F2) 对比线性相关和排序错误。即使排序正确，分数也可能普遍偏高。同一策略的总成功率接近，也可能在不同试次上失败。

**策略论文中的有用证据。** [SimVLA 表 3](https://arxiv.org/html/2610.11248v1#A3.T3) 的 10 条留出轨迹上，默认参数、仅关节、仅末端、联合辨识的平均末端误差分别为 83.4、14.7、13.4 和 13.3 mm。主要差别出现在标定前后，联合目标相对只用末端的均值仅差 0.1 mm。这个表支持校准有效，不能据此断定联合目标普遍最优，也没有验证物体接触。类似地，[Saros 表 1](https://arxiv.org/html/2612.34257v1#S6.T1) 单测视频和机器人状态预测，[World-model RL §6.1](https://arxiv.org/pdf/2612.35592#page=9) 比较五个策略检查点的仿真与真机成绩，二者可从开关进入。

## 七篇综述与比较研究如何影响收录

以下分组是本站为机器人仿真研究做的取舍。原综述还覆盖多种下游用途。

| 原文与核读位置 | 原文区分了什么 | 在图谱中的处理 |
|---|---|---|
| [3D Generation for Embodied AI and Robotic Simulation](https://arxiv.org/html/2604.26509v5) §I、III–V | 可部署的物体生成、场景构造、实例孪生、数据增广与示范各有产物。仅有新视角合成时缺少可仿真的几何。 | 分开真实实例重建与可复用资产生成。示范数量不作入选条件。 |
| [A Survey of Robotic Navigation and Manipulation with Physics Simulators](https://arxiv.org/html/2505.01458v1) §2–3、表 2 | 平台表比较引擎、动力学类型、渲染、导入和 GPU 支持。基准与学习方法另列。 | 分开物理求解、传感观测和运行平台。用某个平台跑算法不自动归入平台。 |
| [Contact Models in Robotics](https://arxiv.org/pdf/2304.06372#page=11) §III–IV | 分析接触定律的近似、数值残差、步长、停止条件和求解耗时，最后再考察控制应用。 | 比较求解器时固定物理问题。只报告任务回报的工作不作接触模型证据。 |
| [Robot Learning From Randomized Simulations](https://www.frontiersin.org/journals/robotics-and-ai/articles/10.3389/frobt.2022.799893/full) §3.4、§5.2.1–5.2.3 | 估计参数可用于条件策略，也可用实测轨迹更新仿真分布或推断参数后验。 | 检查估计结果是否改变模型或其采样分布。仅策略在线适应留在控制与策略方向。 |
| [The Reality Gap in Robotics](https://arxiv.org/html/2510.20808v1) §4.1–4.2、§5.1–5.2 | 改善模型、容忍偏差、评估差距和测量迁移表现各自回答不同问题。 | 将仿真标定和实机一致性分开。单次上机成功不能证明仿真有预测力。 |
| [World Model for Robot Learning](https://arxiv.org/html/2605.00080v1#S4) §4、图 5 | 区分内部预测、交互环境、评估器，进一步区分固定环境练策略和利用失败修订环境。 | 追踪哪个模型被更新，要求对动作后果的预测或交互机制有独立贡献。 |
| [World Models for Robotic Manipulation](https://arxiv.org/pdf/2606.00113#page=19) §V-D、§VIII、表 III | 预测保真度、下游表现和模拟器可靠性是三类证据，还要检查滚动漂移与策略利用模型漏洞。 | 将学习式环境和可信度检验分组。画面质量、逐次成败和策略排序分别解释。 |

另参考 [Real2SimLab §2](https://arxiv.org/html/2611.34849v1#S2) 对可执行程序、原生评分器和研究地图的组织方式。它是一项平台工作，未计入上述七篇。

## 2026-12-29 收录复核

以 [上一版](https://github.com/Yikai1/Robotics-Atlas/tree/1ca54a0) 的 252 项为基线。按原记录、贡献描述和研究对象逐项筛查，重点回查边界工作的原文、图表、项目或复核报告。这里记录的是收录判断，未对全部研究复现实验或逐篇完成全文评审。

| 旧分组 | 原有 | 默认保留 | 仅开关可见 | 回到全库 |
|---|---:|---:|---:|---:|
| 场景重建 | 27 | 13 | 3 | 11 |
| 资产与任务生成 | 25 | 19 | 0 | 6 |
| 物理、接触与触觉 | 22 | 18 | 0 | 4 |
| 系统辨识与标定 | 25 | 17 | 2 | 6 |
| 平台与世界模型 | 29 | 16 | 3 | 10 |
| 合成数据与纠错 | 41 | 2 | 0 | 39 |
| 训练与 Sim2Real | 33 | 0 | 1 | 32 |
| 仿真评测 | 50 | 30 | 3 | 17 |
| **合计** | **252** | **115** | **12** | **125** |

另从已有记录补入 DreamTamer、[投篮判分复核](../papers/evaluation/dunk-test-audit.md) 和 [RoboDojo 判分复核](../papers/evaluation/epoch-robodojo-audit.md)。新建 MuJoCo、DiffTaichi、TACTO、Taxim、[SAPIEN](../papers/simulation/2003.08515.md)、Isaac Gym、Isaac Lab 和 SIMPLER 八条基础记录。两项判分复核属于公开审计材料。论文、平台和复核材料共用图谱入口，证据类型可在各自的原始来源核对。
