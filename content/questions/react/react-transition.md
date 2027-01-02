---
id: react-transition
title: startTransition 和 useDeferredValue 解决什么问题？
category: React
hot: true
difficulty: hard
tags:
  - 并发
  - startTransition
  - useDeferredValue
question: 请说明这两个 API 分别适合什么场景，以及它们和防抖有什么不同。过渡更新过程中为什么可能短暂显示旧内容？什么时候不该用它们？
answerFocus: 它们把更新标成可延后的低优先级，让输入这类紧急更新先完成。startTransition 包住 setState，适合在事件里触发一次昂贵更新。useDeferredValue 延后某个值的使用，适合输入立刻显示、结果列表稍后再跟。它们不减少计算本身，只是避免慢渲染堵住交互。过渡更新可以被打断，所以旧内容可能停留一小会儿。防抖是减少触发次数，这两个 API 解决的是更新优先级。请求搜索、提交表单这类必须尽快发出的动作，不要放进 transition。
followUps:
  - question: 过渡更新过程中界面为什么可能短暂显示旧内容？
    answer: 过渡更新可以被标成不紧急，React 会先保住当前可交互界面，等新结果准备好再切换。所以旧内容可能停留一小会儿。可以用 isPending 提示用户正在更新，但不要把它理解成请求已经发出。
  - question: 什么情况下更适合防抖而不是这两个 API？
    answer: 搜索框连续输入、窗口 resize 这类高频事件，先减少状态更新或请求次数更直接。startTransition 解决的是更新优先级，不负责合并触发频率。两者可以一起用：输入防抖发请求，列表渲染再用过渡或延后值。
  - question: useDeferredValue 和直接防抖 state 有什么差别？
    answer: 防抖是隔一段时间才把值写进 state。useDeferredValue 是 state 已经更新，但某些消费这个值的渲染可以滞后。输入框可以立刻显示最新值，重列表稍后再跟上。它更贴近渲染优先级，而不是定时器。
---

输入框要立刻响应，列表过滤可能很慢。如果两者绑在同一次高优先级渲染里，打字会卡住。`startTransition` 和 `useDeferredValue` 就是把“必须马上完成的更新”和“可以稍后再完成的更新”拆开。

`startTransition` 包住那次昂贵的状态更新：

```jsx
function FilterPage() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleChange(event) {
    const next = event.target.value
    setQuery(next)
    startTransition(() => {
      setFilter(next)
    })
  }

  return (
    <>
      <input value={query} onChange={handleChange} />
      {isPending ? <span>筛选中...</span> : null}
      <SlowList filter={filter} />
    </>
  )
}
```

`setQuery` 是紧急更新，输入框立刻跟上。`setFilter` 被标成过渡更新，慢列表可以稍后完成。`isPending` 表示这次过渡还没提交。

`useDeferredValue` 更适合“只有一个值，但有的地方要立刻用，有的地方可以滞后”：

```jsx
function FilterPage() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <SlowList filter={deferredQuery} />
    </>
  )
}
```

输入框用最新 `query`，`SlowList` 用可能稍旧的 `deferredQuery`。如果 `query` 和 `deferredQuery` 暂时不同，列表还可以加一个淡化样式，提示结果正在跟上。

怎么选：

- 你能控制那次 `setState`，用 `startTransition`
- 值已经在 state 或 props 里，你只想让某部分渲染滞后，用 `useDeferredValue`
- 两者都不是请求缓存，也不是防抖替代品

和防抖的差别：

- 防抖：300ms 内连续输入，只触发一次真正更新或请求
- transition：每次输入仍会更新，但昂贵渲染可以让路给输入
- 搜索请求通常还是要防抖或取消过期请求
- 大列表即时过滤，更适合 transition 或 deferred value

不要放进 transition 的事情：

- 受控输入框自己的 `setQuery`
- 立刻要发出的提交请求
- 依赖同步 DOM 结果的测量

这些必须尽快完成。transition 只包昂贵、可延后的那部分。

过渡更新可以被更高优先级的更新打断。用户连续打字时，React 可能丢掉中间某次列表渲染，直接做最新一次。所以列表不必保证每个中间 query 都完整渲染一遍。这也是它和“每次 setState 都同步渲完”的差别。

这些 API 建立在并发渲染上，需要 `createRoot`。它们不会让算法从 O(n) 变成 O(1)。列表真的很大时，还要考虑虚拟列表、分页或把计算放到 Worker。

面试收束：先讲输入和慢列表抢主线程的问题，再分别说明两个 API 的用法。强调它们改的是优先级，不是防抖。能指出紧急更新不能塞进 transition，这题就完整了。
