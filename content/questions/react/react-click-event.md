---
id: react-click-event
title: React 里如何处理点击事件？
category: React
hot: true
difficulty: easy
tags:
  - 事件
  - 基础
question: 请说明 React 绑定点击事件的基本写法，以及为什么要把处理函数传进去，而不是直接调用。
answerFocus: React 用驼峰事件名，例如 `onClick={handleClick}`。要把函数本身交给 React，点击时再执行。如果写成 `onClick={handleClick()}`，渲染时就会立刻调用。需要传参时，再用箭头函数包一层。
followUps:
  - question: 为什么不能在渲染时写 onClick={setCount(count + 1)}？
    answer: 这样会在渲染阶段立刻执行更新，容易造成死循环或状态错乱。应写成点击后才调用的函数。
  - question: 需要把当前项的 id 传给点击处理时怎么写？
    answer: 写成 `onClick={() => remove(id)}`，或先做成接收 id 的函数。关键是点击发生后才执行，而不是渲染时执行。
---

最常见写法：

```jsx
<button onClick={handleClick}>保存</button>
```

注意两点：

- 事件名是 `onClick`，不是 HTML 里的 `onclick`
- 花括号里放的是函数，不是函数的执行结果

如果写成 `onClick={handleClick()}`，组件一渲染就会调用 `handleClick`。正确做法是把函数交出去，等用户点击再运行。

需要阻止默认行为时，在处理函数里调用 `event.preventDefault()`。React 会把事件对象传给这个函数。
