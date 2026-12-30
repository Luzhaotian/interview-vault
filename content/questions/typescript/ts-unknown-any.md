---
id: ts-unknown-any
title: any 和 unknown 有什么区别？
category: TypeScript
hot: true
difficulty: easy
tags:
  - 类型安全
question: any 和 unknown 分别适合什么场景？为什么更推荐 unknown？
answerFocus: any 会关闭类型检查；unknown 表示值的类型未知，使用前必须先收窄。需要兼容旧代码时才考虑 any。
followUps:
  - never 和 unknown 有什么区别？
  - 什么是类型收窄？
---

`any` 可以赋值给任何类型，也可以调用任何方法，等于放弃 TypeScript 的保护。

`unknown` 也能接住任何值，但不能直接当具体类型用，必须先判断：

```ts
function print(value: unknown) {
  if (typeof value === 'string') {
    console.log(value.toUpperCase())
  }
}
```

接口返回、JSON 解析、第三方回调这类“先拿到再确认”的数据，优先用 `unknown`。`never` 表示不可能出现的值，常用于穷尽检查。
