---
id: react-list-key
title: 列表渲染为什么需要 key？
category: React
hot: true
difficulty: medium
tags:
  - key
  - 列表
  - 调和
question: React 列表里的 key 有什么用？为什么不建议用数组下标当 key？key 变化时组件会发生什么？没有合适 id 时怎么办？
answerFocus: key 帮助 React 在同层比较时识别哪些节点可以复用、哪些需要移动或重建。稳定且唯一的 key 能让插入、排序、删除时状态不串位。数组下标在顺序变化时会错配组件状态，输入框内容和勾选状态可能跑到别的行上。key 变化时，React 会把它当成新节点，卸载旧组件再挂载新组件，内部 state 也会重置。key 只需要在兄弟节点之间唯一，不必全局唯一。没有业务 id 时，用稳定字段组合，不要用随机数。只有静态且永不重排的列表，才勉强能用下标。
followUps:
  - question: key 变化时组件会发生什么？
    answer: React 会把它当成新节点，卸载旧组件再挂载新组件，内部 state 也会重置。有时这正是你想要的，比如切换不同用户时强制清空表单。不要为了重置状态而给稳定列表每次都换随机 key。
  - question: 没有合适 id 时怎么办？
    answer: 可以用稳定的业务字段组合出 key。不要用随机数，也不要在渲染时临时生成。只有静态且永不重排、也没有内部状态的列表，才勉强能用下标。
  - question: key 能当 props 传给组件吗？
    answer: 不能。key 是给 React 识别身份用的，不会作为 props 传进组件。组件如果需要这个 id，要另外显式传入。同样，index 当 key 时，组件内部也拿不到这个 key。
---

Diff 同层节点时，React 靠 `key` 判断元素身份。`key` 相同就倾向于复用，不同就销毁重建。没有稳定 `key` 时，React 只能按位置去对，列表一重排就容易复用错状态。

```jsx
function TodoList({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>
          <input defaultValue={item.title} />
        </li>
      ))}
    </ul>
  )
}
```

用户在第一行输入了内容，然后在列表头部插入一项。原来的第一项变成第二项，但下标 `0` 的那个输入框还在。输入内容会留在第一行，看起来就像状态跑到了新数据上。组件内部的 `useState`、未受控输入都会一起错位。

改成稳定 id：

```jsx
{
  items.map((item) => (
    <li key={item.id}>
      <input defaultValue={item.title} />
    </li>
  ))
}
```

插入新数据时，React 能识别原来的节点还在，只是位置变了，于是移动或复用对应实例，而不是按位置重填。

`key` 还可以强制重置组件：

```jsx
<UserForm key={userId} userId={userId} />
```

`userId` 一变，旧表单卸载，新表单挂载，避免上一个用户的草稿留下来。这是有意利用“key 变化就重建”。反过来，如果列表每次渲染都 `key={Math.random()}`，整表会反复销毁创建，输入焦点和状态都会丢。

选择 `key` 的原则：

- 兄弟节点之间唯一即可
- 用数据自带的稳定 id
- 不要用会随排序变化的下标
- 不要用随机数
- `key` 写在 `map` 返回的最外层元素或组件上

片段列表要写显式 `Fragment`：

```jsx
{
  items.map((item) => (
    <Fragment key={item.id}>
      <dt>{item.term}</dt>
      <dd>{item.desc}</dd>
    </Fragment>
  ))
}
```

短语法 `<></>` 不能写 `key`。

`key` 不会传进组件：

```jsx
function Row({ item }) {
  // 这里拿不到 key，需要的话把 item.id 当 props 再传一次
}
```

和 Vue 的 `key` 很像，都是为了给节点身份。React 的协调过程同样是同层比较，不会跨层移动。跨层结构变化时，整棵子树通常会重建。

面试收束：用插入列表导致输入框错位的例子说明 key 的意义。强调稳定业务 id，不要用 index 和随机数。能解释 key 变化会卸载重建，以及 key 不会变成 props，这题就完整了。
