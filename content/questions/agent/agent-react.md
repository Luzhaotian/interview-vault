---
id: agent-react
title: ReAct 和 Plan-and-Execute 怎么选？
category: Agent
hot: true
difficulty: medium
tags:
  - ReAct
  - 规划
  - Agent Loop
question: 请说明 ReAct 和 Plan-and-Execute 的基本流程、优缺点，以及各自适合什么任务。
answerFocus: ReAct 边推理边调用工具，根据观察结果决定下一步，灵活但容易绕路。Plan-and-Execute 先做计划再逐步执行，步骤更稳，但计划错了就要重规划。短链路、探索性强的任务更适合 ReAct，步骤清晰的长任务更适合先规划。
followUps:
  - ReAct 为什么容易陷入死循环？
  - 计划执行到一半发现偏差该怎么办？
---

ReAct 的循环是：思考当前状态，决定调用哪个工具，观察结果，再继续思考。它适合信息不完整、需要根据中间结果改策略的任务，比如边查边改的排障。缺点是步数可能变多，也更容易重复调用或偏离目标。

Plan-and-Execute 先产出步骤，再按计划执行，必要时插入检查或重规划。它适合目标清楚、可以拆成稳定阶段的任务，比如“收集资料、对比方案、输出报告”。缺点是初始计划不准时，后面会跟着错。

选择时看任务是否能事先拆开，以及环境反馈有多重要。工程上还要加步数上限、失败重试和人工确认，避免两种模式都在错误路径上一直跑下去。
