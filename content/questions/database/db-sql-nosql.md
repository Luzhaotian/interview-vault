---
id: db-sql-nosql
title: SQL 和 NoSQL 有什么区别？
category: 数据库
hot: true
difficulty: easy
tags:
  - SQL
  - NoSQL
  - 选型
question: 请比较关系型数据库和 NoSQL 的差异，以及各自适合什么场景。
answerFocus: SQL 数据库用表和关系组织数据，擅长事务和复杂查询。NoSQL 更强调灵活结构和水平扩展。先看数据关系和一致性要求，再决定用哪一类，很多系统会两者一起用。
followUps:
  - question: 有了 MySQL，还要 Redis 吗？
    answer: 常常要。MySQL 负责持久和复杂查询，Redis 负责热点缓存和临时状态。两者职责不同。
  - question: NoSQL 是不是就不需要设计表结构？
    answer: 不是。文档库也要约定字段、索引和查询方式，只是约束通常比关系库松。
---

关系型数据库把数据放进表，用主键、外键和 SQL 查询。它适合订单、账户这类关系清楚、需要事务的业务。

NoSQL 包括文档、键值、列族、图等类型。它适合结构变化快、读写模型简单、需要更容易扩展的场景，比如会话、日志、画像。

面试时不要说谁全面更好。要讲：

- 数据之间有没有稳定关系
- 是否必须强一致事务
- 查询是按主键取，还是要多表关联
- 数据量和扩展方式

常见组合是：核心业务放 MySQL 或 PostgreSQL，缓存和排行榜放 Redis。
