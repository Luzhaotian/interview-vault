---
id: agent-workflow
title: Workflow 和 Agent 有什么区别？
category: Agent
difficulty: easy
tags:
  - Workflow
  - Agent
question: 请说明固定工作流和自主 Agent 的差异，以及什么任务不该交给 Agent 自由发挥。
answerFocus: Workflow 按预先写好的步骤执行，路径稳定可控。Agent 会根据目标和中间结果自己决定下一步。步骤固定、合规要求高、失败代价大的任务，优先用 Workflow；需要探索和多步判断时，再让 Agent 参与。
followUps:
  - question: 为什么很多系统会做成 Workflow 里嵌 Agent？
    answer: 主流程用工作流保证顺序、权限和可审计，局部不确定的步骤再交给 Agent。这样既保留灵活性，又不会让整条链路失控。
  - question: 怎么判断一个 Agent 越权发挥了？
    answer: 看它是否调用了任务外工具、改了不该改的数据、跳过确认，或擅自扩大目标。日志里出现计划外动作，就是越权信号。
---

Workflow 像流程图：先检索、再生成、再校验，每一步都是人定的。优点是可预期、好测试、好审计。

Agent 像值班同事：给目标后，它自己选工具、看结果、决定是否继续。优点是能处理事先没写死的分支，代价是不稳定、难复现。

适合 Workflow 的例子：固定审批、标准报表、格式转换。适合 Agent 的例子：根据报错查日志、跨多个系统收集信息再给建议。

工程上常见折中是外层用 Workflow 卡住关键路径，只在某一步把局部决策交给模型。
