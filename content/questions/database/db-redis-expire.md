---
id: db-redis-expire
title: Redis 的过期键是怎么删除的？
category: 数据库
hot: true
difficulty: hard
tags:
  - Redis
  - 过期
  - 内存淘汰
question: 请说明 Redis 过期删除的惰性删除和定期删除，以及过期策略和内存淘汰策略有什么区别。
answerFocus: Redis 不会在 key 到期的那一瞬间立刻扫描并删掉所有过期键。惰性删除是访问 key 时才检查是否过期，过期就删并返回空。定期删除是每隔一段时间随机抽查一批设置了过期时间的 key，删掉其中已过期的。两种方式配合，避免既浪费 CPU 全量扫描，又让过期键长期占内存。过期策略解决的是到期删除；内存淘汰解决的是内存达到 maxmemory 后删谁，常见有 noeviction、allkeys-lru、volatile-lru、allkeys-lfu 等。给缓存 key 设置过期很重要，但过期时间如果高度集中，仍可能造成雪崩。
followUps:
  - question: 为什么不每个 key 到期就立刻删除？
    answer: 为每个 key 挂精确到期回调，在海量 key 下成本很高。Redis 选择惰性加定期的折中。
      所以过期后短时间内，这个 key 仍可能占着内存，直到被访问或被定期抽查到。
  - question: 过期删除和 LRU 淘汰有什么区别？
    answer:
      过期删除针对已经到期的 key。LRU 或 LFU 淘汰针对内存满了之后，按访问情况删掉一些 key，即使它们还没到期。
      缓存实例通常既要设过期，也要配置 maxmemory 和淘汰策略。
  - question: 为什么过期时间要加随机？
    answer: 如果大量 key 在同一秒过期，定期删除和回源会同时涌上来，容易造成雪崩。
      给过期时间加随机抖动，能把失效和回源打散。
---

给 key 设置过期：

```text
SET code:13800000000 123456 EX 300
EXPIRE user:1 3600
TTL user:1
```

删除机制：

1. **惰性删除**：读写 key 时检查，过期就删
2. **定期删除**：周期性随机抽查过期字典，清理已过期 key

如果只靠惰性删除，冷数据过期后会一直占内存。如果全量扫描所有 key，CPU 又会扛不住。所以 Redis 用抽查加访问时检查。

内存满了之后，看 `maxmemory-policy`：

- `noeviction`：写请求报错，读还可以
- `allkeys-lru`：在所有 key 里淘汰最近最少使用
- `volatile-lru`：只在设置了过期时间的 key 里淘汰
- `allkeys-lfu` / `volatile-lfu`：按访问频率淘汰
- `volatile-ttl`：优先淘汰剩余寿命更短的 key

缓存场景常见 `allkeys-lru` 或 `allkeys-lfu`。如果 Redis 里同时有不能丢的数据和缓存，就要更小心，最好拆实例。

主从场景下，过期删除通常由主库负责，再把删除同步给从库，避免从库自己删造成不一致。

面试收束：过期不是准时闹钟。先讲惰性和定期，再区分内存淘汰，最后补过期时间加随机。
