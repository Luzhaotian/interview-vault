---
id: react-layout-effect
title: useLayoutEffect 和 useEffect 怎么选？
category: React
hot: true
difficulty: medium
tags:
  - useLayoutEffect
  - useEffect
  - 布局
question: 请说明 useLayoutEffect 和 useEffect 的执行时机差别。什么时候必须在绘制前同步测量？服务端渲染时为什么会警告？
answerFocus: useEffect 在浏览器绘制之后执行，适合请求、订阅这类不阻塞画面的副作用。useLayoutEffect 在 DOM 更新后、绘制前同步执行，适合测量布局并立刻修正，否则可能闪一下。默认应该先用 useEffect，只有出现闪烁或必须同步测量时，再换成 layout 版本。useLayoutEffect 会挡住浏览器绘制，能放到绘制后做的事情就不要同步卡住画面。服务端没有布局可测，useLayoutEffect 会警告，这类逻辑应放到客户端，或改用 useEffect。两者都有 cleanup，依赖变化时都会先清理再重新执行。
followUps:
  - question: 为什么默认应该先用 useEffect？
    answer: useLayoutEffect 会挡住浏览器绘制。能放到绘制后做的事情，就不要同步卡住画面。请求、订阅、日志这些不依赖“用户看到之前必须改完”的逻辑，都应放在 useEffect。
  - question: 服务端渲染时要注意什么？
    answer: useLayoutEffect 依赖 DOM，服务端没有布局可测。React 会警告，并且服务端也不会按浏览器那样执行它。这类逻辑应放到客户端，或改用 useEffect。需要避免水合闪烁时，再评估是否必须在客户端 layout 阶段处理。
  - question: useLayoutEffect 里改 state 会发生什么？
    answer: 它在绘制前同步执行，如果这时更新 state，React 会在浏览器画出来之前再渲染一次，用户通常看不到中间态。这正是它适合消除闪烁的原因。但不要在里面做昂贵计算，否则会拖慢首帧。
---

两者都能在提交更新后跑副作用，也能返回 cleanup。差别是执行时机，以及会不会挡住绘制。

```jsx
useEffect(() => {
  document.title = `题目 ${id}`
}, [id])

useLayoutEffect(() => {
  const height = boxRef.current?.getBoundingClientRect().height ?? 0
  setHeight(height)
}, [])
```

时机可以记成：

1. React 渲染，算出新树
2. commit，把变更提交到 DOM
3. `useLayoutEffect` 同步执行
4. 浏览器绘制
5. `useEffect` 异步执行

`useEffect` 发生在绘制之后，一般不会让用户多等一帧才看到界面。请求数据、订阅事件、打日志，都适合放这里。

`useLayoutEffect` 发生在绘制之前。适合这些场景：

- 读取 DOM 尺寸、滚动位置
- 根据测量结果立刻改状态或改样式
- 避免用户先看到错误位置，再跳到正确位置

典型例子是 tooltip：先渲染出来，测量宽高，再决定往上还是往下展开。如果用 `useEffect`，用户可能先看到一帧错位。

```jsx
function Tooltip({ children }) {
  const ref = useRef(null)
  const [place, setPlace] = useState('bottom')

  useLayoutEffect(() => {
    const rect = ref.current?.getBoundingClientRect()
    if (rect && rect.bottom > window.innerHeight) {
      setPlace('top')
    }
  }, [])

  return (
    <div ref={ref} className={place}>
      {children}
    </div>
  )
}
```

这里在 layout effect 里根据测量结果更新 `place`，React 会在绘制前再渲染一次，用户直接看到最终位置。

代价是它会同步挡住绘制。测量和修正必须足够快。不要在 `useLayoutEffect` 里发请求、做重计算、或无条件更新状态造成循环。

服务端渲染没有 `window` 和布局信息。`useLayoutEffect` 在服务端不会按浏览器那样执行，React 还会提示它可能造成水合不一致。常见做法是：

- 测量逻辑只在客户端跑
- 能接受绘制后再调整的，改用 `useEffect`
- 必须避免闪烁时，把初始状态设计成服务端和客户端第一次渲染一致

cleanup 规则和 `useEffect` 一样。依赖变化时，先执行上一次的 cleanup，再执行新的 layout effect。订阅如果放在 layout effect 里，同样要成对清理。

和 `flushSync` 一样，`useLayoutEffect` 属于“我知道自己在同步做额外工作”的工具。默认路径仍是 `useEffect`。

面试收束：先按提交、layout effect、绘制、effect 把时机排出来。给出测量后立刻修正的例子，并强调默认用 `useEffect`。补上 SSR 警告和 layout effect 里更新 state 会在绘制前再渲染一次。
