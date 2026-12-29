# Robot-Use Agents 阅读路线

先标注每项工作的三件事。第一，模型在部署时能直接调用什么。第二，失败之后什么东西发生了变化。第三，什么能力会被带到下一次任务中。这能把看上去接近的工作分到可比较的实验组。

| 阅读问题 | 对照工作 | 应记录的变量 |
|---|---|---|
| 环境里预先写了多少能力？ | [OpenRUA](../papers/agent/2610.02459.md)、[RoboHarness](../papers/agent/2610.14018.md)、[HexaShell](../papers/agent/2610.23479.md) | 观测与动作 API、可编辑脚本、初始文档、模型是否微调 |
| 运行时程序能否成为可复用策略？ | [Agent as Policy](../papers/agent/2609.12541.md)、[ASPIRE](../papers/agent/2607.00272.md) | 临时程序、技能提炼、检索、跨任务保留规则 |
| 仿真奖励改变了什么？ | [CaP-X](../papers/evaluation/2603.22435.md)、[PEAR](../papers/agent/2611.18562.md)、[RUA-R1](../papers/agent/2612.41437.md) | 代码或动作空间、特权信息、训练分布、留出测试 |
| 在线探索的收益从哪里来？ | [RAX](../papers/agent/2610.22496.md)、[ENPIRE](../papers/agent/2606.19980.md) | 并行环境数、交互量、墙钟时间、复位和人工介入 |
| 什么时候应该保留旧经验？ | [RUA-Forget](../papers/agent/2612.41181.md)、[Uni-MemRSI](../papers/agent/2612.41662.md) | 同一任务内的历史、跨任务知识、负迁移与失败恢复 |
| 低层技能是否值得单独训练？ | [CoGrow](../papers/agent/2612.18192.md)、[WEDex](../papers/manipulation/2612.40532.md)、[Cléo](../papers/agent/2612.07934.md) | 高层调用频率、底层动作粒度、失败状态采集、部署时是否仍调用教师 |
| 进步如何验证？ | [RoboDojo](../papers/evaluation/2607.04434.md)、[RUA-Arena](../papers/evaluation/2612.37516.md) | 练习与评测隔离、配对初始状态、未见任务、新增失败 |

## 从 PEAR 开始

在 RUA 视图搜索 PEAR，先选「一跳」看文献链，再切到「相似」检查模型后训练和原生动作的交集。把 [PEAR-Go](../papers/agent/2612.29072.md) 与长回合方法并读，逐项记录训练起点如何生成、部分任务如何验收、完整任务如何重新测试。

RDA 在这里作为相邻路线参与比较。只负责开发技能、仿真环境或数据的智能体不会仅因使用智能体框架就自动进入 RUA 专题。上表是阅读顺序和研究问题，不代表直接引用。
