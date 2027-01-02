---
id: ts-as-const
title: as const 有什么用？
category: TypeScript
hot: true
difficulty: medium
tags:
  - as const
  - 字面量类型
  - 只读
question: 请说明 as const 会怎样改变推断结果，以及它和类型注解、普通 const 的差别。如何用它从配置对象推导联合类型？和 enum、satisfies 怎么配合？
answerFocus: as const 是 const 断言，会把值收成只读字面量类型。对象属性变成 readonly，数组变成只读元组，字符串不再扩成 string。普通 const 只能保证变量绑定不被重新赋值，对象属性默认仍可能被拓宽。它适合路由名、状态枚举和不会再改的配置。配合 typeof 和 keyof，可以从常量对象推导出值的联合类型，作为 enum 的轻量替代。需要校验结构时，再写 as const satisfies。运行时它仍是普通对象，真正冻结还要靠 Object.freeze。
followUps:
  - question: as const 之后还能改对象属性吗？
    answer: 类型上会变成只读，编译期会阻止赋值。运行时它仍是普通对象，真正冻结还要靠 Object.freeze。如果把这个对象传给期望可变类型的函数，也可能因为只读而不兼容。
  - question: 什么时候该用 as const，而不是 enum？
    answer: 只需要一组稳定字面量、又不想引入枚举运行时代码和额外语义时，as const 加 typeof 和 keyof 通常更轻。需要反向映射、或团队已经统一用 enum 时，再考虑字符串枚举。
  - question: as const 和 satisfies 一起用解决什么问题？
    answer: as const 负责收窄字面量并变成只读，satisfies 负责检查它是否符合某个更宽的类型。这样配置表既能通过结构校验，又能按 key 精确取值，不会被 Record 这类宽注解拓宽。
---

默认推断会在“保住字面量”和“方便后续改值”之间做折中。`as const` 是你明确告诉编译器：这个值不会再改，请按最窄的字面量来看。

先看拓宽：

```ts
const status = 'ok' // 'ok'
let mutable = 'ok' // string

const config = { status: 'ok' }
// config.status 是 string，因为对象属性默认可变
```

加上 `as const`：

```ts
const config = { status: 'ok' } as const
// {
//   readonly status: 'ok'
// }
```

数组也会从 `string[]` 收成只读元组：

```ts
const dirs = ['left', 'right'] as const
// readonly ['left', 'right']
```

这就是 `useState`、路由表、权限码经常配合 `as const` 的原因。位置和字面量都被保住了。

从常量对象推导联合类型：

```ts
const STATUS = {
  Idle: 'idle',
  Loading: 'loading',
  Done: 'done',
} as const

type Status = (typeof STATUS)[keyof typeof STATUS]
// 'idle' | 'loading' | 'done'

function setStatus(status: Status) {}
setStatus(STATUS.Loading)
```

这样既有可引用的运行时常量，又得到精确联合。相比 `enum`，它没有反向映射，也不会引入 TypeScript 特有的枚举运行时语义。

和类型注解对比：

```ts
const route: { path: string } = { path: '/vault' }
// route.path 是 string

const route2 = { path: '/vault' } as const
// route2.path 是 '/vault'
```

注解会按你写下的宽类型继续使用。`as const` 则保留初始化时的窄信息。如果既要检查它符合某个宽类型，又要保住窄推断，写成：

```ts
const routes = {
  home: '/',
  vault: '/vault',
} as const satisfies Record<string, string>
```

`as const` 不会做运行时冻结。下面的代码类型上报错，但如果用断言绕过，运行时仍改得动：

```ts
const point = { x: 1, y: 2 } as const
// point.x = 3 报错
```

只读还会影响赋值兼容：`as const` 的数组不能传给会 `push` 的 `string[]` 参数。函数如果只读取列表，参数应写成 `readonly string[]`。

`as const` 只能用在字面量、对象、数组这类表达式上，不能把一个已经拓宽的 `string` 变量再断言回字面量，除非它本来就是那个字面量。它也不是普通的 `as SomeType` 断言，不会把值强行看成不相关的类型。

面试收束：先对比普通推断的拓宽，再说明 `as const` 会同时带来字面量和只读。能写出从常量对象推导联合类型，并提到它和 `enum`、`satisfies` 的配合，这题就完整了。
