---
id: vue-provide-inject
title: provide 和 inject 怎么用？
category: Vue
hot: true
difficulty: medium
tags:
  - provide
  - inject
question: 请说明 provide/inject 的适用场景，以及为什么它不适合直接当全局状态库。
answerFocus: provide 由祖先提供值，inject 由后代读取，适合跨多层传递主题、表单上下文这类依赖。全局可追踪状态更适合 Pinia。
followUps:
  - question: inject 的值默认是响应式的吗？
    answer: 如果 provide 的是 ref 或 reactive，后代拿到的仍是响应式引用。如果 provide 的是普通值，后来改原始变量，inject 不会自动更新。
  - question: 为什么要给 inject 提供默认值？
    answer: 组件不一定总能找到对应的 provide。默认值能避免注入失败，也方便单独使用这个组件。
---

`provide/inject` 解决的是多层传递，避免一层层手写 props。

```ts
provide('theme', theme)
const theme = inject('theme', 'light')
```

它适合表单控件、主题、组件库上下文。问题是数据来源不够显式，复杂业务里很难看出谁在改。跨页面、需要调试和时间旅行的状态，应放到 Pinia。
