---
id: react-useref
title: useRef 和 useState 有什么区别？
category: React
hot: true
difficulty: medium
tags:
  - useRef
  - useState
  - DOM
question: 请说明 useRef 适合保存什么，以及为什么改 ref 不会触发重新渲染。回调里读最新值、拿到 DOM 节点、和 forwardRef 分别怎么用？
answerFocus: useState 的更新会触发重新渲染，适合界面要跟着变的数据。useRef 返回一个可变对象，改 current 不会重新渲染，适合保存 DOM 节点、定时器、上一次值和不必驱动界面的标记。界面需要展示的数据如果只放在 ref 里，改完后页面不会更新。异步回调读 ref，能避开闭包里的旧 state。函数组件默认不能直接接 ref，需要 forwardRef 或 React 19 的 ref prop。不要用 ref 代替所有状态，也不要在渲染期间随意读写会变化的 ref 来驱动界面。
followUps:
  - question: 为什么不能用 ref 代替所有状态？
    answer: 界面需要展示的数据如果只放在 ref 里，改完后页面不会更新，用户看不到变化。ref 适合记住值，不适合驱动渲染。需要触发界面更新时，仍然要用 state 或外部 store。
  - question: 回调里读最新值时，ref 有什么用？
    answer: 可以把最新值同步到 ref.current。异步回调、定时器、订阅函数读 ref，能避开闭包里的旧 state。这是解决 stale closure 的常见手法，但不要因此把本该进依赖的值全部藏进 ref。
  - question: 为什么函数组件以前要 forwardRef？
    answer: 函数组件没有实例，默认也不接收 ref。以前要用 forwardRef 才能把父组件的 ref 转到内部 DOM。React 19 起，函数组件可以直接把 ref 当普通 prop 接收，新代码可以少写一层 forwardRef。
---

`useState` 管的是“渲染用的数据”。`useRef` 管的是“这次渲染之间要记住、但不驱动界面的数据”。

```jsx
function SearchBox() {
  const [keyword, setKeyword] = useState('')
  const inputRef = useRef(null)
  const timerRef = useRef(null)

  function focusInput() {
    inputRef.current?.focus()
  }

  function handleChange(event) {
    const next = event.target.value
    setKeyword(next)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      search(next)
    }, 300)
  }

  return <input ref={inputRef} value={keyword} onChange={handleChange} />
}
```

这里 `keyword` 必须是 state，因为输入框要跟着显示。`inputRef` 用来拿 DOM。`timerRef` 记住定时器 id，清掉上一次防抖，这些都不需要触发渲染。

`ref.current = next` 不会让组件重新执行。所以下面这种代码界面不会变：

```jsx
const countRef = useRef(0)
function handleClick() {
  countRef.current += 1
}
```

常见用途：

- 拿到 DOM 节点：`inputRef.current?.focus()`
- 保存定时器 id、AbortController、第三方实例
- 记录前一次 props 或是否已经请求过
- 给回调提供最新值

避开过期闭包：

```jsx
function Chat({ roomId }) {
  const roomIdRef = useRef(roomId)
  roomIdRef.current = roomId

  useEffect(() => {
    const timer = setInterval(() => {
      ping(roomIdRef.current)
    }, 3000)
    return () => clearInterval(timer)
  }, [])
}
```

effect 只在挂载时订阅一次，但每次都能读到最新 `roomId`。如果直接读 `roomId`，闭包会停在第一次的值。不过更常见、更干净的做法往往是把 `roomId` 放进依赖，让订阅跟着变。ref 是补充手段，不是默认选择。

回调 ref 可以在节点挂上或卸下时执行：

```jsx
<input
  ref={(node) => {
    if (node) node.focus()
  }}
/>
```

React 19 里，回调 ref 还可以返回 cleanup。普通对象 ref 在卸载时会被设回 `null`。

`useRef(0)` 的初始值只在首次渲染使用。和 `useState` 一样，不要把昂贵初始化每次都写在参数位置以外还指望它只跑一次——`useRef` 本身不会每次重新创建初始值，但 `useRef(create())` 里的 `create()` 每次渲染仍会执行。需要时先判断再赋值。

渲染期间读 `ref.current` 要小心。并发渲染可能渲染多次，如果渲染阶段依赖一个正在被外部改动的 ref，结果可能不稳定。渲染应尽量只依赖 props 和 state。

面试收束：先对比“会不会触发渲染”，再列出 DOM、定时器、最新值三类用途。补上 stale closure 和 React 19 的 ref 传递变化。强调展示数据不能只放 ref。
