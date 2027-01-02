---
id: react-state-basic
title: 什么是组件状态？
category: React
difficulty: easy
tags:
  - state
  - 基础
question: 请用简单例子说明 React 组件为什么需要 state。哪些数据该放进 state，哪些不该？状态更新后为什么不能立刻假设页面已经变了？
answerFocus: state 保存会随交互变化、并且要反映到界面上的数据，比如输入框内容、是否展开答案、当前页码。状态变了，React 才知道要重新渲染。普通变量改了，页面不一定更新；不驱动界面的临时值可以放普通变量或 ref。状态应放在真正需要它的组件，或放到共同父组件。能从现有 props 和 state 算出来的值，不要再存一份。状态更新会进入队列并触发后续渲染，不是改完变量就同步改完 DOM。直接修改对象或数组不会被当成有效更新，必须返回新的引用。
followUps:
  - question: 所有变量都要放进 state 吗？
    answer: 不用。不驱动界面的临时值，比如定时器 id、是否已经请求过、DOM 节点，可以放普通变量或 ref。能从现有状态算出来的值，用普通计算即可，不必再存一份。
  - question: 为什么修改 state 后不能立刻假设页面已经变了？
    answer: 因为状态更新会触发后续渲染，不是改完变量就同步改完 DOM。当前这次渲染里读到的仍是旧快照。要在更新后操作 DOM，应等下一次渲染，或放到 effect 里。
  - question: 为什么不要把 props 复制进 state？
    answer: 本地副本和 props 容易不同步。父组件后来更新了 props，本地 state 如果没有跟上，界面就会显示旧数据。只有明确要做可编辑草稿时，才复制一份，并且要处理重置。
---

普通变量改了，页面不一定更新。React 需要一份明确的状态，才能知道什么时候重新计算界面。

```jsx
function Answer() {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <button onClick={() => setOpen((value) => !value)}>{open ? '收起答案' : '显示答案'}</button>
      {open ? <p>这里是答案</p> : null}
    </div>
  )
}
```

`open` 会随点击变化，并且决定界面显示什么，所以它是 state。按钮文字和答案区域都从这份状态算出来。

下面这些也适合放进 state：

- 搜索框里正在输入的词
- 当前选中的分类
- 当前页码
- 请求是否进行中、失败原因

下面这些通常不必放进 state：

- 定时器 id
- DOM 节点
- 渲染过程中的临时计算结果
- 完全由 props 推导出来的展示文案

```jsx
function Title({ first, last }) {
  const fullName = `${first} ${last}`
  return <h1>{fullName}</h1>
}
```

`fullName` 能从 props 算出来，不必再 `useState` 存一份。存了反而要处理同步。

状态应该放在真正需要它的组件。只有一个输入框自己用，就留在本地。两个兄弟组件都要读写同一份值，再提升到共同父组件。放得太高，无关组件也会跟着重渲染。

更新状态必须通过 setter：

```jsx
const [user, setUser] = useState({ name: 'Ada' })

// 错误
user.name = 'Lin'

// 正确
setUser({ ...user, name: 'Lin' })
```

React 靠新引用判断要不要更新。原地修改后，界面可能不动。

`setOpen(true)` 之后立刻读 DOM，往往还是旧界面。因为 React 会先把更新放进队列，等当前事件处理完再渲染。当前函数里的 `open` 仍是这次渲染的快照。

```jsx
function handleClick() {
  setOpen(true)
  console.log(open) // 仍是点击前的值
}
```

面试收束：先用一个开关例子说明 state 驱动界面，再讲什么不该放进 state。强调不要复制 props、不要原地修改，以及更新后当前渲染仍是旧值。
