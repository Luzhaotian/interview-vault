---
id: browser-preload
title: preload、prefetch、preconnect 有什么区别？
category: 浏览器与网络
difficulty: medium
tags:
  - 预加载
  - 性能
question: 请说明 preload、prefetch、preconnect、dns-prefetch 的用途和优先级差异，以及用错会有什么问题。
answerFocus: preload 声明当前页很快就要用的关键资源，优先级高，要配合正确的 as。prefetch 预取未来导航可能用到的资源，优先级低。preconnect 提前做 DNS、TCP、TLS。dns-prefetch 只提前解析域名。preload 了却不用，会浪费带宽并可能告警；把当前关键 CSS 写成 prefetch，又可能来得太晚。
followUps:
  - question: preload 为什么必须写 as？
    answer: as 告诉浏览器资源类型，才能按正确优先级下载，并匹配 CSP 和正确的 Accept。类型写错，可能导致重复下载或优先级不对。
  - question: prefetch 适合什么时候用？
    answer: 适合用户很可能下一步访问的页面或资源，比如列表页预取详情。当前页首屏关键资源不要靠 prefetch，它太晚、太容易被降级。
  - question: preconnect 为什么不要对太多域名用？
    answer: 提前建连也有成本。对真正关键的 CDN、API 域名用就够了。连接闲置后还会被关掉，乱加不一定更快。
---

四个提示的目标不同：

- `dns-prefetch`：提前解析域名
- `preconnect`：提前完成 DNS + TCP + TLS
- `preload`：当前导航马上要用，提前下载
- `prefetch`：未来可能用，空闲时再取

```html
<link rel="preconnect" href="https://cdn.example.com" />
<link rel="preload" href="/fonts/app.woff2" as="font" type="font/woff2" crossorigin />
<link rel="prefetch" href="/next-page.js" />
```

使用原则：

- 关键字体、首屏 CSS、英雄图：考虑 `preload`
- 第三方关键域名：`preconnect`
- 下一步路由资源：`prefetch`
- 不要把大量非关键资源都 preload，会和真正关键的资源抢带宽

字体 preload 通常要加 `crossorigin`，即使同源也常需要，否则可能下载两次。

面试时按“当前关键 / 未来可能 / 只提前建连”三层来分，比只翻译单词更清楚。
