---
id: agent-embedding
title: Embedding 是什么？
category: Agent
hot: true
difficulty: easy
tags:
  - Embedding
  - 向量
question: 请说明 Embedding 在检索和 RAG 里起什么作用。
answerFocus: Embedding 把文本变成向量，语义相近的内容在向量空间里更接近。RAG 用它做召回，但它不等于理解全部业务规则，也不能单独保证答案正确。
followUps:
  - question: 为什么查询和文档要用同一个 Embedding 模型？
    answer: 不同模型的向量空间不一致。混用后，相似度分数就失去意义。
  - question: 向量相似就一定能回答问题吗？
    answer: 不一定。相似段落可能只是主题接近，真正答案还要看重排、切分质量和生成是否忠实于材料。
---

Embedding 模型会把一段文本编码成一组数字。检索时，先把用户问题也变成向量，再找库里最接近的文档片段。

它适合：

- 语义相近但措辞不同的搜索
- RAG 召回候选段落
- 聚类、去重、相似问题匹配

它不适合单独承担精确条件过滤，比如“订单号等于多少”。这类需求要配合关键词、元数据过滤或数据库查询。
