---
id: react-custom-hook
title: 自定义 Hook 解决什么问题？
category: React
hot: true
difficulty: medium
tags:
  - 自定义 Hook
  - 逻辑复用
  - Hooks
question: 请说明自定义 Hook 的用途和写法，以及它和高阶组件、render props 有什么差别。自定义 Hook 为什么必须以 use 开头？共享的是状态本身还是状态逻辑？
answerFocus: 自定义 Hook 用来复用状态逻辑，比如请求、订阅、表单字段，而不是复用 UI。它本质上是一个以 use 开头的函数，内部可以调用其它 Hook。每次组件调用自定义 Hook，都会得到一份独立的状态，不会自动共享同一份数据。它比高阶组件和 render props 来源更清楚，也不会额外套一层组件。自定义 Hook 必须遵守 Hooks 调用规则，只能在函数组件或其它自定义 Hook 的顶层调用。如果需要真正共享同一份状态，还是要把状态提升，或放到 Context、外部 store。
followUps:
  - question: 自定义 Hook 为什么必须以 use 开头？
    answer: 这是约定，让人和 lint 规则能识别它内部用了 Hook，从而继续检查调用顺序。不叫 useXxx，规则就很难判断它是否遵守 Hooks 规则。普通工具函数如果不用 Hook，就不要硬加 use 前缀。
  - question: 两个组件调用同一个自定义 Hook，会共享 state 吗？
    answer: 不会。每次调用都会创建独立的 state 和 effect。自定义 Hook 复用的是逻辑，不是那一份数据。如果两个组件必须看到同一份状态，要把状态提升到共同父组件，或放到 Context、store。
  - question: 自定义 Hook 和高阶组件怎么选？
    answer: 复用状态逻辑时，优先自定义 Hook，调用关系清楚，也不会增加组件层级。高阶组件更适合包装渲染结果、注入 props，但嵌套深了之后来源难查。新代码里，状态逻辑复用优先 Hook。
---

自定义 Hook 让你把“会变的状态 + 副作用”抽出去，组件只负责渲染。它不是新语法，就是一个以 `use` 开头、内部调用了其它 Hook 的函数。

```jsx
function useQuestion(id) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetch(`/api/q/${id}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((next) => setData(next))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err)
      })
      .finally(() => setLoading(false))

    return () => controller.abort()
  }, [id])

  return { data, error, loading }
}

function QuestionPage({ id }) {
  const { data, error, loading } = useQuestion(id)

  if (loading) return <p>加载中</p>
  if (error) return <p>加载失败</p>
  return <h1>{data.title}</h1>
}
```

页面组件不再关心请求、取消和 loading 细节。另一个页面也可以调用 `useQuestion`。

关键点：复用的是逻辑，不是状态。

```jsx
function Left() {
  const { data } = useQuestion('1')
}

function Right() {
  const { data } = useQuestion('1')
}
```

`Left` 和 `Right` 各有一份 `data`。一个组件里请求成功，不会自动改另一个组件。自定义 Hook 每次调用都会按 Hooks 规则挂到当前组件自己的 Fiber 上。

如果必须共享，有三条路：

- 状态提升到共同父组件，再把结果当 props 传下去
- 放到 Context，多个深层组件一起读
- 放到外部 store，再用订阅类 Hook 读取

写自定义 Hook 时要遵守：

- 名字以 `use` 开头
- 只在函数组件或其它自定义 Hook 顶层调用
- 内部的 `useEffect` 仍然要处理依赖和 cleanup
- 返回值尽量稳定、语义清楚，比如 `{ data, error, loading }` 或 `[value, setValue]`

不要把普通工具函数也叫成 Hook。`formatDate` 不用 `use` 前缀。只有内部用了 Hook，才需要这套规则。

和高阶组件对比：

```jsx
function withQuestion(Page) {
  return function Wrapped(props) {
    const question = useQuestion(props.id)
    return <Page {...props} question={question} />
  }
}
```

HOC 能复用，但会多一层组件，props 来源也不直观。自定义 Hook 在调用处就能看出数据从哪来。

自定义 Hook 也可以组合。`useQuestion` 内部可以再调用 `useDebouncedValue`。组合时仍然要保持顶层调用，不要在条件里调用其中某一个 Hook。

面试收束：先说明自定义 Hook 复用状态逻辑，再写一个带 cleanup 的请求例子。强调两次调用不会共享 state，以及 `use` 命名和调用规则。能对比 HOC，这题就完整了。
