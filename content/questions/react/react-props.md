---
id: react-props
title: props 是什么？
category: React
difficulty: easy
tags:
  - props
  - 单向数据流
  - 基础
question: 请说明 React 里 props 的作用，以及为什么不要直接修改 props。props 和 state 有什么不同？children、默认值和只读约束分别要注意什么？
answerFocus: props 是父组件传给子组件的输入，子组件应读取 props，不应直接改它。需要变化时，由持有状态的父组件更新后再传下来。这就是单向数据流：数据往下传，事件往上传。props 和 state 都能驱动界面，但来源不同：props 来自外部，state 由组件自己维护。React 把 props 当成只读，直接修改既不会按预期更新，也会让数据来源变乱。根据 props 算出的展示值直接计算即可，不要先复制进 state。children 也是一种 props，用来接收父组件塞进来的内容。
followUps:
  - question: 子组件想通知父组件，该怎么办？
    answer: 父组件把回调函数当 props 传下来，子组件在事件里调用它。子组件不直接改父组件状态，只负责发出通知。这和 Vue 里子组件 emit 的思路类似。
  - question: props 和 state 有什么不同？
    answer: props 来自外部，由父组件决定；state 由组件自己维护。界面变化通常来自这两者之一。props 变了，组件会重新渲染；state 更新后，组件也会重新渲染。
  - question: 为什么不建议把 props 同步进 state？
    answer: 本地副本容易和 props 脱节。父组件后来更新了 props，state 如果没有跟上，界面就会显示旧值。只有明确要做可编辑草稿时，才复制一份，并且要在 props 变化或重新打开时重置。
---

可以把 props 理解成函数参数。父组件决定传什么，子组件按这些输入渲染。

```jsx
function QuestionCard({ title, difficulty, onSelect }) {
  return (
    <article onClick={onSelect}>
      <h3>{title}</h3>
      <p>{difficulty}</p>
    </article>
  )
}

function Page() {
  return (
    <QuestionCard title="什么是闭包？" difficulty="medium" onSelect={() => console.log('select')} />
  )
}
```

卡片负责展示，不负责偷偷改父组件的数据。用户点了卡片，它调用 `onSelect`，由父组件决定接下来做什么。

React 强调单向数据流：

- 数据往下传：父组件通过 props 把值交给子组件
- 事件往上传：子组件通过回调通知父组件
- 修改发生在持有这份数据的地方

直接改 props 是错的：

```jsx
function Bad({ user }) {
  user.name = 'Lin'
  return <p>{user.name}</p>
}
```

对象是引用传递，这样改可能连父组件的数据一起改掉，但 React 不会因此按你的预期走完整更新流程。数据来源也会变乱。需要改时，通知父组件去改。

props 和 state 的差别：

- props：外部输入，当前组件不能自己改
- state：内部记忆，当前组件通过 setter 更新

两者变了都会触发重新渲染。很多展示组件甚至没有自己的 state，只根据 props 渲染，这样更容易复用。

`children` 也是 props：

```jsx
function Card({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

;<Card title="说明">
  <p>这里是正文</p>
</Card>
```

父组件塞在标签中间的内容，会通过 `children` 传进来。这和 Vue 的默认插槽很像。

默认值可以写在解构里：

```jsx
function Button({ type = 'button', children }) {
  return <button type={type}>{children}</button>
}
```

TypeScript 项目里，props 类型应该写清楚。可选字段要处理缺席，不要假设调用方永远传齐。

根据 props 派生展示值：

```jsx
function Price({ value }) {
  const label = `${value.toFixed(2)} 元`
  return <span>{label}</span>
}
```

不要写成 `const [label, setLabel] = useState(...)` 再在 effect 里同步。props 一变，这次渲染直接算出新值即可。

面试收束：先讲 props 是只读输入，再说明单向数据流和回调上传。对比 props 与 state，并提醒不要把 props 复制进 state。
