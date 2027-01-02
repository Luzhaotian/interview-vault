---
id: js-memory-leak
title: 前端常见内存泄漏有哪些？怎么查？
category: JavaScript
hot: true
difficulty: medium
tags:
  - 内存泄漏
  - 性能
question: 请列出前端常见内存泄漏来源，说明如何用堆快照排查，以及组件卸载时该清理什么。
answerFocus: 泄漏的本质是不该存活的对象仍然可达。常见来源包括未清理的定时器和监听、脱离文档的 DOM、只增不减的缓存、闭包持有大对象、全局变量，以及未取消的订阅和请求回调。排查时对比操作前后的堆快照，顺着引用链找到保留对象的根。组件卸载时要清 timer、事件、observer、第三方实例和全局订阅。
followUps:
  - question: 脱离文档的 DOM 为什么还会泄漏？
    answer: 节点已经从页面移除，但 JS 变量、闭包或集合还引用它。垃圾回收看到它仍可达，就不会释放，开发者工具里常显示 detached。
  - question: 控制台打印对象会导致泄漏吗？
    answer: 开发者工具可能保留对已打印对象的引用。排查内存时要避免一边测一边大量 console，或清掉控制台后再拍快照。
  - question: WeakMap 能解决所有泄漏吗？
    answer: 不能。它只能让“以对象为键的附属数据”随对象回收。定时器、全局数组、未解绑监听，还是要手动清理。
---

判断泄漏：页面反复进入退出后，内存回不去，或某类对象数量持续上涨。

常见来源：

- `setInterval` / `setTimeout` 没清
- `addEventListener`、EventBus、store 订阅没取消
- `IntersectionObserver`、`MutationObserver` 没 `disconnect`
- 已移除 DOM 仍被变量引用
- 模块级数组、Map 缓存只增不减
- 闭包抓住大列表、编辑器实例
- 意外挂到 `window` 的变量
- 未中止的请求回调在组件卸载后继续持有状态

React 例子：

```js
useEffect(() => {
  const timer = setInterval(tick, 1000)
  window.addEventListener('resize', onResize)
  return () => {
    clearInterval(timer)
    window.removeEventListener('resize', onResize)
  }
}, [])
```

排查步骤：

1. 打开 Memory 面板，先手动 GC
2. 拍一张堆快照
3. 重复可疑操作，再 GC，再拍一张
4. 对比对象数量和 retained size
5. 看 retainer，找到是谁把对象留住

预防比事后查更重要：谁创建，谁销毁；缓存要有上限或弱引用；长列表不要把整页 DOM 都握在 JS 里。
