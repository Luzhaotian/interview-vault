---
id: go-map-grow
title: Go 的 map 是怎么扩容的？
category: Go
hot: true
difficulty: hard
tags:
  - map
  - 扩容
  - 哈希
question: 请说明 Go map 的底层桶结构、负载因子触发扩容的过程，以及渐进式搬迁和遍历期间扩容要注意什么。
answerFocus: Go map 底层是哈希表，数据放在 bucket 里，每个 bucket 通常放 8 个键值对，溢出后再挂 overflow bucket。装载因子过高或 overflow bucket 过多时会扩容。扩容不是一次搬完，而是渐进式：后续的读写会顺带把旧 bucket 迁到新表。因此扩容期间 map 会同时持有新旧两套 bucket。遍历 map 的顺序不稳定，而且遍历过程中如果发生扩容，看到的内容可能不完整或重复，所以不要依赖遍历顺序，也不要在遍历时假设结构冻结。map 不是并发安全的，扩容时并发读写更容易直接 fatal。
followUps:
  - question: 为什么 map 扩容是渐进的？
    answer: 如果一次把整张表搬完，大 map 会突然卡住请求。渐进搬迁把成本摊到后续操作里。
      代价是扩容期间结构更复杂，读写都要处理新旧 bucket。
  - question: 删除很多元素后，map 会立刻把内存还给系统吗？
    answer:
      通常不会立刻收缩。删除只是去掉键值，bucket 数量往往还在。要释放内存，只能让整个 map 不再被引用，或者新建一个更小的 map 把需要的数据拷过去。
      这也是大 map 用完后要主动断开引用的原因。
  - question: 为什么不能对 map 元素取地址？
    answer: 扩容或内部整理后，元素可能被搬到新位置。如果允许拿到元素地址，这个地址会失效。
      所以 map 的 value 不能直接取地址。需要稳定地址时，value 用指针，或者改用 slice。
---

可以粗看 map 的结构：

```text
hmap
  buckets -> [bucket][bucket]...
               |
               +--> 最多 8 个 key/value
               +--> overflow bucket
```

写入时先算哈希，定位 bucket，再在桶内比较 key。找不到就插入；bucket 满了就挂溢出桶。

扩容触发通常有两类：

- 装载因子过高，需要更多 bucket
- overflow bucket 太多，说明分布或删除造成结构松散，需要整理

扩容时会分配新 bucket 数组。等量扩容是整理，翻倍扩容是容量不够。搬迁是渐进的：每次写或某些读会把一部分旧 bucket 迁过去。

```go
m := make(map[string]int, 1024) // 提示容量，减少中途扩容
```

使用注意：

- 遍历顺序被随机化，不能依赖
- 不能并发读写
- 不能对 `m[key]` 取地址
- 删除元素不会立刻缩小底层空间
- nil map 可读不可写

面试收束：map 是桶数组加溢出桶。扩容看装载因子和溢出桶，搬迁是渐进的。再补三点：顺序不稳定、不能取元素地址、并发不安全。
