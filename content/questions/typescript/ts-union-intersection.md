---
id: ts-union-intersection
title: 联合类型和交叉类型有什么区别？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 联合类型
  - 交叉类型
  - 可辨识联合
question: 请说明 A | B 和 A & B 分别表示什么，访问属性和赋值时有何不同。联合类型如何收窄？交叉类型遇到冲突属性会得到什么？
answerFocus: 联合类型表示值是其中一种，只能安全访问共有成员，访问独有成员前必须收窄。交叉类型表示同时满足所有类型，对象成员会合并。给联合类型赋值时，值只要符合其中一个分支即可；给交叉类型赋值时，必须同时满足两边。两个不兼容的原始类型交叉会得到 never。函数类型交叉会变成重载，函数类型联合则要求调用方按更苛刻的参数来传。可辨识联合是联合类型在业务建模里最稳的用法。
followUps:
  - question: 为什么联合类型不能直接访问独有属性？
    answer: 值可能是联合中的任意一个成员，编译器只能允许所有成员都具备的属性。要先用 typeof、in、判别字段或自定义守卫收窄，才能访问某个分支的独有字段。
  - question: 交叉两个不兼容的原始类型会得到什么？
    answer: 会得到 never。比如 string & number 没有任何值能同时满足两边。对象交叉如果同名属性类型冲突，也可能把该属性收成 never，导致后续赋值失败。
  - question: 函数的联合和交叉在调用上有什么差别？
    answer: 函数交叉会变成可重载调用，两边的参数列表都能用。函数联合调用时，参数往往要同时满足两边，也就是交叉后的参数，因为调用方不知道实际拿到的是哪一个函数。这是逆变带来的常见考点。
---

联合类型 `A | B` 表示“是 A 或是 B”。交叉类型 `A & B` 表示“同时是 A 和 B”。名字很像集合运算，赋值方向却容易记反。

先看联合：

```ts
type Id = string | number

function printId(id: Id) {
  // id.toUpperCase() 不行，number 没有这个方法
  if (typeof id === 'string') {
    return id.toUpperCase()
  }
  return id.toFixed(0)
}
```

联合类型使用时，只能直接访问两边都有的成员。要访问独有成员，必须先收窄。给 `Id` 赋值时，只要是 `string` 或 `number` 即可。

对象联合更常见：

```ts
type Success = { status: 'ok'; data: string }
type Failure = { status: 'error'; message: string }
type Result = Success | Failure

function handle(result: Result) {
  if (result.status === 'ok') {
    return result.data
  }
  return result.message
}
```

这就是可辨识联合。共同的字面量字段 `status` 是判别器，比检查 `'data' in result` 更稳定。

再看交叉：

```ts
type Named = { name: string }
type Aged = { age: number }
type Person = Named & Aged

const person: Person = { name: 'Ada', age: 18 }
```

`Person` 必须同时有 `name` 和 `age`。交叉常用来合并对象类型、给已有类型补字段，或把 mixin 的结果叠在一起。

冲突属性是交叉类型的坑：

```ts
type A = { id: string }
type B = { id: number }
type C = A & B
// C.id 变成 string & number，也就是 never
```

这时几乎无法构造出合法的 `C`。`interface extends` 在同样冲突下通常会直接报错，错误信息更早、更清楚。

赋值方向总结：

- 把值赋给 `A | B`：符合 A 或符合 B 即可
- 把值赋给 `A & B`：必须同时符合 A 和 B
- `A & B` 可以赋给 `A`，也可以赋给 `B`
- `A` 不能随便赋给 `A | B` 以外的更窄类型；`A` 通常可以赋给 `A | B`

函数类型要单独说：

```ts
type F = ((x: string) => void) | ((x: number) => void)
type G = ((x: string) => void) & ((x: number) => void)
```

调用 `G` 时，既可以传 `string` 也可以传 `number`，因为它同时是两种函数。调用 `F` 时，参数往往要落成 `string & number`，也就是几乎没法安全调用，因为你不知道拿到的是哪一个函数。

`never` 和 `unknown` 在这两种运算里是单位元：

- `T | never` 等于 `T`
- `T & never` 等于 `never`
- `T | unknown` 等于 `unknown`
- `T & unknown` 等于 `T`

面试收束：先用集合直觉讲清“或”和“且”，再说明联合必须收窄、交叉会合并成员。能补上冲突属性变成 `never`，以及可辨识联合的写法，这题就够应付常见追问。
