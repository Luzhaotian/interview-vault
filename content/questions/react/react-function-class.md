---
id: react-function-class
title: 函数组件和类组件有什么区别？
category: React
hot: true
difficulty: medium
tags:
  - 函数组件
  - 类组件
  - Hooks
question: 请比较函数组件和类组件，并说明现在为什么更推荐函数组件。this、生命周期、逻辑复用和错误边界分别有什么差别？
answerFocus: 类组件靠 this 和生命周期保存状态、处理副作用。函数组件靠 Hooks 在每次渲染时读取状态，相关逻辑可以放在一起，而不是拆进多个生命周期。新代码优先函数组件，没有 this 绑定问题，自定义 Hook 复用状态逻辑也更直接。类组件仍能运行，维护旧代码时需要认识它。错误边界目前仍主要靠 class 生命周期。函数组件每次渲染都有自己的 props 和 state 快照，类组件则通过 this.state 读到最新值，这个差别会影响闭包和过期值问题。
followUps:
  - question: 现在还有必须用 class 的地方吗？
    answer: 错误边界目前仍主要靠 class 生命周期 getDerivedStateFromError 和 componentDidCatch。除此之外，新业务基本都可以用函数组件。维护旧项目时，仍然要能读懂 class 的 state 和生命周期。
  - question: Hooks 复用逻辑比高阶组件好在哪？
    answer: 自定义 Hook 来源清楚，不会额外套一层组件，也更容易组合多个逻辑。高阶组件和 render props 仍然能用，但嵌套深了之后，props 来源和调试都会更绕。
  - question: 函数组件里的闭包过期是什么意思？
    answer: 每次渲染都会捕获当时的 props 和 state。异步回调如果读的是某次渲染的旧值，就会看到过期数据。类组件通过 this.state 通常能读到最新值。函数组件可以用函数式更新、依赖数组或 ref 处理这个问题。
---

类组件用 `this.state`、`this.setState`、`componentDidMount` 这些 API；函数组件用 `useState`、`useEffect` 保存状态和处理副作用。

```jsx
class Counter extends React.Component {
  state = { count: 0 }

  handleClick = () => {
    this.setState((prev) => ({ count: prev.count + 1 }))
  }

  render() {
    return <button onClick={this.handleClick}>{this.state.count}</button>
  }
}

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount((value) => value + 1)}>{count}</button>
}
```

函数组件更受欢迎，是因为：

- 没有 `this` 绑定问题
- 相关逻辑可以放在一起，而不是拆进 `componentDidMount`、`componentDidUpdate`、`componentWillUnmount`
- 自定义 Hook 复用状态逻辑更自然
- 更容易配合 TypeScript 做 props 推导

生命周期对照：

- 挂载后做事：`componentDidMount` 对应 `useEffect(..., [])`
- 更新后做事：`componentDidUpdate` 对应有依赖的 `useEffect`
- 卸载清理：`componentWillUnmount` 对应 effect 的 cleanup
- 派生状态：优先在渲染时计算，不要滥用 `getDerivedStateFromProps`

类组件的 `setState` 会浅合并对象，函数组件的 `useState` 是整份替换。旧代码迁移时，这一点经常漏。

逻辑复用的演进：

- 早期常用 mixin，后来不推荐
- 然后是高阶组件、render props
- 现在优先自定义 Hook

```jsx
function useWindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth)

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return width
}
```

调用方写 `const width = useWindowWidth()`，来源清楚，也不会多套一层组件。

函数组件的心智模型是：每次渲染都是一次独立执行，`count` 是这次的快照。类组件方法里读 `this.state.count`，拿到的通常是最新值。所以函数组件里更容易遇到过期闭包，需要函数式更新或把值放进依赖。

类组件仍然存在的理由：

- 错误边界
- 大量未迁移的旧代码
- 少数依赖实例方法的第三方封装

新功能默认写函数组件。面试时不要把类组件说成已经不能用，而是说明新代码为什么优先 Hooks。

面试收束：先对比 this/生命周期和 Hooks，再讲逻辑复用从 mixin、HOC 走到自定义 Hook。补上错误边界仍依赖 class，以及函数组件的渲染快照模型。
