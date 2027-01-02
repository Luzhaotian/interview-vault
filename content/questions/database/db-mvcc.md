---
id: db-mvcc
title: MVCC 是什么？它解决什么问题？
category: 数据库
hot: true
difficulty: hard
tags:
  - MVCC
  - undo log
  - Read View
question: 请说明 InnoDB MVCC 如何通过 undo log 和 Read View 实现快照读，以及它和当前读、隔离级别的关系。
answerFocus: MVCC 让读操作看到某个时间点的数据版本，从而减少读写互相堵住。InnoDB 每行有隐藏的事务 ID 和回滚指针，更新时把旧版本写入 undo log，并通过回滚指针串成版本链。快照读会生成 Read View，按当前活跃事务判断哪个版本可见；看不见就顺着 undo log 找更老的版本。RC 隔离级别下每次快照读都生成新的 Read View，RR 通常在第一次快照读时生成并复用。MVCC 主要改善普通 SELECT，SELECT FOR UPDATE、UPDATE、DELETE 属于当前读，仍要读最新版本并可能加锁。不要把 MVCC 理解成完全不用锁。
followUps:
  - question: 有了 MVCC，是不是就不会脏读了？
    answer: 在 RC 和 RR 下，快照读只能看到合适的已提交版本，从而避免脏读。读未提交没有这种保护。
      还要区分快照读和当前读。当前读看到的是最新已提交或正在修改的数据，并配合锁。
  - question: 为什么更新时还是可能锁等待？
    answer: 两个事务改同一行时，仍然要协调谁先写。更新前要拿到行锁，必要时还要读最新版本。
      MVCC 解决的是很多读不必堵住写，不是消灭所有写冲突。
  - question: undo log 什么时候能清理？
    answer: 当没有任何 Read View 还需要某个旧版本时，purge 线程才能清理对应 undo。
      长事务会拖住旧版本回收，导致 undo 堆积、历史列表变长。这也是线上要避免超长事务的原因之一。
---

InnoDB 行记录里有两个和 MVCC 密切相关的隐藏字段：

- `DB_TRX_ID`：最近一次修改该行的事务 ID
- `DB_ROLL_PTR`：指向 undo log 中的旧版本

一次更新不会直接让旧值立刻消失，而是：

1. 把旧版本写入 undo log
2. 更新当前行，并让回滚指针指向旧版本
3. 形成一条版本链

快照读时，事务拿到 Read View，里面有：

- 当前活跃事务 ID 集合
- 活跃事务的最小 ID
- 下一个将分配的事务 ID

可见性可以粗记为：

- 版本的事务 ID 小于活跃最小 ID，说明已经提交，可见
- 版本的事务 ID 大于等于下一个事务 ID，说明是未来事务，不可见
- 落在中间时，看它是否还在活跃集合里；在活跃集合里就不可见，要沿 undo 链继续找

RC 和 RR 的差别主要在 Read View 生成时机：

- **RC**：每次快照读都生成新 Read View，所以能看到别人新提交的修改
- **RR**：通常第一次快照读生成 Read View，之后复用，所以同一事务里可重复读

当前读不走这套快照，而是读最新版本并加锁，例如：

```sql
SELECT * FROM account WHERE id = 1 FOR UPDATE;
UPDATE account SET balance = balance - 10 WHERE id = 1;
```

面试收束：undo log 保存旧版本，Read View 决定能看见谁。快照读靠 MVCC，当前读仍靠锁。长事务会拖住版本清理。
