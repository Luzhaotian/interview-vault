---
id: eng-hydrate
title: SSR 水合失败常见原因有哪些？
category: 前端工程化
difficulty: hard
tags:
  - SSR
  - 水合
question: 请说明 hydration mismatch 是什么，以及前端工程上怎么减少这类问题。
answerFocus: 水合要求客户端第一次渲染结果和服务端 HTML 一致。时间、随机数、本地存储、非法 HTML 嵌套、浏览器插件改 DOM，都会造成不匹配。应把仅客户端可知的内容放到挂载之后再渲染。
followUps:
  - question: 水合失败时用户会看到什么？
    answer: 常见是页面看起来出来了，但点击没反应、状态错乱，或控制台报 hydration mismatch。严重时局部会退回客户端重渲染。
  - question: 为什么服务端要保证 HTML 合法嵌套？
    answer: 浏览器会自动纠正非法嵌套，纠正后的 DOM 可能和服务端字符串不一致。水合时 React/Vue 按原结构比对，就会对不上。
---

水合时，React 或 Vue 会拿客户端虚拟树去对服务端已经生成的 DOM。对不上就会警告，严重时整段重绘，首屏闪烁，事件也可能丢。

常见原因：

- 服务端和客户端用了不同的时间、语言或随机值
- 直接读了 `window`、`localStorage`
- `p` 里套了 `div` 这类非法 HTML，浏览器会自动纠正结构
- 插件或扩展改了服务端返回的节点

工程上要保证首屏数据同源，客户端专有逻辑延后到 mounted / effect。对必须不一致的节点，可以用明确的客户端渲染边界，而不是让整页水合失败。
