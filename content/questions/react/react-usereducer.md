---
id: react-usereducer
title: useReducer 适合什么场景？
category: React
hot: true
difficulty: medium
tags:
  - useReducer
  - 状态
question: 请说明 useReducer 和 useState 怎么选。
answerFocus: 状态结构简单、更新也简单时用 useState。多个字段要一起变、更新逻辑分支多，或下一次状态依赖一套明确动作时，用 useReducer 更清楚。
followUps:
  - question: dispatch 为什么通常是稳定的？
    answer: React 保证同一个 reducer 的 dispatch 引用不变，所以把它传给深层子组件时，不容易因为函数重建而多余渲染。
  - question: useReducer 能替代 Redux 吗？
    answer: 局部复杂状态可以。跨页面共享、中间件、时间旅行这类需求，还是要专门的状态库。
---

`useReducer` 把“发生了什么动作”和“状态怎么变”分开：

```ts
const [state, dispatch] = useReducer(reducer, initialState)
```

适合表单、向导、列表筛选这种一次操作要改多个字段的场景。组件里只发 `dispatch({ type: 'submit' })`，具体怎么更新集中写在 reducer。

如果只是一个开关、一个计数器，`useState` 更直接。不要为了用 reducer 把简单状态写复杂。
