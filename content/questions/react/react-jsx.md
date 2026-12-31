---
id: react-jsx
title: JSX 是什么？
category: React
difficulty: easy
tags:
  - JSX
question: 请说明 JSX 和 HTML 的差别，以及它最终会变成什么。
answerFocus: JSX 是 JavaScript 的语法扩展，用来描述 UI。它会被编译成 React 元素创建调用，属性要用驼峰， class 要写成 className，并且只能有一个父节点或 Fragment。
followUps:
  - question: 为什么列表渲染要包一层 key？
    answer: key 帮助 React 识别列表项身份，从而复用或移动已有节点。没有稳定 key，插入或排序时容易复用错状态。
  - question: JSX 里怎么写条件渲染？
    answer: 常用 &&、三元表达式或提前返回。注意 && 左侧如果是 0，可能会把 0 渲染出来。
---

JSX 不是模板引擎，它就是 JS。浏览器不能直接跑，需要编译。现代写法通常变成 `jsx()` 这类函数调用，结果是描述 UI 的普通对象。

和 HTML 的常见差别：

- `class` 写成 `className`
- 事件写成 `onClick`
- 样式 `style` 接收对象
- 必须闭合标签
- 用 `{}` 嵌入表达式

条件渲染可以用 `&&`、三元，或提前 `return null`。注意 `0 && <Comp />` 会把 `0` 渲染出来，数字条件要先转成布尔值。
