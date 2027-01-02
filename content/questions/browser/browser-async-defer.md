---
id: browser-async-defer
title: script 的 async 和 defer 有什么区别？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - script
  - 加载
question: 请说明普通 script、async、defer 在下载和执行时机上的差异，以及它们对 DOMContentLoaded 的影响。
answerFocus: 普通脚本会暂停 HTML 解析，下载完立刻执行。async 下载时不阻塞解析，但一下载完就执行，执行时仍会暂停解析，多个 async 谁先下完谁先跑。defer 下载时不阻塞解析，等文档解析完再按脚本出现顺序执行，并且在 DOMContentLoaded 之前。依赖 DOM 或依赖执行顺序的业务脚本更适合 defer。
followUps:
  - question: 为什么把脚本放在 body 底部曾经很常见？
    answer: 普通脚本会阻塞解析。放底部能让浏览器先把前面的 HTML 解析出来。现在有 defer 后，脚本可以放在 head 里并行下载，同时不打断解析。
  - question: type=module 的脚本默认像 async 还是 defer？
    answer: 模块脚本默认延迟执行，行为更接近 defer，会等文档解析完再按顺序跑。给模块加 async 后，下载完就会执行，顺序不再保证。
  - question: async 脚本适合什么场景？
    answer: 适合独立、不依赖 DOM、也不依赖其它脚本顺序的脚本，比如部分统计代码。业务主包通常不要 async。
---

三种加载方式：

| 类型        | 下载       | 执行                           | 顺序       |
| ----------- | ---------- | ------------------------------ | ---------- |
| 普通 script | 阻塞解析   | 下载完立刻执行                 | 按出现顺序 |
| async       | 不阻塞解析 | 下载完立刻执行，执行时阻塞解析 | 不保证     |
| defer       | 不阻塞解析 | 文档解析完后执行               | 按出现顺序 |

`DOMContentLoaded` 会等 defer 脚本执行完。async 脚本可能在它之前或之后执行，取决于下载速度。

```html
<script src="main.js" defer></script>
<script src="analytics.js" async></script>
```

选择建议：

- 页面主逻辑、依赖 DOM：`defer` 或模块脚本
- 完全独立的第三方脚本：可以 `async`
- 内联脚本没有 async/defer 的延迟效果，仍会立刻执行

面试时强调：async 和 defer 都不阻塞下载阶段的解析，差别在执行时机和顺序。不要把“异步下载”说成“执行也不影响页面”。
