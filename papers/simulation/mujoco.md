---
id: "mujoco"
name: "MuJoCo"
title: "MuJoCo: A physics engine for model-based control"
date: "2012-10"
area: "simulation"
topics: ["物理仿真", "刚体接触", "仿真平台"]
source: "https://doi.org/10.1109/IROS.2012.6386109"
report: "https://roboti.us/lab/papers/TodorovIROS12.pdf"
origin: "public-source"
track: "physics"
grade: "B"
idea: {"en": "MuJoCo computes multijoint dynamics in generalized coordinates and solves for contact impulses at the velocity level so trajectory optimizers can evaluate motion with frictional contact.", "zh": "MuJoCo 在广义坐标下递推多关节动力学，在速度层求解接触冲量，让轨迹优化器可以评估含摩擦接触的运动。"}
simulation: "physics"
simContribution: {"en": "The convex contact model also supports inverse dynamics along a prescribed trajectory.", "zh": "凸接触模型支持逆动力学，可沿给定轨迹反求所需广义力。"}
validation: ["sim"]
cites: []
comparisons: [{"id": "1910.00935", "en": "MuJoCo models contact and inverse dynamics. DiffTaichi differentiates simulation programs. For a bouncing ball, check rebound trajectories and then compare the final-height gradient with finite differences.", "zh": "MuJoCo 讨论接触力和逆动力学，DiffTaichi 讨论如何对仿真程序求导。以小球碰撞为例，先比反弹轨迹，再用有限差分检查末高度对初高度的梯度。"}]
---

# MuJoCo: A physics engine for model-based control

[IROS 2012 论文](https://doi.org/10.1109/IROS.2012.6386109) · [作者存档](https://roboti.us/lab/papers/TodorovIROS12.pdf) · [当前开源实现](https://github.com/google-deepmind/mujoco)

## 补充笔记

原论文第 II-D 节用摩擦锥约束限制冲量，把防穿透条件写进代价函数。这样，轨迹优化中间产生的轻微穿透也有对应的逆动力学解。

第 IV-B 节表 2、3 比较了同一个 18 自由度人形模型在不同接触数和线程数下的动力学计算耗时。测试针对 2012 年的求解器和硬件，未衡量接触力与实物的吻合度。
