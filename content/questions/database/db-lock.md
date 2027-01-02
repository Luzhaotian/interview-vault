---
id: db-lock
title: 乐观锁和悲观锁怎么选？
category: 数据库
hot: true
difficulty: hard
tags:
  - 锁
  - 并发
  - 行锁
question: 请说明乐观锁和悲观锁的思路，并结合 InnoDB 的行锁、间隙锁和 next-key lock 讲清扣库存这类场景怎么选。
answerFocus: 悲观锁先假定会冲突，操作前先锁住，InnoDB 里常见写法是 SELECT FOR UPDATE。乐观锁先假定冲突少，提交时再检查版本号或条件是否还成立，失败就重试或提示用户。冲突少、读多写少时常用乐观锁；冲突频繁或必须串行时更适合悲观锁。InnoDB 行锁锁的是索引记录，没有合适索引时可能退化成锁更多行甚至近似锁表。RR 隔离级别下范围当前读还会加间隙锁，组成 next-key lock，用来减少幻读。扣库存不能只靠先查再减，要用条件更新、版本号或显式行锁，避免超卖。
followUps:
  - question: 乐观锁的版本号检查失败后怎么办？
    answer: 说明期间有人改过。应重新读取最新数据，再决定重试还是提示用户，不能覆盖别人的修改。
      重试要有上限，冲突特别高时反复重试会浪费 CPU，这时应改成悲观锁或把扣减做成单条原子更新。
  - question: 扣库存为什么常常要特别小心？
    answer: 因为它是典型的并发更新。只靠先查库存再减，两个请求可能同时看到库存为 1，然后都扣成功。
      可以用 UPDATE ... SET stock = stock - 1 WHERE id = ? AND stock >= 1，根据影响行数判断是否成功。热点商品还可以排队削峰。
  - question: SELECT FOR UPDATE 一定锁住这一行吗？
    answer: InnoDB 行锁依赖索引。如果 WHERE 条件没有走索引，可能扫描并锁住更多记录。
      在 RC 下主要是记录锁；在 RR 下范围条件还可能锁间隙。事务要尽快提交，否则别人会一直等。
---

悲观锁：我觉得会抢，所以先锁上再改。适合冲突多、临界区短的操作。

```sql
START TRANSACTION;
SELECT stock FROM sku WHERE id = 1 FOR UPDATE;
UPDATE sku SET stock = stock - 1 WHERE id = 1;
COMMIT;
```

乐观锁：我觉得很少抢，先改，提交时看版本号或条件是否还成立。

```sql
UPDATE sku
SET stock = stock - 1, version = version + 1
WHERE id = 1 AND version = 3 AND stock >= 1;
```

影响行数为 0，说明版本已变或库存不足，需要重读。

InnoDB 锁可以再往下讲一层：

- **记录锁**：锁住索引上的某条记录
- **间隙锁**：锁住索引记录之间的间隙，阻止插入
- **next-key lock**：记录锁 + 前面的间隙，RR 下范围当前读的默认形式
- **意向锁**：表级意向，用来协调表锁和行锁

没有索引的更新会让锁范围变大。`FOR UPDATE` 必须放在事务里，自动提交模式下锁会随语句结束释放。

选择建议：

- 后台编辑一份很少同时打开的资料：乐观锁
- 秒杀扣库存：条件更新或悲观锁，再加队列
- 冲突高且临界区短：悲观锁更直接

锁不是目的。目标是并发下数据仍然正确，同时尽量少让请求互相等待。
