---
id: agent-prompt-basic
title: Prompt 是什么？怎样才算写清楚？
category: Agent
hot: true
difficulty: easy
tags:
  - Prompt
  - 基础
question: 请说明 Prompt 的作用，以及一个基础提示词至少应包含什么。
answerFocus: Prompt 是给模型的任务说明。基础提示词至少要写清目标、可用信息、输出要求和不能做的事。只写一句“帮我看看”通常得不到稳定结果。
followUps:
  - question: 提示词越长越好吗？
    answer: 不是。要具体，但无关背景会占窗口，也会干扰重点。
  - question: 为什么要把输出格式写进提示词？
    answer: 因为后续程序或页面要消费结果。格式不稳定，后面就很难自动处理。
---

一个基础 Prompt 通常包括：

- 你要模型完成什么
- 可以依据哪些材料
- 输出用什么结构
- 不知道时怎么说
- 哪些事不要做

例如：“根据给定条款，列出风险点；每条必须引用原文；材料不足就说依据不足。”

面试基础题里，先讲清提示词是任务说明书，不是神秘咒语。
