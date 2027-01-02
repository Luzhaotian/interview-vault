---
id: react-useeffect
title: useEffect 的依赖和清理函数怎么理解？
category: React
hot: true
difficulty: medium
tags:
  - useEffect
  - 清理
  - 竞态
question: useEffect 什么时候执行？依赖数组和 cleanup 分别解决什么问题？请求竞态、对象依赖和 Strict Mode 双调用分别怎么处理？
answerFocus: useEffect 在渲染提交到屏幕后执行，用来让 React 状态和外部系统保持同步。不传依赖时每次渲染后都执行；空数组表示挂载后执行、卸载时清理；有依赖时，依赖变化会先清理旧 effect，再执行新 effect。cleanup 用来取消订阅、清理定时器和中断请求。请求场景必须处理过期响应，否则先发出的慢请求可能覆盖后发出的新结果。对象和函数如果每次渲染都是新引用，会导致 effect 反复执行。开发环境 Strict Mode 会故意挂载、卸载再挂载，用来暴露缺少清理的副作用。
followUps:
  - question: 为什么 Strict Mode 下 effect 会执行两次？
    answer: 开发环境里 React 会故意挂载、卸载再挂载，用来暴露缺少清理的副作用。生产环境不会这样重复执行。如果第二次执行后状态错乱，通常说明订阅没有清理，或把不该放进 effect 的逻辑放进去了。
  - question: 请求竞态怎么处理？
    answer: 在 effect 清理函数里取消请求或忽略过期响应，并用请求序号或 AbortController 保证只采纳最后一次结果。id 快速切换时，先发出的慢请求不能覆盖后发出的新结果。
  - question: 为什么不建议把所有逻辑都放进 useEffect？
    answer: 能在渲染期间算出来的值，用普通计算或 useMemo。能在事件处理里完成的提交、跳转，不必先改 state 再靠 effect 转发。effect 适合和外部系统同步，不适合当通用的“状态变了就做点什么”。
---

`useEffect` 不是“组件创建时执行一次”这么简单。它的职责是：渲染提交之后，让组件和外部系统保持同步，比如请求、订阅、定时器、手动改 DOM。

```jsx
useEffect(() => {
  const timer = setInterval(() => {
    setTick((value) => value + 1)
  }, 1000)

  return () => clearInterval(timer)
}, [])
```

依赖数组决定何时重新同步：

- 不传依赖：每次渲染提交后都执行，很容易造成多余请求或死循环
- `[]`：挂载后执行一次，卸载时跑 cleanup
- `[id]`：首次执行；`id` 变化时先清理上一次，再执行新的

cleanup 的执行时机：

- 依赖变化、即将重新执行 effect 之前
- 组件卸载时
- 开发环境 Strict Mode 的模拟卸载时

请求竞态是最高频的坑：

```jsx
useEffect(() => {
  const controller = new AbortController()

  fetch(`/api/q/${id}`, { signal: controller.signal })
    .then((res) => res.json())
    .then((data) => setData(data))
    .catch((error) => {
      if (error.name !== 'AbortError') setError(error)
    })

  return () => controller.abort()
}, [id])
```

用户从题目 1 快速切到题目 2 时，题目 1 的请求可能更晚返回。如果不取消或不忽略过期响应，界面会显示错题。`AbortController` 是一种做法；也可以用递增序号，只采纳最后一次。

不要把对象字面量直接当依赖：

```jsx
useEffect(() => {
  fetchList(query)
}, [query]) // 如果 query 每次渲染都是新对象，effect 会反复执行
```

更稳的是依赖具体字段：`[query.keyword, query.page]`。函数同理，必要时用 `useCallback`，或把函数移进 effect 内部。

effect 里读到的 props 和 state，是这次渲染的快照。异步回调如果直接用外层变量，拿到的也是当时那次渲染的值。需要最新值时，把值放进依赖，或用 ref 同步。

不是所有“变化后做事”都该进 effect：

- 过滤列表、拼接标题：渲染时直接算
- 点击提交：写在事件处理函数里
- 根据 props 重置某个 state：优先考虑换 `key` 让组件重建，或在渲染期间按规则调整
- 真正的外部同步：订阅 store、绑定事件、发请求

React 18 开发环境里，Strict Mode 会 mount → unmount → mount。如果 effect 里订阅了事件却没有 cleanup，就会看到重复监听。这是故意暴露问题，生产环境不会双调用。

`useEffect` 在浏览器绘制之后异步执行，一般不阻塞画面。如果必须在绘制前读布局并同步修正，用 `useLayoutEffect`。

面试收束：先讲提交后执行和三种依赖写法，再写带 AbortController 的请求例子。强调 cleanup 和竞态，并说明 Strict Mode 双调用是在帮你找泄漏。能指出不要把派生计算塞进 effect，这题就完整了。
