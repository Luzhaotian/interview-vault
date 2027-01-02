---
id: browser-event
title: 事件捕获、冒泡和委托是什么？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - 事件
  - 委托
question: 请说明 DOM 事件流的三个阶段，事件委托的实现和好处，以及 stopPropagation、stopImmediatePropagation、preventDefault 的区别。
answerFocus: 事件先从 window 捕获到目标，再从目标冒泡回去。默认监听发生在冒泡阶段。委托把监听放在父元素上，利用冒泡统一处理子元素，适合列表动态增删。stopPropagation 阻止继续传播，stopImmediatePropagation 还会阻止同一元素上后续监听器，preventDefault 阻止默认行为。focus、blur 默认不冒泡，可用 focusin、focusout 或捕获。
followUps:
  - question: stopPropagation 和 preventDefault 有什么区别？
    answer: stopPropagation 阻止事件继续往捕获或冒泡路径传播。preventDefault 阻止浏览器默认行为，比如链接跳转、表单提交、勾选。两者互不替代，阻止冒泡也不会自动阻止跳转。
  - question: 哪些事件不会冒泡？
    answer: 常见的有 focus、blur、mouseenter、mouseleave，以及部分媒体和资源事件。它们可以用捕获阶段监听，焦点类也可以改用会冒泡的 focusin、focusout。
  - question: 事件委托时怎么判断真正点到的元素？
    answer: 用 event.target 找实际触发节点，再用 closest 找到匹配选择器的祖先。不要只看 currentTarget，因为它是绑定监听的那个父元素。
---

DOM 事件流分三个阶段：

1. 捕获：从 `window` 向下传到目标
2. 目标：到达实际触发元素
3. 冒泡：再从目标传回 `window`

```js
parent.addEventListener('click', onParent, true) // 捕获
parent.addEventListener('click', onParent) // 冒泡，默认
```

事件委托：

```js
list.addEventListener('click', (event) => {
  const item = event.target.closest('[data-id]')
  if (!item || !list.contains(item)) return
  open(item.dataset.id)
})
```

好处：

- 父元素只绑一次
- 新插入的子节点也能响应
- 节点很多时更省内存

注意：

- `event.target` 是实际点到的节点，可能是按钮里的图标
- 有些事件不冒泡，委托会失效
- 子元素 `stopPropagation` 后，父元素委托收不到
- 捕获阶段也能委托，但默认仍用冒泡更常见

三个停止方法：

- `preventDefault`：不阻止传播，只阻止默认行为
- `stopPropagation`：事件不再往下或往上走，但同一元素上已绑定的其它监听仍会执行
- `stopImmediatePropagation`：同一元素上后面的监听也不执行

面试时用列表示例讲委托，并当场区分“阻止冒泡”和“阻止跳转”，基本就能过这一题。
