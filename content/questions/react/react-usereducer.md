---
id: react-usereducer
title: useReducer 适合什么场景？
category: React
difficulty: medium
tags:
  - useReducer
  - 状态
  - dispatch
question: 请说明 useReducer 和 useState 怎么选。dispatch 为什么通常是稳定的？它和 Redux 是什么关系？惰性初始化和复杂状态更新要注意什么？
answerFocus: 状态结构简单、更新也简单时用 useState。多个字段要一起变、更新逻辑分支多，或下一次状态依赖一套明确动作时，用 useReducer 更清楚。reducer 必须是纯函数，根据旧 state 和 action 返回新 state，不能直接改原对象。React 保证同一个 reducer 的 dispatch 引用不变，所以把它传给深层子组件时，不容易因为函数重建而多余渲染。局部复杂状态可以用 useReducer，跨页面共享、中间件、时间旅行这类需求，还是要专门的状态库。初始状态计算很贵时，可以用第三个参数做惰性初始化。
followUps:
  - question: dispatch 为什么通常是稳定的？
    answer: React 保证同一个 reducer 的 dispatch 引用不变，所以把它传给深层子组件或放进 effect 依赖时，不容易因为函数重建而反复触发。这也是 useReducer 搭配 Context 时，常把 dispatch 单独传下去的原因。
  - question: useReducer 能替代 Redux 吗？
    answer: 局部复杂状态可以。跨页面共享、中间件、时间旅行这类需求，还是要专门的状态库。useReducer 没有内置的全局订阅和选择器，多个远距离组件共享时，通常还要配合 Context。
  - question: reducer 里为什么不能直接改 state？
    answer: React 靠引用判断状态有没有变化。直接改原对象再返回同一个引用，界面可能不更新。reducer 应该返回新对象，保持纯函数，方便推理，也避免并发渲染下出现意外副作用。
---

`useReducer` 把“发生了什么动作”和“状态怎么变”分开：

```jsx
const initialState = { status: 'idle', data: null, error: null }

function reducer(state, action) {
  switch (action.type) {
    case 'start':
      return { status: 'loading', data: null, error: null }
    case 'success':
      return { status: 'success', data: action.payload, error: null }
    case 'error':
      return { status: 'error', data: null, error: action.payload }
    default:
      return state
  }
}

function QuestionPage({ id }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    dispatch({ type: 'start' })
    fetchQuestion(id)
      .then((data) => dispatch({ type: 'success', payload: data }))
      .catch((error) => dispatch({ type: 'error', payload: error }))
  }, [id])

  return <div>{state.status}</div>
}
```

一次请求要同时改 `status`、`data`、`error`。如果用多个 `useState`，更新容易漏字段；如果用一个对象 `useState`，每次都要自己保证不可变更新。`useReducer` 把这些规则收进一个纯函数，组件里只发动作。

怎么选：

- 一个开关、一个计数器、一个输入值：`useState` 更直接
- 表单、向导、复杂筛选、请求状态机：`useReducer` 更清楚
- 下一次状态依赖一套明确动作，并且希望集中测试更新逻辑：优先 reducer

reducer 的约束：

- 必须是纯函数，不要在里面发请求、改 DOM
- 返回新 state，不要原地修改
- 不认识的 action 返回原 state
- 副作用放在事件处理或 effect 里，完成后再 `dispatch`

`dispatch` 引用稳定，这让它很适合往下传：

```jsx
const CountContext = createContext(null)

function Provider({ children }) {
  const [state, dispatch] = useReducer(reducer, { count: 0 })
  return <CountContext.Provider value={{ state, dispatch }}>{children}</CountContext.Provider>
}
```

更进一步，可以把 `state` 和 `dispatch` 拆成两个 Context，避免只调用 dispatch 的组件因为 state 变化而重渲染。

惰性初始化：

```jsx
function init(initialCount) {
  return { count: initialCount }
}

const [state, dispatch] = useReducer(reducer, 0, init)
```

第三个参数会拿到第二个参数，用来计算初始 state。初始化很贵、或要从 props 推导初始值时，用这种写法。

和 Redux 的关系：`useReducer` 借用了 reducer 和 action 的思想，但它只管当前组件或当前 Provider 里的状态。Redux 还提供全局 store、中间件、选择器、devtools。局部复杂状态不必上 Redux；全局可追踪状态也不要只靠一个巨大的 `useReducer` 硬撑。

`dispatch` 之后立刻读 `state`，仍然是旧值。更新会进入队列，下一次渲染才能看到新结果。这和 `useState` 一样。

面试收束：先讲什么时候从 useState 换成 useReducer，再写一个请求状态机。强调 reducer 纯函数、dispatch 稳定，以及它不能直接替代 Redux。
