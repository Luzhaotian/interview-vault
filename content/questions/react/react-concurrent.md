---
id: react-concurrent
title: 并发渲染解决什么问题？
category: React
hot: true
difficulty: hard
tags:
  - 并发
  - 调度
  - Suspense
question: 请说明 React 并发特性想改善什么体验，以及 useTransition、useDeferredValue 分别适合什么场景。为什么并发渲染要求渲染阶段尽量纯？Suspense 在其中扮演什么角色？
answerFocus: 并发不是多线程，而是让渲染可中断、可按优先级让路。用户正在打字时，列表过滤可以稍后再完成，避免输入框卡住。useTransition 把一次状态更新标成可延后，期间可以显示 pending。useDeferredValue 拿到一个延后版本的值，适合把重渲染和输入拆开。因为低优先级渲染可能被丢弃重做，渲染阶段不能随便改外部状态，副作用仍应放在 effect 或事件里。Suspense 让组件在数据或代码还没就绪时先展示备用 UI，和并发更新一起用来改善等待体验。这些能力建立在 Fiber 调度上。
followUps:
  - question: 并发渲染为什么要求渲染阶段尽量纯？
    answer: 并发模式下渲染可能被打断、重做或丢弃。如果渲染阶段就发请求、改 DOM、写外部变量，重入时会产生重复副作用。纯渲染让 React 可以安全地丢掉一次未完成的结果，再按最新状态重来。
  - question: Suspense 在数据请求里扮演什么角色？
    answer: 它让组件在数据未就绪时抛出等待信号，由边界显示 fallback。数据好了再重新渲染，避免每个组件自己维护一套 loading 分支。它要配合支持 Suspense 的数据源，不能随便把普通 fetch 包进去就生效。
  - question: 并发渲染和并行、Web Worker 是一回事吗？
    answer: 不是。并发渲染仍然在主线程上按优先级切片执行，只是可以中断和让路。它不自动把组件渲染丢到 Worker 里。理解这一点，才能解释为什么昂贵计算仍然可能卡住页面，只是紧急更新可以先完成。
---

并发渲染要改善的体验是：界面在忙着算下一次更新时，用户仍然能点、能输入。传统同步渲染一旦开始，就会占住主线程直到这次更新做完。列表一大，打字就会顿。

```jsx
function SearchPage() {
  const [query, setQuery] = useState('')
  const [isPending, startTransition] = useTransition()
  const deferredQuery = useDeferredValue(query)

  function handleChange(event) {
    const next = event.target.value
    setQuery(next)
  }

  return (
    <>
      <input value={query} onChange={handleChange} />
      {isPending ? <p>更新中...</p> : null}
      <SlowList query={deferredQuery} />
    </>
  )
}
```

两种常见 API：

- `useTransition` / `startTransition`：把某次状态更新标成过渡更新，React 可以先处理紧急输入，再去做这次更新。`isPending` 用来提示过渡还在进行。
- `useDeferredValue`：拿到一个可以滞后的值。输入框立刻显示最新 `query`，重列表用 `deferredQuery`，避免每次按键都同步做完昂贵渲染。

它们不减少计算本身，只是改变调度优先级。和防抖不同：防抖是推迟调用，过渡是让 React 按优先级渲染。请求搜索、提交表单这类必须尽快发出的动作，不要放进 transition。

并发能成立，是因为 Fiber 把渲染拆成可中断单元。低优先级 render 做到一半，来了一次点击，React 可以丢掉或暂停这次 render，先处理点击，再重新开始。这也要求渲染阶段尽量纯：

```jsx
function List({ query }) {
  // 不要在这里 fetch、改 document.title
  const items = filterItems(query)
  return items.map((item) => <Row key={item.id} item={item} />)
}
```

如果 render 里发了请求，重入时就会打两次。请求放到事件或 effect 里，或者交给支持 Suspense 的数据层。

Suspense 负责“还没准备好”的等待：

```jsx
<Suspense fallback={<p>加载中...</p>}>
  <QuestionDetail id={id} />
</Suspense>
```

代码分割的 `lazy` 组件会在加载时触发 Suspense。数据请求要真正接入 Suspense，需要框架或缓存层支持，不是所有 `useEffect` 请求都会自动变成这种模型。

React 18 通过 `createRoot` 启用并发能力。旧的 `ReactDOM.render` 仍然是遗留模式，自动批处理和并发特性不完整。面试时可以点一句版本差异。

并发也不等于所有更新都变慢。紧急更新仍然尽快完成。被标成 transition 的更新可以被打断，并且在新的紧急更新到来时让路。用户看到的是输入流畅，昂贵列表稍后再跟上。

面试收束：先说明并发是可中断调度，不是多线程。再对比 `useTransition` 和 `useDeferredValue`，强调渲染必须纯。最后补上 Suspense 和 `createRoot` 的边界。
