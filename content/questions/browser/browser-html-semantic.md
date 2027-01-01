---
id: browser-html-semantic
title: 什么是语义化 HTML？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - HTML
  - 基础
question: 请说明语义化标签的作用，以及为什么不要到处都用 div。
answerFocus: 语义化是让标签表达内容含义，比如 header、nav、main、button。它对可读性、无障碍和默认键盘交互都有帮助。能用合适标签时，不要全换成无意义容器。
followUps:
  - question: 用 div 加点击事件能代替 button 吗？
    answer: 能做出样子，但默认焦点、键盘回车和辅助技术支持都更差。可点击操作优先用 button。
  - question: 语义化对 SEO 有没有帮助？
    answer: 有一定帮助。更重要的是结构和可访问性，搜索引擎也更容易理解页面主次。
---

常见语义标签：

- `header`、`nav`、`main`、`footer`
- `article`、`section`
- `button`、`label`

它们让人和辅助工具知道“这是导航”“这是主内容”“这是按钮”。div 只是容器，本身没有这些含义。

面试时举一个反例：用 div 模拟按钮，看起来像，用起来不像。
