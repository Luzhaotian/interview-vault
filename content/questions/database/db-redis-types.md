---
id: db-redis-types
title: Redis 常见数据结构有哪些？
category: 数据库
hot: true
difficulty: medium
tags:
  - Redis
  - 数据结构
question: 请说明 Redis 里 string、hash、list、set、zset 分别适合什么场景，以及底层实现和选型时要注意什么。
answerFocus: Redis 不只是字符串缓存。string 适合验证码、计数器和整段 JSON；hash 适合按字段读写对象；list 适合简单队列和最新消息；set 适合去重和交集；zset 按分数排序，适合排行榜和延迟任务。选型先看读写方式，再选结构。底层上，string 是 SDS；hash、list、set、zset 会随数据量和元素大小在紧凑编码和标准结构之间转换，例如 ziplist/listpack、hashtable、skiplist。Redis 很快，但仍要设过期时间，并想清楚缓存和数据库谁是准的。它适合加速，不适合在没有持久化策略时充当唯一账本。
followUps:
  - question: 用户信息适合存成一个 JSON 字符串，还是 hash？
    answer:
      字段要整体读写时，字符串更简单，也方便直接缓存接口响应。需要单独改某个字段、又避免整段反序列化时，hash 更合适。
      如果字段很多且经常只取其中几个，hash 还能减少网络传输。
  - question: 排行榜为什么常用 zset？
    answer: zset 按分数排序，还能查某个成员的名次和分数，支持按分数范围取一段。
      积分榜、热搜、延迟队列都可以用它。成员必须唯一，分数可以重复。
  - question: Redis 的 list 能当可靠消息队列吗？
    answer: 简单队列可以用 LPUSH + BRPOP，但消费失败、重复消费和堆积都要自己处理。
      需要确认、重试和消费组时，更常见的是 Stream，或者交给专门的消息系统。list 适合轻量场景。
---

常见对应关系：

- **string**：验证码、计数器、分布式锁的简单实现、缓存整段 JSON
- **hash**：用户资料按字段读写
- **list**：简单队列、最新 N 条消息
- **set**：标签去重、共同好友、抽奖去重
- **zset**：排行榜、按时间排序的延迟任务

```text
SET user:1:token abc EX 300
HSET user:1 name Ada age 20
LPUSH recent:msg "hello"
SADD tags:1 go redis
ZADD rank 99 user:1
```

底层实现面试可以点到为止：

- string 用 SDS，二进制安全，并缓存长度
- hash 在元素少时用紧凑编码，变多后转哈希表
- zset 常用跳表加哈希表，既能按分数排序，也能按成员查分数

使用时还要注意：

- 给 key 设过期，避免无限堆积
- 大 key 会阻塞删除和迁移，hash/list 过大要拆
- 热 key 要考虑本地缓存或拆分
- 缓存和数据库的更新顺序要事先约定

面试收束：先按访问方式选结构，再补过期、大 key 和谁是准数据。
