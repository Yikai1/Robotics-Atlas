# Locomotion & WBC

[运动与全身控制](https://yikai1.github.io/Robotics-Atlas/?task=locomotion&lang=zh&priority=all)是可跨方向筛选的任务。可以叠加[强化学习方法](https://yikai1.github.io/Robotics-Atlas/?task=locomotion&method=rl&lang=zh&priority=all)，或只看[仿真专题中的运动控制工作](https://yikai1.github.io/Robotics-Atlas/?view=simulation&task=locomotion&priority=all&lang=zh)。先从 RMA 的在线适应切入，再按感知、控制与迁移三个问题扩展。

| 主线 | 建议对读 | 检查重点 |
|---|---|---|
| 仿真迁移 | [Minitaur](../papers/simulation/1804.10332.md)、[ASAP](../papers/simulation/2502.01143.md) | 动力学偏差通过辨识、随机化还是残差补偿处理，实机数据用在何处 |
| 盲走与适应 | [RMA](../papers/control/2107.04034.md)、[DreamWaQ](../papers/control/2301.10602.md)、[HIM](../papers/control/2312.11460.md) | 特权变量、历史长度、速度估计、隐变量的监督 |
| 地形感知 | [ANYmal](../papers/control/2201.08117.md)、[PRELUDE](../papers/policy/2209.09233.md) | 外感知丢失时如何降级，局部导航与步态如何分工 |
| 视觉跑酷 | [Robot Parkour](../papers/control/2309.05665.md)、[Extreme Parkour](../papers/control/2309.14341.md)、[Humanoid Parkour](../papers/control/2406.10759.md) | 感知延迟、障碍课程、接触容错、跨形态能力 |
| 步态学习 | [Cassie](../papers/policy/2011.01387.md)、[Walk These Ways](../papers/control/2212.03238.md) | 相位、周期奖励、动作风格、速度命令与在线调节 |
| 运动模仿 | [AMP](../papers/policy/2104.02180.md)、[Quadruped AMP](../papers/policy/2203.15103.md)、[BeyondMimic](../papers/control/2508.08241.md) | 参考动作如何进策略，风格约束与逐帧跟踪的差异 |
| 并行训练 | [Legged Gym](../papers/systems/2109.11978.md)、[Humanoid-Gym](../papers/systems/2404.05695.md) | 采样吞吐、并行数、策略频率、训练步数与实机条件 |
| 模型融合 | [Predictive RL](../papers/control/2307.07752.md)、[Residual MPC](../papers/control/2510.12717.md) | 哪一层给出可行轨迹，学习部分如何修正模型误差 |
| 人形全身控制 | [H2O](../papers/data/2403.04436.md)、[OmniH2O](../papers/control/2406.08858.md)、[HOVER](../papers/control/2410.21229.md) | 遥操作输入、稀疏目标、全身运动跟踪与接触稳定性 |
| 跌倒恢复 | [Humanoid Get-Up](../papers/control/2502.12152.md)、[UniReLo](../papers/control/2606.08922.md)、[ReLoco](../papers/control/2611.23916.md) | 起身与行走如何衔接，是否覆盖非标准倒地姿态 |
| 移动操作 | [VBC](../papers/control/2403.16967.md)、[UMI on Legs](../papers/control/2407.10353.md) | 底盘、躯干和末端控制如何分配，扰动如何传播 |

## 可直接核查的文献链

[ASAP 的参考文献](https://arxiv.org/html/2502.01143v3#bib.bib40) 可回溯至 RMA。[人形跑酷的相关工作](https://arxiv.org/html/2406.10759v2#bib.bib3) 连接两项四足跑酷研究。以上表格是阅读建议，实际的引用关系单独记录在文献的 `cites` 字段中。
