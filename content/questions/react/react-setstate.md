---
id: react-setstate
title: setState 为什么看起来是异步的？
category: React
difficulty: medium
tags:
  - state
  - 批处理
question: 请说明 React 状态更新的批处理，以及为什么连续多次 setState 不一定立刻拿到新值。
answerFocus: React 会把同一事件里的多次状态更新合并，等当前调用栈结束后再渲染。所以更新后立刻读 state 往往还是旧值。需要基于上一次状态时，应传入更新函数。
followUps:
  - question: React 18 自动批处理和以前有什么不同？
    answer: 以前主要在事件处理函数里批处理；React 18 在 Promise、setTimeout、原生事件里也会合并多次更新，减少重复渲染。
  - question: 什么时候必须用函数式更新？
    answer: 下一次状态依赖上一次状态，或同一事件里连续更新多次时，要用 setCount(c => c + 1)。否则可能读到过期值。
---

`setState` / `useState` 的更新会进入队列，而不是立刻改掉当前渲染里的变量。一次点击处理函数里写三次更新，通常只触发一轮渲染。

所以这段代码不可靠：

```js
setCount(count + 1)
setCount(count + 1)
```

两次都基于同一个旧 `count`。应改成：

```js
setCount((value) => value + 1)
setCount((value) => value + 1)
```

React 18 在 Promise、setTimeout 等场景也会自动批处理。如果确实要读更新后的 DOM，用 `flushSync` 或放到布局 effect 里，不要把业务逻辑建立在“setState 立刻生效”上。
