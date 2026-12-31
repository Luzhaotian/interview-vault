---
id: browser-observer
title: IntersectionObserver 适合做什么？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - IntersectionObserver
  - 懒加载
question: 请说明 IntersectionObserver 的用途，以及它比滚动监听好在哪。
answerFocus: 它异步观察元素是否进入视口或某个容器，适合图片懒加载、曝光埋点和无限滚动。浏览器负责交叉计算，通常比自己在 scroll 里反复读布局更省。
followUps:
  - question: 为什么懒加载后还要 unobserve？
    answer: 图片已经加载后就不必继续观察。及时取消能减少后续回调。
  - question: root 和 rootMargin 是做什么的？
    answer: root 指定参照容器，默认是视口。rootMargin 可以提前或推迟触发，比如离底部还有 200px 就开始加载。
---

`IntersectionObserver` 用来回答：“这个元素现在能不能被看见？”

```js
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) loadImage(entry.target)
  }
})
```

它比 `scroll` 监听更合适，因为：

- 不用自己算元素位置
- 回调是批量、异步的
- 可以设置提前量

常见场景是图片懒加载、广告曝光和列表触底加载。
