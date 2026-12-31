---
id: agent-structured-output
title: 如何让模型稳定输出 JSON？
category: Agent
hot: true
difficulty: medium
tags:
  - 结构化输出
  - JSON
question: Agent 或业务系统要消费模型结果时，怎样提高 JSON 输出的稳定性？
answerFocus: 先给明确 schema 和示例，再尽量使用模型的结构化输出能力。拿到结果后还要做解析和校验，失败时重试或降级，不能直接假设一定合法。
followUps:
  - question: 为什么只在提示词里写“请输出 JSON”不够？
    answer: 模型仍可能夹带解释文字、漏字段或输出非法 JSON。没有校验，下游就会直接出错。
  - question: 解析失败后怎么处理？
    answer: 先做有限次重试，并把错误反馈给模型修正。仍失败就走降级，不要把脏数据传给业务。
---

要让程序稳定消费模型结果，通常分三层：

1. 提示词里给出字段、类型和示例
2. 能用 JSON Schema 或结构化输出接口时尽量用
3. 业务侧做解析、必填校验和枚举校验

例如工具参数、分类结果、表单抽取都不该只靠肉眼看。模型负责生成，程序负责验收。验收失败就重试或拒绝，而不是把半截 JSON 继续往下传。
