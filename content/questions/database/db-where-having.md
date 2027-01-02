---
id: db-where-having
title: WHERE 和 HAVING 有什么区别？
category: 数据库
hot: true
difficulty: easy
tags:
  - SQL
  - 聚合
question: 请说明 WHERE 和 HAVING 分别在什么阶段过滤数据，并结合 SQL 逻辑执行顺序解释为什么聚合条件不能写在 WHERE 里。
answerFocus: WHERE 在分组前过滤行，HAVING 在分组后过滤聚合结果。能在 WHERE 里完成的条件不要拖到 HAVING，否则会先处理更多无关数据。SQL 的逻辑顺序大致是 FROM、WHERE、GROUP BY、HAVING、SELECT、ORDER BY、LIMIT，所以 SELECT 里的别名通常不能在 WHERE 中使用，但可以在 HAVING 或 ORDER BY 中使用，具体还要看数据库方言。HAVING 里可以写聚合函数，例如只保留订单数大于 5 的用户。WHERE 里不能按分组后的 COUNT 过滤，因为行过滤阶段还没有聚合值。
followUps:
  - question: HAVING 里能写聚合函数吗？
    answer: 能。例如只保留订单数大于 5 的用户，这种条件必须在分组之后判断。
      如果条件只是普通列过滤，仍然应该放在 WHERE，让分组前就少处理一些行。
  - question: WHERE 里能直接写 COUNT(*) > 5 吗？
    answer: 不能按分组结果这样写。行过滤阶段还没有聚合值。
      正确写法是先 GROUP BY，再用 HAVING COUNT(*) > 5。
  - question: WHERE 和 HAVING 可以同时出现吗？
    answer: 可以。先 WHERE 缩小范围，再 GROUP BY，再用 HAVING 卡聚合条件。
      例如先筛已支付订单，再找出支付订单超过 5 笔的用户。
---

逻辑执行顺序可以粗记为：

```text
FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT
```

所以：

- `WHERE` 决定哪些行进入分组
- `HAVING` 决定哪些组留下来

例子：

```sql
SELECT user_id, COUNT(*) AS cnt
FROM orders
WHERE status = 'paid'
GROUP BY user_id
HAVING COUNT(*) > 5
ORDER BY cnt DESC;
```

- 先找出已支付订单：`WHERE status = 'paid'`
- 再找出支付订单超过 5 笔的用户：`HAVING COUNT(*) > 5`

不要把本可在 `WHERE` 完成的过滤拖到 `HAVING`。先过滤再聚合，通常扫描和分组的数据更少。

`SELECT` 别名的可见性也和这个顺序有关：`WHERE cnt > 5` 往往不行，因为 WHERE 阶段还没有算出 `cnt`。

面试收束：WHERE 滤行，HAVING 滤组。先讲执行顺序，再给同时出现的例子。
