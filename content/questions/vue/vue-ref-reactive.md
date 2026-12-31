---
id: vue-ref-reactive
title: ref 和 reactive 怎么选？
category: Vue
difficulty: easy
tags:
  - ref
  - reactive
question: ref 和 reactive 有什么区别？日常开发中如何选择？
answerFocus: 基本类型和需要整体替换的值用 ref；普通对象状态可以用 reactive。模板里 ref 会自动解包。
followUps:
  - question: shallowRef 适合什么场景？
    answer: 适合大型对象、第三方实例或只想替换整个值、不希望深层递归代理的数据。它只在 .value 被替换时触发更新。
  - question: toRefs 解决什么问题？
    answer: 它把 reactive 对象的每个属性转成 ref，解构后仍能保持响应式，模板和组合函数里都更好用。
---

- `ref` 可以包任意值，脚本里要通过 `.value` 访问，模板中自动解包
- `reactive` 只能代理对象，访问属性和普通对象一样

实践建议：

- 数字、字符串、布尔值、可能被整体替换的对象，优先 `ref`
- 表单对象、复杂嵌套状态，可以用 `reactive`
- 从 `reactive` 对象解构时，用 `toRefs` 保持响应式

如果数据很大且只关心引用变化，比如第三方实例、大列表快照，可以用 `shallowRef` 降低深层代理成本。
