---
id: go-gc
title: Go 的垃圾回收是怎么做的？
category: Go
hot: true
difficulty: hard
tags:
  - GC
  - 内存
question: 请说明 Go GC 的基本思路，以及开发时怎样减少不必要的分配。
answerFocus: Go 使用并发三色标记清除。GC 会和业务代码一起跑，通过写屏障保证标记正确。减少逃逸和短生命周期垃圾，能降低 GC 压力。
followUps:
  - question: 什么是 STW？Go 现在还会长时间停顿吗？
    answer: STW 是暂停业务 goroutine。Go 的并发 GC 已经把大部分工作放到后台，停顿通常很短，但分配过猛时仍可能被察觉。
  - question: 怎么观察 GC 情况？
    answer: 可以看 GODEBUG=gctrace=1、runtime.ReadMemStats，或用 pprof 查堆分配。先找分配热点，再决定要不要优化。
---

Go GC 的核心是三色标记：从根对象出发，把仍被引用的对象标出来，再清掉没标到的内存。标记大部分时间和业务并发执行，靠写屏障处理标记期间的指针变化。

面试时不必背全部实现细节，但要能说到：

- 它是自动回收，不是手动 free
- 并发标记降低了停顿
- 频繁分配小对象会加重 GC
- 逃逸分析能帮助判断变量在栈上还是堆上

优化时先测量，不要靠感觉关闭 GC 或乱调 GOGC。
