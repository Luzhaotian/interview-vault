---
id: db-join
title: INNER JOIN 和 LEFT JOIN 有什么区别？
category: 数据库
hot: true
difficulty: medium
tags:
  - JOIN
  - SQL
question: 请说明内连接和左连接的差异、ON 和 WHERE 过滤右表条件时结果为什么不同，以及一对多连接为什么容易把统计放大。
answerFocus: INNER JOIN 只保留两边都能匹配上的行。LEFT JOIN 保留左表全部行，右表匹配不上就补 NULL。查有订单的用户用内连接，查所有用户及其订单、没有也要列出，用左连接。LEFT JOIN 后如果在 WHERE 里过滤右表字段，右表为 NULL 的行可能被滤掉，效果接近内连接；还想保留左表无匹配行时，条件应放在 ON 里。一对多连接会让左表一行变成多行，先 join 再 SUM 或 COUNT 容易把金额和人数放大，必要时先聚合再连接。驱动表和索引会影响 join 性能，但语义上先把结果集想清楚。
followUps:
  - question: LEFT JOIN 后在 WHERE 里过滤右表字段，结果会怎样？
    answer: 右表为空的行在 WHERE 阶段会被丢掉，因为 NULL 和不等于条件都不成立。效果接近内连接。
      如果还想保留左表无匹配行，把右表过滤条件放进 ON，让它只影响匹配，不影响左表是否保留。
  - question: 多表连接为什么容易把结果放大？
    answer:
      一对多连接会让左表一行复制成多行。这时直接 COUNT(*) 或 SUM 左表金额，都会按放大后的行数计算。
      统计前要先想清楚粒度，必要时先按用户聚合订单，再和用户表连接。
  - question: COUNT(*) 和 COUNT(右表.id) 在 LEFT JOIN 后有什么差别？
    answer:
      COUNT(*) 统计的是连接后的行数，左表无匹配时仍算一行。COUNT(右表.id) 会忽略 NULL，所以能统计真正匹配上的右表行数。
      这是左连接后做“有没有订单”统计时的常见写法。
---

连接是按条件把两张表的行拼起来。

- `INNER JOIN`：两边都匹配才出现
- `LEFT JOIN`：左表都在，右表没有就显示 NULL
- `RIGHT JOIN`：反过来，实际可以改写成 LEFT JOIN

```sql
-- 真正下过单的用户
SELECT u.id, o.id
FROM users u
INNER JOIN orders o ON o.user_id = u.id;

-- 全部用户，没下单也要显示
SELECT u.id, o.id
FROM users u
LEFT JOIN orders o ON o.user_id = u.id;
```

`ON` 和 `WHERE` 的差别是面试高频点：

```sql
-- 仍保留没有已支付订单的用户
SELECT u.id, o.id
FROM users u
LEFT JOIN orders o
  ON o.user_id = u.id AND o.status = 'paid';

-- 没有已支付订单的用户会被滤掉
SELECT u.id, o.id
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.status = 'paid';
```

写完连接后要检查行数有没有被一对多放大。例如一个用户有 3 笔订单，join 后再 `SUM(u.score)` 会把分数加三次。

面试收束：先讲保留哪些行，再讲 ON/WHERE，最后讲一对多放大。这三层比只背定义更完整。
