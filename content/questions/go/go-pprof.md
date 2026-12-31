---
id: go-pprof
title: Go 服务变慢时怎么排查？
category: Go
hot: true
difficulty: hard
tags:
  - pprof
  - 性能
question: 线上 Go 服务 CPU 或内存异常时，你会按什么顺序排查？
answerFocus: 先看监控确认是 CPU、内存、goroutine 还是下游依赖问题，再用 pprof 抓对应 profile。先找热点，再决定是优化代码、减少分配，还是修泄漏。
followUps:
  - question: goroutine 一直涨通常说明什么？
    answer: 常见是泄漏：堵在 channel、锁、未取消的 context，或请求结束后任务还没退出。
  - question: 为什么不能只看平均耗时？
    answer: 平均耗时正常，不代表没有长尾。要同时看 P95、P99、错误率和下游耗时。
---

排查顺序可以是：

1. 先看监控：CPU、内存、goroutine 数、QPS、错误率、下游耗时
2. 判断是自己算得慢，还是在等数据库、缓存、外部接口
3. 用 `pprof` 抓 CPU、heap、goroutine
4. 对照热点函数和调用链做优化
5. 改完后用同样指标验证

常用入口：

```go
import _ "net/http/pprof"
```

面试时强调先测量再优化。没有 profile 就改代码，很容易改错地方。
