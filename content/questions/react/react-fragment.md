---
id: react-fragment
title: Fragment 是做什么的？
category: React
difficulty: easy
tags:
  - Fragment
  - 基础
question: 请说明 React Fragment 解决什么问题。短语法和显式 Fragment 有什么差别？列表、表格和 key 分别要注意什么？
answerFocus: Fragment 让组件返回多个相邻元素，又不必额外包一层真实 DOM。这样能少一些无意义节点，避免破坏表格、flex 或 grid 结构。短语法 <>...</> 更常见，需要写 key 或其它属性时，要用显式的 Fragment。Fragment 不负责样式，也不产生额外 DOM，不能在上面绑 ref。列表渲染一组节点时，key 要写在 Fragment 上。它解决的是返回结构和 DOM 层级问题，不是状态管理问题。
followUps:
  - question: <>...</> 和 <Fragment> 有什么差别？
    answer: 短语法更常见，也更简洁。需要写 key 时，要用显式的 Fragment，因为短语法不能带属性。除此之外，两者都不会生成真实 DOM 节点。
  - question: 为什么不总是包一个 div？
    answer: 多余 div 可能破坏 flex、grid 或表格结构，也会让 DOM 更难读。Fragment 能返回多个节点，同时保持原来的层级关系。只有确实需要一个容器来挂样式、事件或 ref 时，才包真实元素。
  - question: Fragment 上能写 className 或 ref 吗？
    answer: 不能。Fragment 不渲染真实节点，所以没有 DOM 可以挂 class、事件或 ref。如果需要这些能力，就包一层真实元素，或者把样式和事件下放到子节点。
---

React 组件需要返回一棵可以描述界面的树。早期要求只能有一个根节点，于是很多人随手包一层 `div`。Fragment 提供了一个不渲染真实标签的容器。

```jsx
function Header() {
  return (
    <>
      <h1>题库</h1>
      <p>选择分类后开始练习</p>
    </>
  )
}
```

编译后，这两个节点会直接挂到父级下面，不会多出一个包裹元素。

适合这些情况：

- 返回标题和段落，但不想多包一层
- 表格里返回多个单元格
- 列表渲染时一组节点需要 `key`
- flex / grid 子项必须是直接子节点

表格是最典型的例子：

```jsx
function Row({ term, desc }) {
  return (
    <>
      <td>{term}</td>
      <td>{desc}</td>
    </>
  )
}

function Table({ items }) {
  return (
    <table>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <Row term={item.term} desc={item.desc} />
          </tr>
        ))}
      </tbody>
    </table>
  )
}
```

如果 `Row` 外面再包 `div`，`tr` 里就会出现非法结构。Fragment 让 `td` 仍然直接待在 `tr` 下。

列表里一组节点也要用显式 Fragment 写 `key`：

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

短语法 `<></>` 不能写 `key`。没有 `key` 时，React 仍可能警告列表项缺少身份。

Fragment 不是万能容器：

- 不能写 `className`、`style`、事件
- 不能挂 `ref`
- 开发者工具里能看到它，但页面 DOM 里没有对应节点

如果只是为了挂点击事件或布局，就应该用真实元素。Fragment 只解决“多个节点一起返回”。

和 Vue 3 的多根节点类似，都是为了少包无意义的父节点。React 在 16.2 引入 Fragment，在此之前只能包真实元素，或者返回数组。返回数组时，每一项仍然需要 `key`。

面试收束：先讲 Fragment 不产生额外 DOM，再给表格和列表 `key` 的例子。说明短语法不能写属性，以及需要样式或 ref 时仍要真实节点。
