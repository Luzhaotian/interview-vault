---
id: agent-skill-mcp
title: Skill、MCP 和 Function Calling 有什么区别？
category: Agent
hot: true
difficulty: medium
tags:
  - Skill
  - MCP
  - Function Calling
question: 请说明 Skill、MCP 和 Function Calling 分别解决什么问题。
answerFocus: Function Calling 是模型按约定选出要调用的函数和参数。MCP 是把工具和资源接到客户端的协议。Skill 是给 Agent 的可复用做事方法，通常包含步骤、约束和可用工具。
followUps:
  - question: 有了 MCP，还要不要写 Skill？
    answer: 要。MCP 解决怎么接到能力，Skill 解决这类任务该按什么步骤做、什么时候停。
  - question: 为什么不能把所有能力都塞进系统提示词？
    answer: 提示词会越来越长，也很难按任务启用。Skill 可以按需加载，MCP 可以按需连接。
---

三者不在同一层：

- Function Calling：模型输出“调用哪个函数、传什么参数”
- MCP：用统一协议把外部工具、资源、提示模板接进来
- Skill：描述某类任务的做法，包括步骤、注意事项和该用哪些工具

可以把它理解成：Skill 决定怎么做，MCP 提供能用的外部能力，Function Calling 是模型真正发起调用的方式。
