---
id: db-explain
title: 怎么看懂 EXPLAIN？
category: 数据库
hot: true
difficulty: hard
tags:
  - EXPLAIN
  - 执行计划
  - 索引
question: 请说明 MySQL EXPLAIN 里 type、key、rows、Extra 分别表示什么，以及看到哪些信号时要继续优化。
answerFocus: EXPLAIN 用来看优化器准备怎么执行一条 SQL，不是实际执行后的全部真相，但足够发现大部分索引和扫描问题。type 表示访问类型，常见从好到差可以记 const、eq_ref、ref、range、index、ALL，ALL 就是全表扫描。key 是实际使用的索引，possible_keys 只是候选。rows 是估计扫描行数，越大通常越危险。Extra 里 Using index 表示覆盖索引，Using filesort 和 Using temporary 表示额外排序或临时表，Using where 表示还要再过滤。看到全表扫描、扫描行数远大于返回行数、排序临时表很大时，要回头检查条件、索引和 SQL 写法。
followUps:
  - question: type 是 ALL 就一定要加索引吗？
    answer: 不一定。表很小，或查询本来就要返回大部分行时，全表扫描可能更便宜。
      要结合 rows、实际耗时和返回比例看。大表上的 ALL，并且只返回很少行，才更像索引问题。
  - question: key 为空但 possible_keys 不为空，说明什么？
    answer:
      说明优化器认为候选索引不划算，或者条件写法导致用不上，例如函数、隐式转换、最左前缀不满足。
      这时不要只看“建过索引”，要看语句有没有让索引失效。
  - question: Using filesort 一定很慢吗？
    answer:
      不一定。结果集很小时，filesort 成本可以接受。结果集很大、又没有合适索引提供顺序时，排序会明显变慢。
      优化方向是让 ORDER BY 尽量利用索引顺序，或先缩小结果集。
---

常用看法：

```sql
EXPLAIN SELECT id, status
FROM orders
WHERE user_id = 10
ORDER BY created_at DESC
LIMIT 20;
```

重点字段：

- **id / select_type / table**：这一步在查哪张表
- **type**：访问类型
- **possible_keys**：可能用到的索引
- **key**：实际用到的索引
- **key_len**：用了索引的哪些部分，联合索引时很有用
- **rows**：估计扫描行数
- **filtered**：按条件过滤后剩余比例
- **Extra**：额外信息

`type` 常见值：

- `const` / `system`：最多一行，很快
- `eq_ref`：join 时按主键或唯一索引命中一行
- `ref`：普通非唯一索引等值
- `range`：范围扫描
- `index`：扫描整棵索引
- `ALL`：全表扫描

`Extra` 常见值：

- `Using index`：覆盖索引
- `Using index condition`：索引下推
- `Using where`：还要按条件过滤
- `Using filesort`：额外排序
- `Using temporary`：用了临时表

MySQL 8 还可以用 `EXPLAIN ANALYZE` 看实际耗时和真实行数。估计 rows 和实际差很多时，可能是统计信息过期。

面试收束：先看 type、key、rows、Extra。计划是优化起点，改完还要用真实耗时验证。
