---
id: agent-workflow
title: Workflow 和 Agent 有什么区别？
category: Agent
difficulty: medium
tags:
  - Workflow
  - Agent
question: 请说明固定工作流和自主 Agent 的差异，以及什么任务不该交给 Agent 自由发挥。
answerFocus: Workflow 按预先写好的步骤执行，路径稳定可控。Agent 会根据目标和中间结果自己决定下一步。步骤固定、合规要求高、失败代价大的任务，优先用 Workflow；需要探索和多步判断时，再让 Agent 参与。很多系统会做成 Workflow 里嵌 Agent：主流程保证顺序、权限和可审计，局部不确定步骤再交给模型。面试时要能讲清如何判断 Agent 越权发挥，以及为什么不是所有自动化都该做成自主循环。
followUps:
  - question: 为什么很多系统会做成 Workflow 里嵌 Agent？
    answer: 主流程用工作流保证顺序、权限和可审计，局部不确定的步骤再交给 Agent。这样既保留灵活性，又不会让整条链路失控。比如先固定鉴权和检索，再让模型根据证据作答。
  - question: 怎么判断一个 Agent 越权发挥了？
    answer: 看它是否调用了任务外工具、改了不该改的数据、跳过确认，或擅自扩大目标。日志里出现计划外动作，就是越权信号。评估时不能只看最终答案对不对。
  - question: 什么时候该把 Agent 收成 Workflow？
    answer: 当路径已经稳定、失败模式清楚、合规要求步骤可审计时，就该把成功路径固化成工作流。继续让模型每次重新发明步骤，只会增加不稳定和成本。
---

Workflow 像流程图：先检索、再生成、再校验，每一步都是人定的。优点是可预期、好测试、好审计。

Agent 像值班同事：给目标后，它自己选工具、看结果、决定是否继续。优点是能处理事先没写死的分支，代价是不稳定、难复现。

怎么选：

- 审批、同步、固定报表：Workflow
- 开放排障、多资料综合、路径事先不清：Agent
- 生产系统：常常是 Workflow 骨架 + 局部 Agent

面试收束：能写成稳定流程的，就不要先上自主 Agent。需要探索时再放开，并用工作流把权限和关键步骤管住。
