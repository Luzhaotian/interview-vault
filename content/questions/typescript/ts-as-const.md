---
id: ts-as-const
title: as const 有什么用？
category: TypeScript
hot: true
difficulty: medium
tags:
  - as const
  - 字面量类型
question: 请说明 as const 会怎样改变推断结果，以及它和类型注解的差别。
answerFocus: as const 会把值收成只读字面量类型。对象属性变成 readonly，数组变成只读元组，字符串不再扩成 string。
followUps:
  - question: as const 之后还能改对象属性吗？
    answer: 类型上会变成只读，编译期会阻止赋值。运行时它仍是普通对象，真正冻结还要靠 Object.freeze。
  - question: 什么时候该用 as const，而不是 enum？
    answer: 只需要一组稳定字面量、又不想引入枚举运行时代码时，as const 加 typeof 和 keyof 通常更轻。
---

默认情况下，`const status = 'ok'` 会推断成字面量 `'ok'`，但 `const config = { status: 'ok' }` 里的 `status` 会扩成 `string`。加上 `as const` 后：

```ts
const config = { status: 'ok' } as const
```

`status` 保持 `'ok'`，整个对象也变成只读。它适合定义路由名、状态枚举和不会再改的配置。如果还要检查它是否符合某个宽类型，可以再配 `satisfies`。
