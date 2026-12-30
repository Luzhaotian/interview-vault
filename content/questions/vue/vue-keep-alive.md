---
id: vue-keep-alive
title: keep-alive 是做什么的？
category: Vue
difficulty: medium
tags:
  - keep-alive
  - 缓存
question: keep-alive 如何缓存组件？被缓存的组件还有哪些额外生命周期？
answerFocus: keep-alive 会缓存切走的组件实例，而不是销毁它。再次回来时直接复用，从而保留状态。对应钩子是 onActivated 和 onDeactivated。
followUps:
  - include 和 exclude 怎么用？
  - 缓存太多会有什么问题？
---

路由或动态组件切换时，默认会销毁旧组件。`keep-alive` 把符合条件的实例缓存起来，回来时不用重新创建，表单、滚动位置、已请求数据都能留下。

被缓存组件不会走完整的卸载流程，而是：

- 切走时触发 `onDeactivated`
- 回来时触发 `onActivated`

可以用 `include`、`exclude`、`max` 控制缓存范围。面试要提到成本：缓存实例会占内存，过期数据也要在 `onActivated` 里决定是否刷新，不能假设组件每次都是新的。
