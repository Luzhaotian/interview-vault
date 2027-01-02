---
id: browser-web-worker
title: Web Worker 适合做什么？
category: 浏览器与网络
difficulty: medium
tags:
  - Web Worker
  - 性能
question: 请说明 Web Worker 的能力边界、和主线程如何通信，以及它和 Service Worker 的区别。
answerFocus: Web Worker 在后台线程跑 JS，适合 CPU 密集计算，避免卡住主线程。它不能直接操作 DOM，也不能共享普通对象，通信靠 postMessage，大数据可用 Transferable 转移所有权。Service Worker 更像网络代理和离线缓存层，生命周期独立于页面。两者都叫 Worker，但解决的问题不同。
followUps:
  - question: Worker 里为什么不能改 DOM？
    answer: DOM 不是线程安全的，浏览器把界面更新留在主线程。Worker 算完后把结果发回主线程，再由主线程更新页面。
  - question: postMessage 传大对象会怎样？
    answer: 默认会结构化克隆，成本随数据量上升。大 ArrayBuffer 可以用 Transferable 转移所有权，原线程就不能再用这块数据。
  - question: Service Worker 能替代 Web Worker 做计算吗？
    answer: 不适合。Service Worker 的核心是拦截请求、缓存和推送，生命周期和页面也不同。重计算仍应交给 Web Worker。
---

主线程要同时处理 JS、输入和渲染。如果一次计算要跑几百毫秒，页面就会卡。Web Worker 把这类计算挪出去。

```js
const worker = new Worker('/worker.js')
worker.postMessage({ list: bigList })
worker.onmessage = (event) => {
  render(event.data)
}
```

```js
// worker.js
self.onmessage = (event) => {
  const result = heavyCompute(event.data.list)
  self.postMessage(result)
}
```

能力边界：

- 能用大部分 JS、定时器、XHR/fetch
- 不能访问 `window`、`document`、DOM
- 同源限制仍然在
- 用完可以 `terminate`

适合：

- 大数据排序、过滤、解析
- 图片处理、加密、压缩
- 复杂 diff 或语法分析

不适合：

- 很轻的计算，通信成本可能更高
- 需要频繁同步改 UI 的逻辑

和 Service Worker 对比：Web Worker 解决计算卡顿，Service Worker 解决离线、缓存和请求拦截。面试时先分清这两个，再讲通信和不能碰 DOM。
