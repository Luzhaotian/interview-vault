---
id: db-where-having
title: WHERE 和 HAVING 有什么区别？
category: 数据库
hot: true
difficulty: easy
tags:
  - SQL
  - 聚合
question: 请说明 WHERE 和 HAVING 分别在什么阶段过滤数据。
answerFocus: WHERE 在分组前过滤行，HAVING 在分组后过滤聚合结果。能在 WHERE 里完成的条件不要拖到 HAVING，否则会先处理更多无关数据。
followUps:
  - question: HAVING 里能写聚合函数吗？
    answer: 能。例如只保留订单数大于 5 的用户，这种条件必须在分组之后判断。
  - question: WHERE 里能直接写 COUNT(*) > 5 吗？
    answer: 不能按分组结果这样写。行过滤阶段还没有聚合值。
---

执行顺序可以粗记为：先取表，再用 WHERE 筛行，然后 GROUP BY，再用 HAVING 筛组，最后 SELECT 和排序。

例子：

- 先找出已支付订单：用 `WHERE status = 'paid'`
- 再找出支付订单超过 5 笔的用户：用 `HAVING COUNT(*) > 5`

两者可以同时出现。先 WHERE 缩小范围，再分组，再用 HAVING 卡聚合条件。
