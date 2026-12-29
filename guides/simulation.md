# Simulation · When can a simulator be trusted?

[Open the map](https://yikai1.github.io/Robotics-Atlas/?view=simulation&priority=all#2610.28585) · [Compare 19 pairs](https://yikai1.github.io/Robotics-Atlas/?view=simulation&section=compare&priority=all) · [Include component studies](https://yikai1.github.io/Robotics-Atlas/?view=simulation&studies=1&section=list&priority=all) · [中文](simulation-zh.md)

**Set the policy score aside. What did the work build, correct or test about the simulation itself?** A specific answer identifies a candidate. The role of that contribution determines where to read it.

| Where to look | Evidence | Examples |
|---|---|---|
| Main collection | A primary result is an executable environment, a physical or sensor model, a runtime capability, calibration or a test of simulation validity. | [SceneRig](https://arxiv.org/abs/2610.28585) edits scenes after settling tests. [DreamTamer](https://arxiv.org/html/2612.39173v2#S4.SS3) checks whether repeating identical actions changes predicted outcomes. |
| Optional component studies | An application paper separately evaluates a simulation contribution. Each entry links to the relevant evidence. | [SimVLA](https://arxiv.org/html/2610.11248v1#A3.T3) tests identification on held-out motions. [RUABench](https://arxiv.org/html/2612.25287v2#S5.T4) checks concurrency under runtime timing constraints. |
| Full catalog | The simulator provides data, rewards, a search space or a testbed for a controller or agent. | [PEAR](https://arxiv.org/abs/2611.18562) trains a reasoning model, [RMA](https://arxiv.org/abs/2107.04034) adapts the controller online and [Code as DAgger](https://arxiv.org/abs/2612.10332) collects recovery trajectories. |

The default view contains **126 works** at all reading priorities. The optional switch adds **12 component studies**. S + A restricts reading priority independently. To see applications too, use the full catalog's [simulation trials filter](https://yikai1.github.io/Robotics-Atlas/?validation=sim&priority=all&section=list). The filter covers documented trials. Unmarked settings are unknown.

## A drawer that opens in simulation and jams on hardware

Find the first point of divergence before changing the policy. The checks below are suggested experiments. The papers use different setups.

| Where to look | Read together | What to hold fixed and measure |
|---|---|---|
| [Real2Sim](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=scene) | [SceneRig](../papers/simulation/2610.28585.md) and [SimNet++](../papers/simulation/2612.13621.md) | Match dimensions and camera pose. Enable gravity and measure any drawer movement before the arm moves. |
| [Assets](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=assets) | [USDCraft v2](../papers/simulation/2612.03411.md) and [RoboCodeVerse](../papers/simulation/2612.10470.md) | Sweep the joint with the controller off. Check the axis, limits, handle collider and cabinet clearance. |
| [System ID](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=calibration) | [PokeBot](../papers/simulation/2612.25144.md) and [WareVerse](../papers/simulation/2612.41737.md) | Fit free and loaded motions separately. Test a new speed for compensating errors in friction and delay. |
| [Physics](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=physics) | [MuJoCo](../papers/simulation/mujoco.md) and [DiffTaichi](../papers/simulation/1910.00935.md) | Replay identical commands. Vary step size and tolerance independently. Compare slip, penetration and, when used, gradients near impact. |
| [Sensors](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=sensors) | [TACTO](../papers/simulation/2012.08456.md) and [Taxim](../papers/simulation/2109.04027.md) | Fix the indenter and load. Separate contact footprint, illumination and marker displacement to localize sensing errors. |
| [Learned simulators](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=world) | [ProWorld](../papers/simulation/2610.15294.md) and [DreamTamer](../papers/perception/2612.39173.md) | Pull, push or stop from one state. Inspect hand–handle coupling. Repeat the same action with multiple sampling seeds. |
| [Platforms](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=platform) | [Isaac Gym](../papers/simulation/2108.10470.md) and [Isaac Lab](../papers/simulation/2511.04831.md) | Fix the physics step, control decimation and batch size. Profile physics alone, add cameras and then run the full control loop. Inspect timestamps. |
| [Verification](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=verification) | [SimuGuard](../papers/evaluation/2610.41857.md) and [SimAudit](../papers/evaluation/2611.25179.md) | Disable fingertip collisions as a negative control. Unexpected motion points to constraints or physics. Success without motion points to scoring. |
| [Sim–real validation](https://yikai1.github.io/Robotics-Atlas/?view=simulation&cluster=validation) | [SIMPLER](../papers/evaluation/2405.05941.md) and [TwinTrial](../papers/evaluation/2612.26425.md) | Match initial states and clocks. Compare trajectory errors, per-trial outcomes and rankings separately. Repeat physical runs to estimate variability. |

## Four boundaries that affect what appears

**Assets, twins and data.** A twin should reproduce a particular setup. A generator should yield operable instances of a class. [SimScale](https://arxiv.org/abs/2611.41502) tests category coverage and geometric validity. [InSpatio-R2S2R](https://arxiv.org/abs/2612.21930) builds calibrated workcells. These are the two retained entries from the former data group. Trajectory scheduling and offline augmentation stay in Data. Visual reconstruction work such as [AHa-3D](../papers/simulation/2612.15487.md) can help align geometry, but visual agreement alone leaves contact untested.

**Identification and adaptation.** Follow the measured signal. [ASAP](../papers/simulation/2502.01143.md) inserts a learned correction into simulation. [ShadowMimic](../papers/simulation/2612.29589.md) supports offline actuator calibration. [TAM](../papers/simulation/2606.06218.md) corrects torque commands online and remains in the broader Simulation & Dynamics area. Randomization qualifies when the study estimates or tests the simulation distribution itself.

**Verification and validation.** [RoboDojo](../papers/evaluation/2607.04434.md) measures policy capability. An [audit of its scoring logic](../papers/evaluation/epoch-robodojo-audit.md) tests the measuring instrument. A correct checker alone cannot predict hardware outcomes. [SIMPLER Figure 2](https://arxiv.org/html/2405.05941v1#S3.F2) contrasts linear correlation with ranking violations. Even a correct ranking can hide score bias, and equal success rates can conceal failures on different trials.

**Evidence inside a policy paper.** [SimVLA Table 3](https://arxiv.org/html/2610.11248v1#A3.T3) reports mean end-effector errors of 83.4, 14.7, 13.4 and 13.3 mm for defaults, joint-only, end-effector-only and combined fitting across ten held-out trajectories. The main change comes from calibration. The final two means differ by just 0.1 mm, leaving the general advantage of combined fitting uncertain. The table does not validate object contacts. [Saros Table 1](https://arxiv.org/html/2612.34257v1#S6.T1) tests video and state predictions. [World-model RL §6.1](https://arxiv.org/pdf/2612.35592#page=9) compares simulated and physical performance across five checkpoints. The switch exposes these studies.

## Seven reviews and comparative studies

The collection applies an editorial selection to broader research literatures. These are the distinctions behind it.

| Source and section | Distinction | Editorial consequence |
|---|---|---|
| [3D Generation for Embodied AI and Robotic Simulation](https://arxiv.org/html/2604.26509v5) §§I, III–V | Operable objects, scene generation, instance reconstruction and data augmentation produce different outputs. | Separate specific twins from reusable assets. Require more than novel views or additional demonstrations. |
| [A Survey of Robotic Navigation and Manipulation with Physics Simulators](https://arxiv.org/html/2505.01458v1) §§2–3, Table 2 | Engines, rendering, supported dynamics, import and GPU execution are distinct from datasets and algorithms. | Give physics, sensors and platforms separate groups. |
| [Contact Models in Robotics](https://arxiv.org/pdf/2304.06372#page=11) §§III–IV | Physical approximations, numerical residuals, step size, stopping criteria and computational cost precede the application study. | Compare solvers under matched contact conditions. A policy return alone leaves the model untested. |
| [Robot Learning From Randomized Simulations](https://www.frontiersin.org/journals/robotics-and-ai/articles/10.3389/frobt.2022.799893/full) §§3.4, 5.2.1–5.2.3 | Estimated parameters can condition policies, update simulation distributions or form inference posteriors. | Check where the estimate is applied. Retain simulator fitting and distribution identification. |
| [The Reality Gap in Robotics](https://arxiv.org/html/2510.20808v1) §§4.1–4.2, 5.1–5.2 | Model improvement, robustness, gap assessment and downstream transfer address different questions. | Separate calibration from predictive validity. A deployment success alone leaves reliability open. |
| [World Model for Robot Learning](https://arxiv.org/html/2605.00080v1#S4) §4, Figure 5 | A world model may support internal prediction, simulated interaction or evaluation. Policy optimization and simulator refinement can occur separately. | Identify which model changes and how it responds to action interventions. |
| [World Models for Robotic Manipulation](https://arxiv.org/pdf/2606.00113#page=19) §§V-D, VIII, Table III | Predictive fidelity, downstream performance and simulator reliability are separate axes. | Check rollout drift and exploitation independently of visual quality and policy score. |

[Real2SimLab §2](https://arxiv.org/html/2611.34849v1#S2) also informs the distinction between running executable reconstructions and scoring their outputs. It is a platform paper, separate from the seven reviews and comparisons.

## Review of 29 December 2026

The [previous collection](https://github.com/Yikai1/Robotics-Atlas/tree/1ca54a0) had 252 entries. Screening used the catalog descriptions and the object under study, with targeted primary-source checks of borderline cases. This review does not claim full-text coverage or experimental replication of every entry.

| Former group | Original | Main | Optional | Full catalog only |
|---|---:|---:|---:|---:|
| Reconstruction | 27 | 13 | 3 | 11 |
| Assets and tasks | 25 | 19 | 0 | 6 |
| Physics, contact and touch | 22 | 18 | 0 | 4 |
| System ID | 25 | 17 | 2 | 6 |
| Platforms and world models | 29 | 16 | 3 | 10 |
| Data and recovery | 41 | 2 | 0 | 39 |
| Training and transfer | 33 | 0 | 1 | 32 |
| Evaluation | 50 | 30 | 3 | 17 |
| **Total** | **252** | **115** | **12** | **125** |

Three existing entries joined the collection, DreamTamer and the public [basketball](../papers/evaluation/dunk-test-audit.md) and [RoboDojo](../papers/evaluation/epoch-robodojo-audit.md) scoring audits. Eight new records cover MuJoCo, DiffTaichi, TACTO, Taxim, [SAPIEN](../papers/simulation/2003.08515.md), Isaac Gym, Isaac Lab and SIMPLER. The catalog includes papers, software and independent audits. Check the linked primary material for the evidence type.
