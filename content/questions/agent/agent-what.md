---
id: agent-what
title: 什么是 AI Agent？它和直接调大模型有什么区别？
category: Agent
hot: true
difficulty: easy
tags:
  - Agent
  - LLM
question: 请解释 AI Agent 的基本组成，以及它和单轮调用大模型 API 的差异。
answerFocus: 直接调模型通常是一次问答。Agent 会围绕目标循环做规划、调用工具、观察结果，直到完成任务或达到停止条件。
followUps:
  - Agent 为什么需要记忆？
  - 什么任务不适合做成 Agent？
---

单轮调用大模型，输入提示词，拿到一段文本就结束。Agent 则是一个控制系统：

- 目标：要完成什么
- 大脑：模型负责理解和决策
- 工具：搜索、读文件、调接口、跑代码
- 记忆：保存上下文、中间结果和用户偏好
- 循环：观察结果，再决定下一步

适合 Agent 的任务通常步骤不固定，需要根据中间结果改计划。如果流程完全确定，普通工作流往往更稳、更便宜。
