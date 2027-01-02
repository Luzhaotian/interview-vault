---
id: db-transaction-log
title: redo log、undo log 和 binlog 有什么区别？
category: 数据库
hot: true
difficulty: hard
tags:
  - redo log
  - undo log
  - binlog
question: 请说明 redo log、undo log、binlog 分别做什么，以及两阶段提交和崩溃恢复时它们如何配合。
answerFocus: redo log 是 InnoDB 的物理日志，记录页的修改，用来保证崩溃后已提交事务不丢，对应持久性。undo log 记录如何回滚到修改前的版本，用来做事务回滚，也支撑 MVCC。binlog 是 Server 层的逻辑日志，记录语句或行变更，用于复制和按时间点恢复。redo 是循环写，空间有限；binlog 是追加写，可以归档。为了让 redo 和 binlog 一致，InnoDB 提交时走两阶段提交：先写 redo prepare，再写 binlog，最后 redo commit。崩溃恢复时，如果 redo 已 prepare 且 binlog 完整，就提交；否则回滚。
followUps:
  - question: 为什么有了 redo log 还要 binlog？
    answer:
      redo log 是 InnoDB 引擎层的，主要用于崩溃恢复，而且是循环写，不能拿来做完整归档和主从复制。
      binlog 是 Server 层日志，所有引擎都能用，适合复制、增量备份和按时间点恢复。两者职责不同。
  - question: undo log 和 MVCC 有什么关系？
    answer:
      更新一行时，旧版本会写入 undo log，并通过回滚指针串起来。快照读看不到当前版本时，就沿着 undo 链找可见的旧版本。
      所以 undo 既服务回滚，也服务一致性读。长事务会拖住 undo 清理。
  - question: 两阶段提交解决什么问题？
    answer: 如果 redo 和 binlog 只写成功一个，崩溃恢复或主从复制就可能不一致。
      两阶段提交让引擎日志和 binlog 对同一事务要么都生效，要么都不生效。这也是面试里 redo/binlog 题的收口。
---

三种日志不要混：

- **redo log**：InnoDB，物理日志，崩溃恢复，保证已提交不丢
- **undo log**：InnoDB，逻辑回滚信息，事务回滚和 MVCC
- **binlog**：Server 层，逻辑日志，复制和归档

```text
更新一行
  -> 写 undo，保存旧版本
  -> 修改内存页，记 redo
  -> 提交时 redo prepare
  -> 写 binlog
  -> redo commit
```

WAL 的意思是：先写日志，再刷脏页。这样即使数据页还没落盘，崩溃后也能靠 redo 把已提交修改重做出来。

`innodb_flush_log_at_trx_commit`：

- `1`：每次提交都刷 redo，最安全
- `2`：每次提交写到 OS cache，每秒刷盘
- `0`：每秒写并刷盘，性能最好，丢数据风险更大

`sync_binlog` 控制 binlog 刷盘频率。要强持久，通常两者都设成 1，也就是常说的双一。

崩溃恢复时可以粗记：

- redo 里是 commit：事务已提交，必要时重做
- redo 是 prepare 且 binlog 完整：补提交
- 否则回滚

面试收束：undo 管回滚和版本，redo 管崩溃恢复，binlog 管复制归档。最后用两阶段提交把 redo 和 binlog 对齐。
