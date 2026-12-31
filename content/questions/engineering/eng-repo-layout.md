---
id: eng-repo-layout
title: 全栈项目仓库应该怎么拆？
category: 全站工程化
hot: true
difficulty: medium
tags:
  - 仓库
  - 目录
  - monorepo
question: 前端、后端和 Agent 放一个仓库还是多个仓库？目录应该怎么组织？
answerFocus: 小团队、要一起改契约时，优先 monorepo。目录按应用和共享包拆开，接口类型、工具定义和文档放共享层。仓库形式服务于协作，不服务于形式上的整齐。
followUps:
  - question: 什么时候更适合拆成多仓库？
    answer: 团队边界清晰、发布节奏完全不同，或权限必须隔离时，再拆多仓库。拆之前先保证契约和版本能独立演进。
  - question: 共享代码最容易乱在哪？
    answer: 最容易把业务逻辑塞进 shared。共享层只放稳定契约、工具函数和生成类型，不要把页面和领域规则都堆进去。
---

起步阶段更常见的是 monorepo：

```text
apps/web
apps/api
apps/agent
packages/contracts
packages/config
docs/
```

这样改一个接口时，可以同时改前端调用、后端实现和 Agent 工具定义。`packages/contracts` 放请求响应类型、错误码和工具 schema。

如果后端是 Go、前端是 TypeScript，也可以按语言分目录，但契约仍要有单一来源，最好能生成类型，而不是两边手写。

无论一种还是多种仓库，都要能回答：本地怎么一起启动，契约改了谁先发，出了问题去哪看日志。
