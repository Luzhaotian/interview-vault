---
id: react-strict-mode
title: React Strict Mode 有什么用？
category: React
hot: true
difficulty: medium
tags:
  - Strict Mode
  - useEffect
  - 开发体验
question: 请说明 React Strict Mode 解决什么问题。为什么开发环境里组件会渲染两次、effect 会执行两次？它会检查哪些不安全的写法？生产环境会怎样？
answerFocus: Strict Mode 是开发辅助工具，用来提前暴露不安全的生命周期、过期 API 和不纯的渲染。开发环境里，React 会故意额外执行一次渲染，并对 effect 做挂载、卸载再挂载，用来检查副作用有没有正确清理。它不会在生产环境里重复执行这些检查。如果第二次挂载后出现重复订阅、重复请求或状态错乱，通常说明 effect 缺少 cleanup，或把副作用写进了渲染阶段。Strict Mode 不会自动修复问题，只负责把问题放大。新项目应保持开启，不要为了少看一次日志就关掉。
followUps:
  - question: 为什么 Strict Mode 下 effect 会执行两次？
    answer: 开发环境里 React 会故意挂载、卸载再挂载，用来暴露缺少清理的副作用。生产环境不会这样重复执行。正确写法是在 cleanup 里取消订阅、清定时器、中断请求，这样重复挂载也不会泄漏。
  - question: 双重渲染是不是说明组件写错了？
    answer: 不一定。开发环境的额外渲染是故意的，用来检查渲染是否纯。如果渲染阶段就改外部变量、发请求，第二次执行就会暴露问题。生产环境不会因为 Strict Mode 再额外渲染这一次。
  - question: 发现 effect 执行两次后，应该关掉 Strict Mode 吗？
    answer: 不应该。应该补上 cleanup，或把不该放进 effect 的逻辑移走。关掉 Strict Mode 只会把问题藏到生产环境。请求竞态、重复监听这类问题，本来就该在开发阶段处理掉。
---

`StrictMode` 包住一棵组件树后，React 会在开发环境启用额外检查。它不渲染可见 UI，也不改变生产行为。

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

开发环境里最容易被注意到的现象是：

- 组件函数可能执行两次
- `useState` 的初始化函数、`useMemo`、`useReducer` 的初始化也可能被额外调用
- `useEffect` 会经历挂载、清理、再挂载

这不是 bug。React 用这种方式检查两件事：渲染是否纯，副作用是否可清理。

不纯渲染的例子：

```jsx
let count = 0

function Bad() {
  count += 1
  return <p>{count}</p>
}
```

渲染函数如果改外部变量，执行两次后结果就变了。正确的渲染应该只根据 props 和 state 计算界面。

缺少 cleanup 的例子：

```jsx
useEffect(() => {
  const timer = setInterval(() => {
    console.log('tick')
  }, 1000)
}, [])
```

Strict Mode 下，这个 effect 挂载后会被清理再挂载。如果没有 `clearInterval`，就会出现两个定时器。补上 cleanup 后，开发环境的重复挂载就不会泄漏：

```jsx
useEffect(() => {
  const timer = setInterval(() => {
    console.log('tick')
  }, 1000)
  return () => clearInterval(timer)
}, [])
```

请求也一样。第一次请求还没回来，Strict Mode 就模拟卸载，cleanup 应该取消请求或忽略过期响应。否则开发环境里你会看到重复请求，生产环境在快速切换时也可能遇到竞态。

Strict Mode 还会提示：

- 过期的字符串 ref、旧的 context API
- 不安全的旧生命周期
- 某些已经不推荐的写法

它不会替你修代码。看到双重调用时，先检查：

1. 渲染阶段有没有副作用
2. effect 有没有 cleanup
3. 请求有没有处理过期响应
4. 订阅是不是成对取消

生产环境不会因为 Strict Mode 再额外 mount 一次。所以“开发环境执行两次、生产环境一次”是正常现象。如果生产环境也重复订阅，那是代码自己没清理，不是 Strict Mode 还开着。

React 18 起，开发环境的双重调用更明显。面试时把它和 `useEffect` 清理、纯渲染放在一起讲，比只说“会执行两次”更完整。

面试收束：先说明 Strict Mode 是开发检查，不是生产行为。再解释双重渲染和 effect 重复挂载是为了暴露不纯渲染和缺少 cleanup。强调不要关掉它，而要补上清理和竞态处理。
