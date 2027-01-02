---
id: ts-type-interface
title: type 和 interface 有什么区别？
category: TypeScript
hot: true
difficulty: easy
tags:
  - type
  - interface
  - 声明合并
question: type 和 interface 分别适合什么场景？它们在扩展、合并和表达能力上有什么不同？请结合代码说明。
answerFocus: 两者都能描述对象结构，也都能被扩展。interface 支持同名声明合并，更适合公共 API、类实现和给第三方类型打补丁。type 不能合并，但能写联合、交叉、元组、条件类型、映射类型这些类型运算。对象形状两者通常都能写，团队统一比争论绝对优劣更重要。面试要讲清声明合并、extends 与交叉类型的差异，以及报错时 interface 往往更可读。
followUps:
  - question: 什么是声明合并？会踩什么坑？
    answer: 同名 interface 或 namespace 会自动把成员拼到一起，这也是给 Window、第三方模块补字段的常用手法。type 别名同名会直接报重复标识符。合并时如果同名属性类型不兼容，编译器会报错；函数成员则可能变成重载。不要靠无意的全局 interface 合并污染类型环境。
  - question: interface 能表达联合类型吗？
    answer: interface 本身不能写成 A | B。需要联合、分布式条件类型或从值推导字面量时，用 type。也可以先用 interface 描述每个分支对象，再用 type 把它们联合起来，这在可辨识联合里很常见。
  - question: extends 和交叉类型 & 扩展时有什么差别？
    answer: interface extends 要求新接口兼容被扩展的接口，冲突属性会直接报错，错误信息更清楚。A & B 遇到冲突属性会交叉成 never 或更窄的类型，有时编译能过但结果难用。需要强制兼容时用 extends，需要把多个来源叠在一起时用交叉类型。
---

先给结论：描述可扩展的对象形状，优先 `interface`；需要做类型运算，用 `type`。日常业务里两者常常等价，差别主要出在合并、表达力和扩展检查上。

相同点：

- 都能描述对象、函数、可索引结构
- 都能被泛型参数化
- 类都可以 `implements` 它们
- 对象类型大多可以互相赋值，按结构兼容，不看名字

不同点要用代码说清楚。

```ts
interface User {
  id: string
  name: string
}

interface User {
  age?: number
}

// User 现在同时有 id、name、age
```

`type User = ...` 不能这样补第二次。所以给 `Window`、Vue/React 模块、第三方声明补字段时，几乎都走 `interface` 或 `declare module`。

`type` 的表达力更宽：

```ts
type Status = 'idle' | 'loading' | 'done'
type Point = [x: number, y: number]
type Nullable<T> = T | null
type Keys = keyof User
type PartialUser = { [K in keyof User]?: User[K] }
```

这些联合、元组、条件、映射，`interface` 写不出来，或写起来很别扭。

扩展写法也不同：

```ts
interface Admin extends User {
  role: 'admin'
}

type Admin2 = User & { role: 'admin' }
```

`extends` 会检查兼容性。如果父接口已有 `role: string`，子接口再写成 `'admin'` 通常能过；如果写成不兼容的类型，会立刻报错。交叉类型遇到冲突时，可能得到 `never`，调用处才爆出来。

类实现时：

```ts
class Account implements User {
  id = '1'
  name = 'Ada'
}
```

`implements` 只做检查，不会自动把字段拷到类上。`interface` 和 `type` 别名描述的对象类型都可以拿来 `implements`，但联合类型不行，因为类实例必须满足确定的成员集合。

报错和展示上，`interface` 的名字通常会保留在提示里；复杂的 `type` 运算有时会展开成一大串结构。公共导出类型如果希望调用方看到稳定名字，`interface` 或具名 `type` 都比匿名大对象更友好。

面试收束：不要把选择说成宗教。对象模型和对外契约用 `interface`；联合、工具类型、从值推导用 `type`。能讲清声明合并和 `extends` 与 `&` 的差异，比背“谁更好”更有用。
