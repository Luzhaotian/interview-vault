---
id: react-error-boundary
title: 错误边界能捕获哪些错误？
category: React
hot: true
difficulty: medium
tags:
  - 错误边界
  - 异常
question: 请说明 React 错误边界的作用和限制，以及函数组件里通常怎么做。为什么错误边界必须是 class 组件？事件处理和异步错误为什么捕不到？
answerFocus: 错误边界捕获子树渲染期错误，展示降级 UI，避免整页白屏。它捕不到事件处理、异步回调、服务端渲染中的部分错误，以及边界自己抛出的错误。这些仍要靠 try/catch 或全局监控。捕获渲染错误依赖 getDerivedStateFromError 和 componentDidCatch，这些目前仍是 class 生命周期，函数组件还没有等价的官方 Hook。业务里常用现成库封装。出错后最好提供重试，并在路由变化时重置状态，避免用户卡在错误页。错误边界应该按页面或模块隔离，不要只在根上放一个。
followUps:
  - question: 为什么错误边界必须是 class 组件？
    answer: 捕获渲染错误依赖 getDerivedStateFromError 和 componentDidCatch，这些目前仍是 class 生命周期。函数组件还没有等价的官方 Hook。业务里通常自己包一层 class，或使用 react-error-boundary 这类库。
  - question: 路由切换后如何重置错误状态？
    answer: 给错误边界一个随路由变化的 key，或在路由变化时主动清掉错误状态。否则用户离开出错页后，边界可能仍停在失败界面。重试时也可以重置 state，让子树重新渲染。
  - question: 事件处理函数里的错误该怎么处理？
    answer: 错误边界捕不到事件里的异常，需要自己 try/catch，再决定提示用户还是上报。异步请求失败也不要指望边界自动接住。可以把失败收成组件状态，渲染错误提示，而不是让异常继续往上冒。
---

错误边界通过 class 组件的两个 API 接住子组件渲染错误，然后渲染备用界面。适合按页面或按模块隔离故障，避免一个卡片渲染失败导致整页白屏。

```jsx
class ErrorBoundary extends React.Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    reportError(error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <div>
          <p>这块内容加载失败</p>
          <button onClick={() => this.setState({ error: null })}>重试</button>
        </div>
      )
    }
    return this.props.children
  }
}
```

`getDerivedStateFromError` 用来切换到降级 UI，`componentDidCatch` 用来打日志、上报。前者在渲染阶段调用，必须是纯的；后者可以做副作用。

它能捕获的是子树在渲染、生命周期、构造函数里抛出的错误。它捕获不到：

- 事件处理函数里的错误
- `setTimeout`、Promise 回调里的错误
- 服务端渲染中的部分错误
- 错误边界自己抛出的错误

```jsx
function SaveButton() {
  function handleClick() {
    throw new Error('save failed')
  }
  return <button onClick={handleClick}>保存</button>
}
```

这个错误发生在点击事件里，不会落到错误边界。应该 `try/catch`，或者把失败收成状态：

```jsx
function SaveButton() {
  const [error, setError] = useState(null)

  async function handleClick() {
    try {
      await save()
    } catch (err) {
      setError(err)
    }
  }

  if (error) return <p>保存失败</p>
  return <button onClick={handleClick}>保存</button>
}
```

为什么还是 class：React 目前没有官方的 `useErrorBoundary`。函数组件可以渲染，但“接住子树渲染错误并切换状态”这件事仍靠 class 生命周期。业务里常用 `react-error-boundary`，自己少写样板。

放置位置：

- 根节点放一个兜底，避免整站白屏
- 路由页、复杂面板再各放一层，故障隔离更细
- 不要指望一个边界处理所有异步失败

路由切换后重置：

```jsx
<ErrorBoundary key={location.pathname}>
  <Outlet />
</ErrorBoundary>
```

否则用户从出错页跳走，边界可能还停在降级 UI。重试按钮则清掉内部 `error` 状态，让子树重新渲染。如果根因没消失，重试还会再失败，这时要配合上报和提示。

开发环境里，错误边界接住错误后，React 仍可能把错误打到控制台，方便调试。生产环境则主要展示降级 UI。

面试收束：先讲错误边界隔离渲染故障，再列它捕不到的错误类型。说明必须用 class，以及路由切换时如何重置。能区分渲染错误和事件错误的处理方式，这题就完整了。
