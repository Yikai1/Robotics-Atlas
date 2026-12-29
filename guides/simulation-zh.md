# Simulation 仿真专题阅读路线

[English](simulation.md) · [打开仿真专题](https://yikai1.github.io/Robotics-Atlas/?view=simulation&lang=zh) · [对照方法](https://yikai1.github.io/Robotics-Atlas/?view=simulation&section=compare&priority=all&lang=zh)

机械臂把积木放进盒子，松手后积木突然弹出，评测记为失败。**应该先改哪一环？**

- **检查运动。** [SimuGuard](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2610.41857) 逐个物理步记录状态并回放可疑接触。找到积木第一次突然加速的时刻，查看它当时是否已与盒壁穿透。
- **检查判分。** [SimAudit](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2611.25179) 用不同完成方式检验判分程序。固定轨迹，核对判据是否符合任务指令，尤其留意机器人用另一种姿态完成任务的情况。
- **检查策略。** 失败可以复现、判分也可信后，再参考 [SimPT](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2610.29161) 从检查点采集恢复示范。换一批起点，检验更新后的策略能否独立完成操作。

积木入盒是帮助阅读的假设例子，各篇实验设置不同。本专题跨研究方向收录仿真环境、数据生成、策略训练和评测工作。点击下方分组可查看全部优先级。表内的对照问题是进一步检验的建议。

## 八条阅读路线

| 专题分组 | 建议并读 | 要检查的问题 |
|---|---|---|
| [Real2Sim & Scene Reconstruction](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&cluster=scene&lang=zh) | [SceneRig](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2610.28585) · [AHa-3D](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2612.15487) | AHa-3D 定位几何错位，SceneRig 在仿真中检查稳定性。两个场景看起来都像照片，物理引擎启动后哪些物体会自己移动？ |
| [Assets & Task Generation](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&cluster=assets&lang=zh) | [USDCraft v2](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2612.03411) · [RoboCodeVerse](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2612.10470) | 前者为不同部件指定物理模型，后者通过关节与部件信息生成训练标注。逐个检查资产能否开合，换一种抓法还能否操作。 |
| [Physics, Contact & Touch](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&cluster=physics&lang=zh) | [UniVTAC](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2602.10093) · [PneuTac](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2609.38418) | 从手指形变追到传感器成像。给定同样的载荷，指尖位移和触觉图像能否同时对得上？ |
| [System ID & Calibration](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&cluster=calibration&lang=zh) | [RoboRAS](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2612.12589) · [Narcissus](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2612.26114) | RoboRAS 把标定不确定性用于随机化，Narcissus 用真机反馈修正数字孪生。留出一段未参与标定的动作，再比较两者能复现哪些细节。 |
| [Simulators & World Models](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&cluster=world&lang=zh) | [World-model RL](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2612.35592) · [CoSiT](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2612.34071) | 下一帧观测从哪里来？前者从动作预测相机画面，CoSiT 先用物理引擎推进交互，再生成视频。 |
| [Synthetic Data & Recovery](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&cluster=demos&lang=zh) | [SimPT](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2610.29161) · [Code as DAgger](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2612.10332) | SimPT 从失败前的状态重试，Code as DAgger 主动制造偏差。撤掉两种干预后，学生策略自己会遇到哪些需要恢复的状态？ |
| [Training & Sim2Real](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&cluster=transfer&lang=zh) | [SimVLA](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2610.11248) · [PEAR](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2611.18562) | 列出模拟器提供的训练信号，包括动作标注、空间问答和任务奖励。上机后哪些信息不再可用？ |
| [Simulation Evaluation](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&cluster=validation&lang=zh) | [YUBI-Real2Sim](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2610.17521) · [TwinTrial](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2612.26425) | 模拟器能排对策略名次，也可能判错许多单次成败。一起核对排名和逐次判断，并用真机重复试验估计波动。 |

## 用仿真筛选策略前的三个检查

1. **固定控制器。** [RoboSimReady](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2612.00957) 从场景加载、接触稳定到机器人交互逐级验收。[ExecWorld](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2612.31059) 能同时修正场景和策略。场景修好后，先用原控制器重跑，单独看修复带来的影响。
2. **核对数据量。** [SimScale](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2611.41502) 把示范迁移到不同形状的物体，[PyRUA-DataFarm](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2611.05320) 构建专家程序并渲染同步多视角视频。统计帧数时，也要数有多少独立的物体几何和不同的动作轨迹。
3. **列出上机时还在运行的模块。** [ASAP](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2502.01143) 把从实机动作学到的补偿用于仿真训练，[TAM](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all&lang=zh#2606.06218) 在真机运行时修正力矩。分别记录标定所需实测数据、训练时间和每个控制周期新增的计算。
