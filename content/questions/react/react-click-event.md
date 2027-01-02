---
id: react-click-event
title: React 里如何处理点击事件？
category: React
difficulty: easy
tags:
  - 事件
  - 基础
question: 请说明 React 绑定点击事件的基本写法，以及为什么要把处理函数传进去，而不是直接调用。传参、阻止默认行为、阻止冒泡分别怎么写？
answerFocus: React 用驼峰事件名，例如 onClick={handleClick}。要把函数本身交给 React，点击时再执行。如果写成 onClick={handleClick()}，渲染时就会立刻调用。需要传参时，再用箭头函数包一层，或先做成接收 id 的函数。事件对象会传给处理函数，可以调用 preventDefault 和 stopPropagation。不要在渲染阶段调用会更新状态的函数，否则容易造成死循环。类组件还要注意 this 绑定，函数组件没有这个问题。
followUps:
  - question: 为什么不能在渲染时写 onClick={setCount(count + 1)}？
    answer: 这样会在渲染阶段立刻执行更新，容易造成死循环或状态错乱。应写成点击后才调用的函数，比如 onClick={() => setCount(count + 1)}。渲染阶段只负责描述界面，事件处理才负责改状态。
  - question: 需要把当前项的 id 传给点击处理时怎么写？
    answer: 写成 onClick={() => remove(id)}，或先做成接收 id 的函数。关键是点击发生后才执行，而不是渲染时执行。列表里每一项都可以用自己的 id 包一层箭头函数。
  - question: 为什么表单提交常要 preventDefault？
    answer: 浏览器默认会在提交表单时刷新页面。单页应用通常要拦住这个默认行为，改成自己发请求或更新状态。在处理函数里调用 event.preventDefault() 即可。
---

最常见写法：

```jsx
function SaveButton() {
  function handleClick() {
    console.log('save')
  }

  return <button onClick={handleClick}>保存</button>
}
```

注意两点：

- 事件名是 `onClick`，不是 HTML 里的 `onclick`
- 花括号里放的是函数，不是函数的执行结果

如果写成 `onClick={handleClick()}`，组件一渲染就会调用 `handleClick`。正确做法是把函数交出去，等用户点击再运行。

传参时：

```jsx
function QuestionList({ items, onRemove }) {
  return items.map((item) => (
    <button key={item.id} onClick={() => onRemove(item.id)}>
      删除
    </button>
  ))
}
```

`onClick={() => onRemove(item.id)}` 会在每次渲染时创建新函数，但对普通按钮通常没问题。如果这个按钮被 `memo` 包住，并且你在意引用稳定，再考虑 `useCallback`。不要为了少建一个函数，就写成渲染时立刻调用。

事件对象：

```jsx
function SearchForm({ onSearch }) {
  function handleSubmit(event) {
    event.preventDefault()
    onSearch()
  }

  function handleInnerClick(event) {
    event.stopPropagation()
  }

  return (
    <form onSubmit={handleSubmit}>
      <button type="button" onClick={handleInnerClick}>
        内部按钮
      </button>
      <button type="submit">搜索</button>
    </form>
  )
}
```

`preventDefault` 拦住浏览器默认行为，比如链接跳转、表单刷新。`stopPropagation` 拦住 React 树上的继续冒泡。React 会把合成事件对象传给处理函数。

`button` 放在 `form` 里时，默认 `type` 可能是 `submit`。如果这个按钮只是普通点击，不该提交表单，要显式写 `type="button"`。

类组件里，普通方法作为回调时要注意 `this`：

```jsx
class SaveButton extends React.Component {
  handleClick() {
    this.setState({ saved: true })
  }

  render() {
    return <button onClick={this.handleClick.bind(this)}>保存</button>
  }
}
```

更常见的是类属性箭头函数，或在构造函数里 `bind`。函数组件没有这个问题。

不要在渲染过程中调用会 `setState` 的处理函数。那会在渲染阶段再次触发更新，严重时形成循环。事件处理函数才是改状态的地方。

面试收束：先写 `onClick={handleClick}`，再强调不能写成 `handleClick()`。补上传参、`preventDefault`、`type="button"` 和类组件的 `this` 绑定。
