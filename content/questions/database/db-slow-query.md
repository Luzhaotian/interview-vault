---
id: db-slow-query
title: SQL 很慢时怎么排查？
category: 数据库
hot: true
difficulty: hard
tags:
  - 慢查询
  - 执行计划
  - 索引
question: 一条查询明显变慢时，你会按什么顺序排查？请结合慢查询日志、EXPLAIN、索引失效和锁等待说明。
answerFocus: 先确认是偶发还是一直慢，再定位具体 SQL 和耗时，不要一上来改语句。然后看慢查询日志和 EXPLAIN，重点检查 type、key、rows、Extra，判断有没有走索引、扫描行数是否过大、有没有 filesort 或临时表。常见慢法包括对索引列做函数、隐式类型转换、LIKE 前导通配符、深分页和 SELECT *。加了索引还慢，可能是回表太多、统计信息过期、排序临时表很大，或者其实在等锁。先测量，再改 SQL 或加索引，改完用同样的数据和执行计划验证。
followUps:
  - question: 执行计划里看到全表扫描，是不是一定要加索引？
    answer: 不一定。表很小、或者本来就要返回大部分行时，全表扫描可能更合适。
      要结合 rows、filtered、实际耗时和返回行数看。优化器选错时，才考虑改写 SQL、更新统计信息或强制索引。
  - question: 加了索引还是慢，还可能是什么原因？
    answer:
      可能没用上正确索引、回表太多、排序和临时表很大、统计信息过期，或者锁等待、磁盘和 buffer pool 命中率有问题。
      还要看是不是深分页、一次取了过多列，以及下游连接池是否已经打满。
  - question: 慢查询日志和 EXPLAIN 分别解决什么问题？
    answer:
      慢查询日志帮你找出哪些 SQL 真正慢、慢了多久、扫描了多少行。EXPLAIN 帮你看这一条 SQL 打算怎么执行。
      只有日志没有计划，不知道慢在哪一步；只有计划没有线上耗时，也可能优化错对象。
---

排查顺序建议：

1. 确认影响范围：全站慢还是单条 SQL，偶发还是持续
2. 找到具体 SQL、耗时、扫描行数和是否伴随锁等待
3. 看 `EXPLAIN` 或 `EXPLAIN ANALYZE`：`type`、`key`、`rows`、`Extra`
4. 看系统侧：CPU、磁盘、buffer pool、连接数、锁
5. 再决定改写 SQL、补索引、拆查询或限流
6. 用同样条件复测

`EXPLAIN` 里优先看：

- `type`：`const`、`ref`、`range` 通常好于 `ALL`
- `key`：实际用了哪个索引
- `rows`：估计扫描行数
- `Extra`：`Using filesort`、`Using temporary`、`Using index`

常见慢法：

- `SELECT *` 取出过多列，无法覆盖索引
- 对索引列做函数或运算，例如 `WHERE DATE(create_time) = ...`
- 字符串列和数字比较，发生隐式转换
- `LIKE '%abc'`
- 深分页 `LIMIT 100000, 20`
- 事务未提交，别人一直等锁

```sql
EXPLAIN SELECT id, status FROM orders WHERE user_id = 10 AND status = 'paid';
```

面试时强调：先看证据，不要一上来就加索引。加索引也要考虑写入成本和是否能覆盖查询。
