---
id: react-synthetic-event
title: React 合成事件是什么？
category: React
hot: true
difficulty: medium
tags:
  - 事件
  - 合成事件
  - 事件委托
question: 请说明 React 为什么要封装合成事件，以及它和原生事件在监听位置、冒泡上有何不同。React 17 前后事件委托挂在哪里？stopPropagation 和原生监听混用时要注意什么？
answerFocus: 合成事件是 React 对原生事件的统一封装，用来抹平浏览器差异，并把事件接入 React 的更新流程。React 17 起，委托监听挂在应用根节点上，不再挂在 document。事件仍按 React 树冒泡，包括 Portal 里的节点。e.stopPropagation 能阻止 React 合成事件继续传播，但不一定拦住直接绑在节点或 window 上的原生监听。事件对象在 React 17 之后不再复用池化，异步里也可以继续访问。和原生事件混用时，要分清两套系统，不要假设执行顺序永远一致。
followUps:
  - question: e.stopPropagation 能阻止原生监听吗？
    answer: 它能阻止 React 合成事件继续传播，但不一定等于拦住所有原生监听，尤其是直接绑在节点或 window 上的监听。要分清事件系统边界。如果必须同时拦住原生监听，需要再调用 nativeEvent 上的对应方法，并理解两者时机。
  - question: React 事件和原生事件谁先执行？
    answer: 取决于监听挂在哪、处于捕获还是冒泡。不能简单记成永远谁先谁后，要以实际绑定位置为准。React 17 之后委托在根节点，原生如果绑在 document 或 window，顺序会和旧版本不同。
  - question: 为什么 Portal 里的事件还能冒泡到逻辑父组件？
    answer: React 的冒泡按组件树走，不按真实 DOM 树走。Portal 把 DOM 挂到别处，但组件关系还在原来的父级下面，所以合成事件仍可能冒泡到逻辑父组件。这和原生事件按 DOM 冒泡不是同一条路径。
---

React 不会把 `onClick` 直接绑到每个 DOM 节点上，而是用合成事件统一处理：

- 对外提供接近标准的事件对象
- 把事件纳入 React 的批量更新
- 按 React 组件树决定冒泡路径
- 抹平一部分浏览器差异

```jsx
function Button() {
  function handleClick(event) {
    event.preventDefault()
    event.stopPropagation()
    console.log(event.nativeEvent)
  }

  return <button onClick={handleClick}>保存</button>
}
```

`event` 是合成事件，`event.nativeEvent` 才是浏览器原生事件。`preventDefault`、`stopPropagation` 在合成事件上调用。

事件委托的位置有版本差异：

- React 16 及以前：委托监听挂在 `document`
- React 17 起：委托监听挂在应用根节点，比如 `root`

这样多个 React 版本或局部挂载时，不容易互相干扰。也解释了为什么有些旧文章里的“React 事件都在 document 上”已经过时。

冒泡路径按 React 树，而不是真实 DOM 树：

```jsx
function Parent() {
  return (
    <div onClick={() => console.log('parent')}>
      {createPortal(<button onClick={() => console.log('child')}>点我</button>, document.body)}
    </div>
  )
}
```

按钮的 DOM 在 `body` 下，但 React 仍认为它是 `Parent` 的子节点，所以点击后 `parent` 仍可能被打印。这是 Portal 场景里最常见的事件题。

和原生监听混用时要小心：

```jsx
useEffect(() => {
  function onDocClick() {
    console.log('document')
  }
  document.addEventListener('click', onDocClick)
  return () => document.removeEventListener('click', onDocClick)
}, [])
```

React 17 之后，根节点上的委托和 `document` 上的原生监听不是同一层。`e.stopPropagation()` 拦住的是 React 树里的继续传播，不一定能阻止已经绑在 `document` 上的原生回调。做“点击外部关闭”时，更稳的是在原生监听里判断 `event.target` 是否落在容器内。

React 16 及以前，合成事件会被池化，异步回调里再访问 `event` 可能已经失效，需要 `event.persist()`。React 17 去掉了池化，这个坑基本消失。面试时如果被问到版本，可以补这一句。

捕获阶段用 `onClickCapture`。大多数业务只需要冒泡阶段的 `onClick`。不要在渲染时写 `onClick={handleClick()}`，那会在渲染阶段立刻执行。

React 事件名是驼峰，处理函数接收合成事件。需要传参时写成 `onClick={() => remove(id)}`，保证点击后才调用。

面试收束：先讲合成事件是委托封装，再说明 React 17 把监听从 document 改到根节点。补上 Portal 按组件树冒泡，以及和原生监听混用时 `stopPropagation` 的边界。
