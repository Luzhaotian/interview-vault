---
id: agent-tool-calling
title: Tool Calling 的基本流程是什么？
category: Agent
hot: true
difficulty: medium
tags:
  - Tool Calling
  - MCP
question: 请说明大模型工具调用的完整流程，以及如何设计一个好用的工具。
answerFocus: 先把工具的名称、描述和参数 schema 给模型。模型决定是否调用并给出参数，运行时执行工具，再把结果回填给模型继续生成。
followUps:
  - question: 工具描述写不好会怎样？
    answer: 模型会选错工具、传错参数，或在不该调用时乱调用。描述要写清用途、参数、副作用和什么时候不该用。
  - question: MCP 和普通 function calling 是什么关系？
    answer: Function calling 是模型按约定输出工具名和参数；MCP 是把工具、资源和提示用统一协议接到各种客户端。MCP 服务最终通常仍落到可调用的函数上。
---

典型流程：

1. 应用把可用工具列表发给模型
2. 模型返回工具名和参数，而不是最终答案
3. 应用校验参数并真正执行工具
4. 把工具结果作为新消息交回模型
5. 模型基于结果继续回答，或再次调用工具

工具要少而清楚：名称稳定，描述写清输入输出和失败情况，参数尽量简单。MCP 可以看成把工具、资源和提示词按统一协议暴露出来，方便不同 Agent 客户端接入。
