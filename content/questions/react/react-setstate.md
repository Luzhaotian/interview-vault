---
id: react-setstate
title: setState 为什么看起来是异步的？
category: React
hot: true
difficulty: medium
tags:
  - state
  - 批处理
  - 函数式更新
question: 请说明 React 状态更新的批处理，以及为什么连续多次 setState 不一定立刻拿到新值。React 18 自动批处理和函数式更新分别解决什么问题？什么时候必须 flushSync？
answerFocus: setState 和 useState 的更新会进入队列，而不是立刻改掉当前渲染里的变量。React 会把同一轮里的多次状态更新合并，等当前调用栈结束后再渲染，所以更新后立刻读 state 往往还是旧值。下一次状态依赖上一次时，应传入更新函数。React 18 在 Promise、setTimeout、原生事件里也会自动批处理，不再只限于事件处理函数。flushSync 可以强制同步提交，但会打断批处理，只留给必须立刻读 DOM 的少数场景。不要把业务逻辑建立在 setState 立刻生效上。
followUps:
  - question: React 18 自动批处理和以前有什么不同？
    answer: React 17 及以前，主要在 React 事件处理函数里批处理；在 Promise、setTimeout、原生事件里，多次 setState 常常会分别渲染。React 18 在这些场景里也会合并多次更新，减少重复渲染。前提是使用 createRoot 创建的并发根。
  - question: 什么时候必须用函数式更新？
    answer: 下一次状态依赖上一次状态，或同一事件里连续更新多次时，要用 setCount(c => c + 1)。否则可能读到过期值，连续加一也只会生效一次。异步回调里如果闭包捕获的是旧 state，同样应该用函数式更新，或把最新值放进依赖。
  - question: 类组件的 setState 和函数组件的更新有什么差别？
    answer: 类组件的 setState 会浅合并对象，函数组件的 useState 是整份替换。两者都会批处理，更新后立刻读 this.state 或当前 state 都可能还是旧值。类组件的 setState 还可以传回调，在更新完成后执行；函数组件通常用 effect 或事件后的逻辑处理后续动作。
---

`setState` 看起来像异步，是因为它不会同步改掉当前作用域里的 state，也不会立刻把 DOM 更新完。它先把更新放进队列，等当前这轮工作结束后，React 再按最新状态渲染。

```jsx
function Counter() {
  const [count, setCount] = useState(0)

  function handleClick() {
    setCount(count + 1)
    setCount(count + 1)
    console.log(count) // 仍是 0
  }

  return <button onClick={handleClick}>{count}</button>
}
```

点击后，两次更新都基于同一个 `count = 0`，队列里两次都是“变成 1”，最终界面通常是 1。`console.log` 读到的也是点击前的快照。

正确写法：

```jsx
function handleClick() {
  setCount((value) => value + 1)
  setCount((value) => value + 1)
}
```

函数式更新拿到的是队列里最新的待更新值，两次之后会变成 2。

批处理的意义是减少渲染次数。一次点击里同时改 `loading`、`data`、`error`，没有必要渲染三遍。

```jsx
function handleSubmit() {
  setLoading(true)
  setError(null)
  setData(null)
}
```

React 18 之前，这种合并主要发生在 React 自己的事件处理函数里。下面这种代码在旧版本可能渲染多次：

```jsx
fetch('/api').then(() => {
  setLoading(false)
  setData(result)
})
```

React 18 配合 `createRoot` 后，Promise、`setTimeout`、原生事件里的多次更新也会自动批处理。这就是“自动批处理”常被追问的版本差异。

如果某段代码必须在更新后立刻读 DOM，可以用 `flushSync`：

```jsx
import { flushSync } from 'react-dom'

flushSync(() => {
  setOpen(true)
})
inputRef.current?.focus()
```

`flushSync` 会强制同步渲染并提交，批处理被打断，性能更差。能放到 `useLayoutEffect` 或下一次渲染后再做的，就不要用它。

类组件还要记住浅合并：

```jsx
this.setState({ loading: false })
// 只会改 loading，其它字段保留
```

函数组件的 `useState` 如果存的是对象，必须自己展开：

```jsx
setUser((prev) => ({ ...prev, loading: false }))
```

`useReducer` 同样是异步提交更新。`dispatch` 之后立刻读 `state`，也还是旧值。

面试收束：先说明更新入队、当前渲染读不到新值，再写函数式更新解决连续加一。补上 React 18 自动批处理和 `flushSync` 的适用边界。能区分 class 的浅合并和 Hooks 的整份替换，这题就完整了。
