---
id: browser-async-defer
title: script 的 async 和 defer 有什么区别？
category: 浏览器与网络
hot: true
difficulty: easy
tags:
  - script
  - async
  - defer
question: 请说明普通 script、async 和 defer 对下载和执行时机的影响。
answerFocus: 普通脚本会阻塞 HTML 解析。async 下载完就执行，顺序不保证。defer 也是并行下载，但等到文档解析完、按脚本顺序执行。
followUps:
  - question: 为什么现代项目更常把脚本放到底部或用 defer？
    answer: 这样 HTML 能先解析出页面结构，脚本也不会打乱依赖顺序。对有先后关系的业务脚本更安全。
  - question: async 适合什么脚本？
    answer: 适合彼此独立、不依赖 DOM 顺序的脚本，比如统计代码。它执行时可能打断 HTML 解析。
---

三种加载方式可以这样记：

- 普通 `script`：遇到就下载并执行，解析暂停
- `async`：下载不阻塞解析，但谁先下完谁先执行
- `defer`：下载不阻塞解析，全部等文档解析完再按顺序执行

有依赖关系的业务代码优先 `defer` 或模块脚本。互不依赖的第三方脚本可以用 `async`。不要给有顺序要求的脚本乱加 `async`。
