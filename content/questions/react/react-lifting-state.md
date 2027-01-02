---
id: react-lifting-state
title: 什么是状态提升？
category: React
difficulty: easy
tags:
  - 状态提升
  - 组件通信
question: 请说明什么时候要把状态提升到共同父组件。状态提升、Context 和状态下沉分别怎么选？提升之后如何避免无关组件一起重渲染？
answerFocus: 多个组件要共享同一份会变化的数据时，把状态放到最近的共同父组件，再通过 props 下发，用回调通知更新。这样数据只有一个来源，兄弟组件不会各存一份导致不同步。只有两三个相邻组件共享时，提升更直接。层级很深、很多节点都要读同一份数据时，再考虑 Context。只服务于单个组件的输入值、展开状态，留在本地更简单，这叫状态下沉。提升不是把所有状态都放到顶层。共享范围、更新频率和渲染成本要一起看。
followUps:
  - question: 状态提升和 Context 怎么选？
    answer: 只有两三个相邻组件共享时，提升更直接，数据流也更明显。层级很深、很多节点都要读同一份相对稳定的数据时，再考虑 Context。不要为了少写几层 props，就把局部状态也塞进 Context。
  - question: 所有状态都该提升到顶层吗？
    answer: 不该。只服务于单个组件的输入值、展开状态，留在本地更简单。放得太高，无关组件也会跟着重渲染，状态来源也会变得难找。先看谁真正需要这份数据，再决定放哪。
  - question: 提升状态后，子组件怎么修改这份数据？
    answer: 父组件把当前值和更新回调一起传下去。子组件不直接改 props，而是在事件里调用回调。父组件收到通知后更新自己的 state，再把新值传下来。
---

如果两个兄弟组件都要显示并修改同一个值，各自保存一份就会不同步。这时把状态放到它们的父组件：

- 父组件持有 state
- 子组件通过 props 读取
- 子组件通过回调请求更新

```jsx
function FilterPage() {
  const [keyword, setKeyword] = useState('')

  return (
    <>
      <SearchBox keyword={keyword} onKeywordChange={setKeyword} />
      <QuestionList keyword={keyword} />
    </>
  )
}

function SearchBox({ keyword, onKeywordChange }) {
  return <input value={keyword} onChange={(event) => onKeywordChange(event.target.value)} />
}

function QuestionList({ keyword }) {
  const items = useMemo(() => questions.filter((item) => item.title.includes(keyword)), [keyword])
  return items.map((item) => <p key={item.id}>{item.title}</p>)
}
```

`SearchBox` 不再自己保存最终关键字，它只负责把输入通知给父组件。`QuestionList` 只负责按关键字展示。数据来源只有 `FilterPage` 一份。

这就是状态提升。它解决的是“谁拥有这份会变的数据”。

怎么判断该不该提升：

- 只有一个组件用：留在本地
- 兄弟组件要同步：提升到共同父组件
- 很多深层组件都要读，而且层级已经很深：考虑 Context
- 跨页面共享：考虑路由状态或状态库

不要把所有状态都提升到 `App`。输入框草稿、某一行的展开开关，放在顶层会让整页跟着每次按键重渲染，也让状态来源变得难找。

提升之后如果渲染成本变高，可以：

- 把不依赖这份状态的子树拆出去
- 让状态尽量靠近真正使用它的地方，而不是无脑放到最顶层
- 必要时再给昂贵子组件加 `memo`

受控输入是状态提升的常见形态。输入框的值由父组件 state 驱动，子组件通过 `onChange` 请求更新。这样校验、禁用提交、和列表联动都更容易做。

状态提升和 Vue 里的“状态放到共同父组件”是同一思路。面试时先举兄弟组件不同步的例子，再讲提升后的单向数据流。

面试收束：先说明为什么兄弟组件不能各存一份，再写父组件持有状态、子组件读写分离。给出和 Context、状态下沉的选择标准，并提醒不要把所有状态都放到顶层。
