---
id: db-join
title: INNER JOIN 和 LEFT JOIN 有什么区别？
category: 数据库
hot: true
difficulty: easy
tags:
  - JOIN
  - SQL
question: 请说明内连接和左连接的差异，以及什么时候该用左连接。
answerFocus: INNER JOIN 只保留两边都能匹配上的行。LEFT JOIN 保留左表全部行，右表匹配不上就补空。查“有订单的用户”用内连接，查“所有用户及其订单，没有也要列出”用左连接。
followUps:
  - question: LEFT JOIN 后在 WHERE 里过滤右表字段，结果会怎样？
    answer: 右表为空的行可能被滤掉，效果接近内连接。若还想保留左表无匹配行，条件应放在 ON 里。
  - question: 多表连接为什么容易把结果放大？
    answer: 一对多连接会让左表一行变成多行。统计前要先想清楚粒度，必要时先聚合再连接。
---

连接是按条件把两张表的行拼起来。

- `INNER JOIN`：两边都匹配才出现
- `LEFT JOIN`：左表都在，右表没有就显示空

例子：

- 统计真正下过单的用户：内连接订单表
- 列出全部用户，没下单也要显示 0：左连接后再聚合

写完连接后要检查行数有没有被一对多放大。这是面试里很常见的追问。
