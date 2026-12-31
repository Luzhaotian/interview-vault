---
id: browser-preload
title: preload、prefetch、preconnect 有什么区别？
category: 浏览器与网络
difficulty: hard
tags:
  - 资源提示
  - 性能
question: 请说明这三种资源提示分别做什么，以及用错会有什么代价。
answerFocus: preconnect 提前做 DNS、TCP、TLS；preload 立刻下载当前页面很快要用的关键资源；prefetch 在空闲时取未来可能用到的资源。preload 用多了会和首屏资源抢带宽。
followUps:
  - question: 字体为什么常常需要 preload？
    answer: 字体常在 CSS 解析后才被发现，晚下载会造成文字闪动或布局跳动。preload 能让关键字体更早开始请求。
  - question: modulepreload 适合什么文件？
    answer: 适合即将执行的 ES 模块及其依赖。它会按模块图提前拉取，比普通 preload 更懂 import 关系。
---

可以按时间来记：

- `preconnect`：这个源马上要用，先把连接建好
- `preload`：当前导航必需，而且发现得比较晚，比如字体、关键 CSS
- `prefetch`：下一页可能会用，优先级更低

`preload` 必须配合正确的 `as`，否则可能下载两次。它会提高优先级，所以只给真正阻塞首屏的资源用。把整站 JS 都 preload，反而会拖慢当前页面。

字体常见写法是提前 preload 当前页会用到的字重文件，同时用 `font-display` 控制回退显示。
