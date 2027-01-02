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
answerFocus: Function Calling 是模型按约定选出要调用的函数和参数。MCP 是把工具和资源接到客户端的协议。Skill 是给 Agent 的可复用做事方法，通常包含步骤、约束和可用工具。三者不在同一层：一个管模型怎么提出调用，一个管能力怎么接入，一个管这类任务按什么步骤做。有了 MCP 仍要写 Skill，因为协议不告诉 Agent 何时停、先做什么。面试时要能讲清为什么不能把所有能力都塞进系统提示词。
followUps:
  - question: 有了 MCP，还要不要写 Skill？
    answer: 要。MCP 解决怎么接到能力，Skill 解决这类任务该按什么步骤做、什么时候停。只有工具列表，没有做事方法，Agent 仍可能乱序调用或提前结束。
  - question: 为什么不能把所有能力都塞进系统提示词？
    answer: 提示词会越来越长，也很难按任务启用。Skill 可以按需加载，MCP 可以按需连接。全塞进系统提示词，既占窗口，也让无关规则干扰当前任务。
  - question: Function Calling 失败时，这三层分别查什么？
    answer: 先看 schema 和模型是否选对函数，这是 Function Calling。再看工具服务是否连通、权限是否足够，这是 MCP 或本地工具接入。最后看 Skill 是否规定了失败后的下一步。分层查，才不会一失败就改提示词。
---

三者不在同一层：

- **Function Calling**：模型输出“调用哪个函数、传什么参数”
- **MCP**：客户端如何发现和调用外部工具、资源、提示
- **Skill**：某类任务的可复用流程，比如“先检索、再引用、依据不足就停”

可以这样记：Function Calling 是说话格式，MCP 是插头标准，Skill 是操作手册。

落地时常见组合：

1. 任务匹配到某个 Skill
2. Skill 声明需要哪些工具
3. 工具可以来自本地函数或 MCP
4. 模型通过 Function Calling 发起调用
5. 运行时执行并回填结果

面试收束：先分清层次，再谈怎么组合。协议、调用格式和做事方法解决的是不同问题，不能互相替代。
