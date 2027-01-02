---
id: browser-dom
title: DOM 是什么？
category: 浏览器与网络
difficulty: easy
tags:
  - DOM
  - 浏览器
question: 请说明 DOM 是什么，它和 HTML 源码、BOM 有什么区别，以及操作 DOM 为什么通常比改数据更贵。
answerFocus: DOM 是浏览器把 HTML 解析后得到的文档对象模型，页面结构变成可读写的节点树。HTML 是源码文本，DOM 是运行时对象。BOM 是浏览器窗口相关对象，比如 window、location、history。频繁改 DOM 可能触发样式计算、回流和重绘，所以框架常用虚拟 DOM 或批量更新来减少直接操作。
followUps:
  - question: DOM 和 HTML 一定一一对应吗？
    answer: 不一定。浏览器会纠正不规范标签，脚本也可以增删节点。开发者工具里看到的是当前 DOM，不一定等于最初下载的 HTML 文本。
  - question: 为什么说操作 DOM 贵？
    answer: 改节点不只是改内存对象，还可能让浏览器重新算样式、布局和绘制。读写交错时还可能强制同步布局。真正贵的是后续渲染，不是那一行 JS API 本身。
  - question: NodeList 和数组有什么区别？
    answer: querySelectorAll 返回的是静态 NodeList，getElementsByTagName 返回的是动态集合。它们都能遍历，但不一定有完整数组方法。需要 map 时先 Array.from。
---

HTML 下载下来只是文本。浏览器解析后，会生成一棵节点树，这就是 DOM。JS 通过 `document` 访问这棵树：查节点、改属性、绑事件、增删元素。

DOM 和 BOM：

- DOM：文档，页面内容
- BOM：浏览器窗口，`window`、`location`、`navigator`、`history`、`screen`

常用操作：

```js
const title = document.querySelector('h1')
title.textContent = '题库'
title.classList.add('ready')
```

节点类型包括元素、文本、注释、文档本身。事件也挂在节点上。

为什么框架不鼓励到处手改 DOM：

- 状态和界面容易不同步
- 多次零散更新会放大渲染成本
- 组件卸载后如果忘了清监听，容易泄漏

面试时把“HTML 是文本，DOM 是对象树”说清，再补操作 DOM 的性能成本和事件模型，就比只背定义完整。
