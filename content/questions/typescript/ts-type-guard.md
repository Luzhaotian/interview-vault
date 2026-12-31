---
id: ts-type-guard
title: 什么是类型守卫？
category: TypeScript
difficulty: medium
tags:
  - 类型守卫
  - 收窄
question: 请说明 TypeScript 如何做类型收窄，并手写一个自定义类型守卫。
answerFocus: 类型守卫是在运行时检查后，让编译器把变量收窄到更具体的类型。常见方式有 typeof、instanceof、in，以及返回 value is Type 的自定义函数。
followUps:
  - question: 可辨识联合怎么配合 switch 使用？
    answer: 用共同的字面量字段做判别，在每个 case 里收窄到具体成员。default 里可把剩余值赋给 never，检查是否漏分支。
  - question: 类型守卫写错会有什么后果？
    answer: TypeScript 会按你承诺的类型继续检查，但运行时值可能根本不是那样。后续代码会在错误前提下访问属性，埋下隐患。
---

TypeScript 只能在编译期检查。类型收窄依赖控制流分析：经过判断后，后续代码里变量类型会变窄。

常见写法：

```ts
function isUser(value: unknown): value is { id: string } {
  return typeof value === 'object' && value !== null && 'id' in value
}
```

自定义守卫的返回类型必须是 `value is SomeType`。如果守卫函数撒谎，编译器会信任它，运行时仍可能出错，所以判断逻辑要真实可靠。

可辨识联合同样是收窄：给每个分支一个字面量字段，比如 `kind: 'ok' | 'error'`，再用 `switch` 处理。
