---
id: db-redis-types
title: Redis 常见数据结构有哪些？
category: 数据库
hot: true
difficulty: easy
tags:
  - Redis
  - 缓存
question: 请说明 Redis 里 string、hash、list、set、zset 分别适合什么场景。
answerFocus: Redis 不只是字符串缓存。不同结构对应不同访问方式：对象字段用 hash，排队用 list，去重用 set，排行榜用 zset。先看怎么读写，再选结构。
followUps:
  - question: 用户信息适合存成一个 JSON 字符串，还是 hash？
    answer: 字段要整体读写时，字符串更简单。需要单独改某个字段时，hash 更合适。
  - question: 排行榜为什么常用 zset？
    answer: zset 按分数排序，还能查某个成员的名次，适合积分榜和延迟队列这类场景。
---

常见对应关系：

- string：验证码、计数器、缓存整段 JSON
- hash：用户资料里按字段读写
- list：简单队列、最新消息列表
- set：标签去重、共同好友
- zset：排行榜、按时间排序的任务

Redis 很快，但仍要设过期时间，并想清楚缓存和数据库谁是准的。它适合加速，不适合在没有持久化策略时充当唯一账本。
