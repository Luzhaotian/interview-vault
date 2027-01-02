---
id: go-pprof
title: Go 服务变慢时怎么排查？
category: Go
hot: true
difficulty: hard
tags:
  - pprof
  - 性能
  - 排查
question: 线上 Go 服务 CPU 或内存异常时，你会按什么顺序排查？请结合监控、pprof 的 CPU、heap、goroutine profile 说明。
answerFocus: 先看监控确认是 CPU、内存、goroutine 还是下游依赖问题，再用 pprof 抓对应 profile。先找热点，再决定是优化代码、减少分配，还是修泄漏。goroutine 一直涨通常说明泄漏，常见是堵在 channel、锁、未取消的 context，或请求结束后任务还没退出。不要只看平均耗时，平均正常不代表没有长尾，要同时看 P95、P99、错误率和下游耗时。没有 profile 就改代码，很容易改错地方。pprof 接口不要裸暴露到公网。改完后用同样指标验证，确认热点真的下降。
followUps:
  - question: goroutine 一直涨通常说明什么？
    answer: 常见是泄漏：堵在 channel、锁、未取消的 context，或请求结束后任务还没退出。
      这时应抓 goroutine profile，看大量堆栈停在哪个调用上，而不是先去优化 CPU 热点。
  - question: 为什么不能只看平均耗时？
    answer: 平均耗时正常，不代表没有长尾。要同时看 P95、P99、错误率和下游耗时。
      少数慢请求就可能把用户体验和超时率打坏。
  - question: heap profile 和 allocs profile 有什么差别？
    answer:
      heap 看当前还活着的对象，适合查泄漏和常驻内存。allocs 看累计分配，适合查分配过猛、GC 压力大。
      内存高但 heap 不高时，更可能是分配速率问题，而不是泄漏。
---

排查顺序可以是：

1. 先看监控：CPU、内存、goroutine 数、QPS、错误率、下游耗时
2. 判断是自己算得慢，还是在等数据库、缓存、外部接口
3. 用 `pprof` 抓 CPU、heap、goroutine、mutex、block
4. 对照热点函数和调用链做优化
5. 改完后用同样指标验证

常用入口：

```go
import _ "net/http/pprof"
```

```bash
go tool pprof http://127.0.0.1:6060/debug/pprof/profile?seconds=30
go tool pprof http://127.0.0.1:6060/debug/pprof/heap
go tool pprof http://127.0.0.1:6060/debug/pprof/goroutine
```

几类 profile 的用途：

- CPU：谁在占计算
- heap：谁占着内存不放
- allocs：谁分配最频繁
- goroutine：谁堵着不退出
- mutex / block：谁在等锁或等同步

面试时强调先测量再优化。没有 profile 就改代码，很容易改错地方。还要补一句：pprof 只对内网或鉴权后开放。
