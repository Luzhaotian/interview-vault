---
id: react-jsx
title: JSX 是什么？
category: React
difficulty: easy
tags:
  - JSX
  - 基础
question: 请说明 JSX 和 HTML 的差别，以及它最终会变成什么。条件渲染、列表渲染、表达式嵌入分别要注意什么？
answerFocus: JSX 是 JavaScript 的语法扩展，用来描述 UI。它会被编译成 React 元素创建调用，结果是描述界面的普通对象。属性要用驼峰，class 要写成 className，事件写成 onClick，并且只能有一个父节点或 Fragment。JSX 里用花括号嵌入表达式，不能直接写 if 语句。条件渲染常用 &&、三元或提前返回，注意 0 && 节点会把 0 渲染出来。列表渲染要提供稳定 key。浏览器不能直接跑 JSX，需要编译工具处理。
followUps:
  - question: 为什么列表渲染要写 key？
    answer: key 帮助 React 识别列表项身份，从而复用或移动已有节点。没有稳定 key，插入或排序时容易复用错状态。key 写在 map 返回的最外层节点上，并且只需要在兄弟之间唯一。
  - question: JSX 里怎么写条件渲染？
    answer: 常用 &&、三元表达式或提前返回。注意 && 左侧如果是 0，可能会把 0 渲染出来。数字条件要先转成布尔值，或者改用三元表达式。复杂分支更适合提前 return，不要把多层三元堆在一起。
  - question: JSX 和 HTML 最容易写错的地方有哪些？
    answer: class 要写成 className，for 要写成 htmlFor，事件用驼峰的 onClick。标签必须闭合，style 接收对象而不是字符串。自定义组件名要大写开头，否则会被当成普通 HTML 标签。
---

JSX 不是模板引擎，它就是 JS 的语法扩展。浏览器不能直接跑，需要 Babel、SWC 或 TypeScript 先编译。

```jsx
const element = <h1 className="title">题库</h1>
```

现代编译结果通常类似：

```js
const element = jsx('h1', { className: 'title', children: '题库' })
```

得到的是描述 UI 的普通对象，不是真实 DOM。React 再根据这些对象去创建或更新节点。

和 HTML 的常见差别：

- `class` 写成 `className`
- `for` 写成 `htmlFor`
- 事件写成 `onClick`、`onChange`
- 样式 `style` 接收对象：`style={{ fontSize: 14 }}`
- 必须闭合标签，比如 `<img />`
- 用 `{}` 嵌入表达式
- 组件名必须大写开头

```jsx
function Welcome({ name, unread }) {
  return (
    <section>
      <h1>你好，{name}</h1>
      {unread > 0 ? <p>有 {unread} 条未读</p> : null}
    </section>
  )
}
```

花括号里只能放表达式，不能直接放 `if`、`for`。条件渲染的常见写法：

```jsx
{
  open && <Answer />
}
{
  status === 'error' ? <Error /> : <Content />
}
if (!ready) return null
```

`&&` 有一个经典坑：

```jsx
{
  list.length && <List items={list} />
}
```

当 `list.length` 是 `0` 时，界面上可能直接渲染出 `0`。应写成 `list.length > 0 && <List />`，或用三元返回 `null`。

列表渲染：

```jsx
{
  items.map((item) => <QuestionCard key={item.id} title={item.title} />)
}
```

`key` 帮助 React 识别身份。不要用随机数，也不要在会重排的列表里用下标。

只能返回一个根节点。需要并列多个节点时，用 Fragment：

```jsx
return (
  <>
    <Header />
    <Main />
  </>
)
```

JSX 可以防止一部分 XSS，因为它默认会转义文本内容。但如果使用 `dangerouslySetInnerHTML`，就要自己保证内容安全。

注释写成 `{/* 注释 */}`。属性里的布尔值可以简写：`<input disabled />` 等于 `disabled={true}`。

面试收束：先说明 JSX 会编译成元素创建调用，再列出和 HTML 的差别。补上条件渲染的 `0` 陷阱和列表 `key`。强调它最终是描述 UI 的对象，不是浏览器原生语法。
