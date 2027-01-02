---
id: db-covering-index
title: 什么是覆盖索引？
category: 数据库
hot: true
difficulty: medium
tags:
  - 覆盖索引
  - 回表
  - 索引
question: 请说明覆盖索引和回表的关系，以及怎样通过联合索引减少回表。
answerFocus: 二级索引查到记录后，如果还要再按主键去聚簇索引取完整行，这就是回表。如果查询需要的列都能从当前索引里直接拿到，就叫覆盖索引，执行计划里常见 Using index。覆盖索引能减少随机回表，对高频查询很有价值。设计时可以把 WHERE、ORDER BY 和 SELECT 需要的列一起考虑进联合索引，但不要为了覆盖把索引建得过宽。SELECT * 通常无法覆盖，因为二级索引叶子并不保存所有列。回表次数很多时，优化器甚至可能放弃二级索引，改走全表扫描。
followUps:
  - question: 为什么 SELECT * 不利于覆盖索引？
    answer:
      覆盖要求查询列都能从索引得到。SELECT * 几乎总要取出整行，二级索引叶子通常只有索引列和主键，所以还要回表。
      只查业务真正需要的列，才更容易做成覆盖。
  - question: 覆盖索引是不是越多越好？
    answer: 不是。联合索引列越多，索引越大，写入维护成本越高。
      应该针对高频查询做覆盖，而不是把所有列都塞进一棵索引。
  - question: Using index 和 Using index condition 有什么区别？
    answer:
      Using index 通常表示覆盖索引，不必回表。Using index condition 表示索引下推，先在索引上过滤部分条件，减少回表，但不一定完全覆盖。
      两者都能减少无效回表，但含义不同。
---

InnoDB 二级索引叶子保存的是：二级键 + 主键。例如索引 `(user_id, status)`，叶子里通常还有主键 `id`。

如果查询是：

```sql
SELECT id, status
FROM orders
WHERE user_id = 10;
```

需要的列都能从这棵索引拿到，就不必回表，这就是覆盖索引。

如果查询变成：

```sql
SELECT *
FROM orders
WHERE user_id = 10;
```

索引只能帮你找到主键，还要回表取整行。

设计覆盖索引时可以按这个顺序想：

1. 等值过滤列放前面
2. 范围或排序列随后
3. 把高频查询要返回的列补进索引

```sql
-- 可能的覆盖索引
CREATE INDEX idx_user_status_id ON orders(user_id, status, id);
```

回表多的典型症状：二级索引过滤后仍有大量行，每行再随机读聚簇索引。这时要么覆盖，要么让查询本身返回更少行。

面试收束：回表是二级索引找到主键后再取整行。覆盖索引让查询在索引里结束。先减少返回列，再考虑补联合索引。
