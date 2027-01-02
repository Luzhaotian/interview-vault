---
id: browser-html-semantic
title: 什么是语义化 HTML？
category: 浏览器与网络
difficulty: easy
tags:
  - HTML
  - 语义化
question: 请说明语义化 HTML 是什么，为什么要用，以及常见标签该怎么选。
answerFocus: 语义化是用合适的标签表达内容含义，而不是全靠 div。它帮助浏览器、搜索引擎和辅助技术理解页面结构，也让代码更好维护。标题用 h1-h6，导航用 nav，主内容用 main，文章用 article，按钮就用 button，不要用 div 模拟可点击控件。
followUps:
  - question: 为什么不要用 div 当按钮？
    answer: div 默认不能聚焦，也没有按钮的键盘行为。用原生 button 能获得焦点、回车空格触发和辅助技术识别。自己模拟这些成本高，还容易漏。
  - question: article 和 section 怎么选？
    answer: article 表示可独立分发的完整内容，比如一篇帖子。section 表示文档里的一个主题区块，通常带标题。分不清时先看这块内容离开当前页是否仍完整。
  - question: 语义化和 SEO、无障碍是什么关系？
    answer: 搜索引擎和读屏软件都依赖结构信息。语义化不能单独保证排名或无障碍，但乱堆 div 会让两者都更难做好。
---

语义化就是让标签名表达“这是什么”，而不是只表达“这是一块盒子”。

常见选择：

- 页面结构：`header`、`nav`、`main`、`aside`、`footer`
- 内容：`article`、`section`、`h1`-`h6`、`p`、`figure`
- 交互：`button`、`a`、`form`、`label`、`input`
- 列表：`ul`、`ol`、`li`

好处：

- 读屏软件能按标题和地标跳转
- 键盘用户能用原生控件
- 代码可读，样式和结构分离更清楚
- 搜索引擎更容易理解页面重点

反例：

```html
<div class="btn" onclick="submit()">提交</div>
```

应写成：

```html
<button type="submit">提交</button>
```

注意：语义化不是标签越多越好。没有独立含义的布局容器，用 `div` 完全合理。面试时强调“内容和交互用对标签”，不要把语义化说成某种框架规范。
