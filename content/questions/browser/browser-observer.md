---
id: browser-observer
title: IntersectionObserver 适合做什么？
category: 浏览器与网络
difficulty: medium
tags:
  - IntersectionObserver
  - 性能
question: 请说明 IntersectionObserver 的用途、关键参数，以及它为什么比 scroll 监听更适合做懒加载和曝光统计。
answerFocus: IntersectionObserver 用来观察目标元素和根元素或视口的交叉情况，浏览器异步回调，不必在 scroll 里反复读布局。适合图片懒加载、无限滚动、曝光埋点。关键参数是 root、rootMargin、threshold。用完要 disconnect 或 unobserve，避免泄漏。它解决的是可见性观察，不是所有滚动性能问题。
followUps:
  - question: rootMargin 有什么用？
    answer: 它扩大或缩小根的判定区域。懒加载时常写成 200px，让图片在即将进入视口前就开始加载，减少空白等待。
  - question: 为什么不建议在 scroll 里做这些事？
    answer: scroll 触发很频繁，回调里再读 getBoundingClientRect 容易强制布局。IntersectionObserver 由浏览器统一计算交叉，主线程压力更小。
  - question: threshold 设成数组有什么意义？
    answer: 元素交叉比例跨过这些阈值时都会回调。曝光统计如果要求露出 50% 才算看见，就可以设 0.5。
---

`IntersectionObserver` 在目标元素和根交叉状态变化时回调，而不是每次滚动都跑一遍计算。

```js
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      loadImage(entry.target)
      observer.unobserve(entry.target)
    }
  },
  {
    root: null,
    rootMargin: '200px 0px',
    threshold: 0.01,
  },
)

document.querySelectorAll('img[data-src]').forEach((img) => observer.observe(img))
```

参数：

- `root`：参照容器，默认视口
- `rootMargin`：扩大或收缩判定盒
- `threshold`：交叉比例，0 表示刚碰到就算

适合：

- 图片、组件懒加载
- 无限列表触底加载更多
- 广告或内容曝光
- 吸顶检测的辅助判断

注意：

- 回调是异步的，不要假设 observe 后立刻同步得到结果
- 目标 `display: none` 或被裁切时，交叉结果要实际验证
- 组件卸载时 `disconnect`
- 它不替代所有滚动逻辑，复杂手势仍可能要别的方案
