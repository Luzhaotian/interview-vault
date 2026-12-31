---
id: agent-token
title: token、上下文窗口和 temperature 分别影响什么？
category: Agent
hot: true
difficulty: easy
tags:
  - token
  - temperature
  - 上下文
question: 请说明 token、上下文窗口和 temperature 在调用大模型时分别意味着什么。
answerFocus: token 是模型处理文本的基本单位，会影响成本和长度。上下文窗口限制一次能放入的输入加输出。temperature 影响采样随机性，越高越发散，越低越保守。
followUps:
  - question: 为什么同样一句话，中文和英文的 token 数可能不同？
    answer: 不同模型的分词方式不一样。中文常常按字或词片段切，不能简单按字符数估算。
  - question: temperature 调低就能消除幻觉吗？
    answer: 不能。低温只是让输出更稳定，没有依据时模型仍可能一本正经地编造。
---

这三个概念经常一起出现：

- `token`：计费和长度的计量单位，不是简单等于字数
- 上下文窗口：提示词、历史、检索结果和回答加起来不能超过的上限
- `temperature`：控制生成时的随机程度

做 Agent 时，窗口不够就要裁剪历史、压缩工具结果；要稳定的结构化输出时，通常把 temperature 调低。成本和效果都要一起看，而不是只调一个参数。
