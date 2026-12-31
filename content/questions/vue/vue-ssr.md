---
id: vue-ssr
title: Vue 做 SSR 要注意什么？
category: Vue
difficulty: hard
tags:
  - SSR
  - 水合
question: 请说明 Vue SSR 的基本流程，以及水合失败、跨请求状态污染这些常见问题。
answerFocus: SSR 先在服务器把组件渲染成 HTML，浏览器再用水合接管交互。要注意服务端和客户端首屏输出一致，每个请求使用独立应用实例，避免把用户状态写进单例。
followUps:
  - question: 哪些生命周期在服务端不会执行？
    answer: onMounted、onUpdated、onUnmounted 这些依赖浏览器 DOM 的钩子不会在服务端跑。服务端主要做数据准备和渲染字符串。
  - question: 客户端专有 API 应该放在哪里？
    answer: 放在 onMounted 或明确的客户端分支里，比如 window、document、localStorage。不要在 setup 顶层直接访问，否则 SSR 会报错或水合不一致。
---

SSR 的目标是更快给出可看的首屏，并改善部分抓取场景。流程通常是：

1. 服务器创建应用并渲染 HTML
2. 浏览器展示这份 HTML
3. 客户端 JS 加载后做 hydration，绑定事件

水合要求两边第一次渲染结果一致。服务端没有 `window`、`document`，随机数、时间、本地存储都容易造成不一致。这些逻辑放到 `onMounted` 或客户端分支。

每个请求都要新建 app、router、store。如果把用户信息写进模块级单例，请求之间会串数据。`onMounted`、`onUpdated` 这类依赖 DOM 的钩子只在客户端执行。
