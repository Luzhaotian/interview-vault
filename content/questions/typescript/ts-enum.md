---
id: ts-enum
title: enum 和联合类型怎么选？
category: TypeScript
difficulty: easy
tags:
  - enum
  - 联合类型
question: 请比较 TypeScript enum 和字符串联合类型，并说明各自适合什么场景。
answerFocus: 字符串联合类型更轻，编译后不会多出运行时代码，也更容易和普通字符串协作。enum 适合需要反向映射、一组命名常量，或和现有枚举风格保持一致的场景。
followUps:
  - const enum 有什么限制？
  - 为什么数字 enum 更容易用错？
---

字符串联合类型通常更简单：

```ts
type Status = 'idle' | 'loading' | 'done'
```

它只存在于类型层，编辑器能提示可选值，打包后也不会多出一个对象。

`enum` 会生成真实对象：

```ts
enum Status {
  Idle = 'idle',
  Loading = 'loading',
  Done = 'done',
}
```

适合需要运行时遍历、或团队已经统一用枚举表达状态机的项目。数字 enum 还能反向映射，但也更容易把任意数字传进去。

如果只是约束一组字符串，优先联合类型；如果需要一组可引用的运行时常量，再用 `enum` 或 `as const` 对象。
