---
id: react-useeffect
title: useEffect 的依赖和清理函数怎么理解？
category: React
hot: true
difficulty: medium
tags:
  - useEffect
question: useEffect 什么时候执行？依赖数组和 cleanup 分别解决什么问题？
answerFocus: useEffect 在渲染提交到屏幕后执行。依赖决定何时重新同步，cleanup 用来取消订阅、清理定时器和中断请求。
followUps:
  - question: 为什么 Strict Mode 下 effect 会执行两次？
    answer: 开发环境里 React 会故意挂载、卸载再挂载，用来暴露缺少清理的副作用。生产环境不会这样重复执行。
  - question: 请求竞态怎么处理？
    answer: 在 effect 清理函数里取消请求或忽略过期响应，并用请求序号或 AbortController 保证只采纳最后一次结果。
---

`useEffect` 不是“组件创建时执行一次”这么简单，它是让 React 状态和外部系统保持同步。

- 不传依赖：每次渲染后都执行
- 空数组：挂载后执行，卸载时清理
- 有依赖：依赖变化时先清理旧 effect，再执行新 effect

请求场景要处理过期响应：

```tsx
useEffect(() => {
  const controller = new AbortController()
  fetch(`/api/q/${id}`, { signal: controller.signal })
    .then((res) => res.json())
    .then(setData)
    .catch(() => {})
  return () => controller.abort()
}, [id])
```

开发环境 Strict Mode 会故意挂载、卸载、再挂载，用来暴露缺少 cleanup 的副作用。
