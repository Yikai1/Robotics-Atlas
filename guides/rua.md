# Robot-use agents

[中文](rua-zh.md) · [Open the RUA map](https://yikai1.github.io/Robotics-Atlas/?view=rua&lang=en)

Imagine a robot that can grasp a key but repeatedly misses the lock. **What can the system change after a failed insertion?** Four papers offer different answers. The key is a hypothetical example. Each paper uses its own experimental tasks.

| Start here | Where the intervention happens | What to look for |
|---|---|---|
| [OpenRUA](../papers/agent/2610.02459.md) | A coding agent reads ROS 2 documentation, accesses sensors and writes motion clients. | Which measurements and corrections did the agent program itself? |
| [PEAR](../papers/agent/2611.18562.md) | A reasoning model trained with simulation rewards predicts the next end-effector pose from images and an instruction. | Can the policy correct the pose when the lock moves, or when only the instruction changes? |
| [SkillWeaver](../papers/agent/2609.36171.md) | A vision-language agent searches combinations and parameters of learned, closed-loop skills. Verified runs supply training demonstrations. | Can a different grasp parameter solve the insertion? Can a visual student reproduce it? |
| [CoGrow](../papers/agent/2612.18192.md) | The system trains the controller at a bottleneck. If learning stalls, it changes how the planner divides the task into skills. | Did better contact control help, or did the previous skill leave the key in a more useful pose? |

OpenRUA and PEAR put different capabilities in the model and its tools. SkillWeaver and CoGrow raise a second question about who develops the skills. The map includes both runtime robot-use agents (RUA) and related robot-development agents (RDA), plus work on their training and evaluation. A paper can address both roles.

## Nine routes through the collection

Each cluster link opens all priority levels. The papers in each row are suggested comparisons. Check the source record for actual citations.

| Research cluster | Read together | Test the difference |
|---|---|---|
| [RUA & Post-training](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=control&lang=en) | [PEAR-Go](../papers/agent/2612.29072.md) · [PyRUA-Coder](../papers/systems/2612.17172.md) | One method uses short practice tasks and a reasoning allowance. The other packs several movements into code. Count model calls and physical actions separately. |
| [Harnesses & Generalization](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=harness&lang=en) | [PARIS](../papers/agent/2612.34830.md) · [Uni-MemRSI](../papers/agent/2612.41662.md) | Can a student work without its teacher? Can a saved procedure work after the object moves? Test on fresh starts. |
| [Skills & Experience Reuse](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=skills&lang=en) | [ASPIRE](../papers/agent/2607.00272.md) · [Cléo](../papers/agent/2612.07934.md) | Freeze the debugged skill library or the trained student. Record what still requires an agent at deployment. |
| [Long-horizon Evaluation](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=long&lang=en) | [RoboDojo](../papers/evaluation/2607.04434.md) · [WEDex](../papers/manipulation/2612.40532.md) | Separate progress from repeated full success. Record how often the robot reaches contact and how often contact works. |
| [Reconstruction & Transfer](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=sim&lang=en) | [RoboRAS](../papers/simulation/2612.12589.md) · [SimuGuard](../papers/evaluation/2610.41857.md) | Use calibration measurements to choose plausible errors. Replay a suspicious contact, then rerun the policy after the repair. |
| [Inference & Monitoring](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=runtime&lang=en) | [ReSteer](../papers/evaluation/2603.17300.md) · [JevStream-RUA](../papers/agent/mosi-spoken-corrections.md) | Change the instruction mid-motion. Measure when the arm actually turns toward the new goal and whether it finishes. |
| [Demonstration Quality](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=data&lang=en) | [FOCUS](../papers/policy/2612.29411.md) · [CuraEval](../papers/evaluation/2610.38221.md) | Can the student see why the teacher moved? Hold the camera inputs, training budget and checkpoint selection rule fixed. |
| [Navigation & Spatial Reasoning](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=nav&lang=en) | [LM-Nav](../papers/navigation/2207.04429.md) · [Nav-RUA](../papers/navigation/2612.20497.md) | Separate recognizing landmarks from reusing a previously built map. Test new routes and new buildings independently. |
| [Benchmark Audits](https://yikai1.github.io/Robotics-Atlas/?view=rua&priority=all&cluster=audit&lang=en) | [Native-RUA clocks](../papers/evaluation/native-rua-robodojo-clock.md) · [PyRUA-Coder scoring](../papers/evaluation/pyrua-robolab-audit.md) | Does physics advance while the model thinks? Can a run earn full progress without finishing the lift? Check both before comparing scores. |

## How to read an improvement claim

1. **Match the starting conditions.** Write down camera views, calibration, action interface, initial tools, retry limits and any state available only in simulation. Keep training layouts separate from test layouts.
2. **Account for practice.** Compare [RAX](../papers/agent/2610.22496.md) and [ENPIRE](../papers/agent/2606.19980.md). Report elapsed time alongside total robot hours, parallel workers, resets and human interventions.
3. **Test what survives.** Freeze the program, policy or memory. Compare the same starting states with and without it, and count both recoveries and lost successes. [RUA-Forget](../papers/agent/2612.41181.md) gives a concrete reason to split the results by state. Clearing old dialogue can help after a slip and hurt while a grasp still holds.
