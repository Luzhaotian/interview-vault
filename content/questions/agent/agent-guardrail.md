---
id: agent-guardrail
title: Guardrail 在 Agent 里做什么？
category: Agent
hot: true
difficulty: medium
tags:
  - Guardrail
  - 安全
question: 请说明 Guardrail 的作用，以及它和提示词约束有什么不同。
answerFocus: Guardrail 是对输入、输出和工具调用的额外检查，不只依赖模型自觉遵守提示词。它可以拦截违规内容、校验格式、阻止高风险动作。
followUps:
  - question: 为什么不能只靠系统提示词？
    answer: 提示词是软约束，模型可能忽略，也可能被注入内容带偏。关键规则需要程序再检查一遍。
  - question: 输出检查通常看什么？
    answer: 看是否泄露敏感信息、是否越权承诺、格式是否合法，以及是否缺少必要引用或确认。
---

Guardrail 可以放在几个位置：

- 输入前：识别越狱、注入、敏感请求
- 工具调用前：检查权限和参数
- 输出后：检查格式、隐私、是否胡编关键事实

它和提示词的差别是：提示词在劝模型，Guardrail 在拦结果。比如模型准备执行删除，即使它自己觉得合理，系统也可以要求人工确认。

面试时强调：高风险场景要把关键规则做成可执行检查，而不是只写在 prompt 里。
