---
id: ts-readonly
title: readonly 有什么用？
category: TypeScript
difficulty: easy
tags:
  - readonly
  - 不可变
question: 请说明 readonly 在属性、数组和元组上的作用，以及它能防住什么、防不住什么。Readonly、as const 和 Object.freeze 有什么差别？
answerFocus: readonly 是编译期约束，防止通过这个引用重新赋值或调用会修改数组的方法。它主要避免意外改数据，编译后会消失，运行时对象仍可能被改。Readonly 和 readonly 属性都是浅层的，嵌套对象内部字段仍可写。readonly 数组不能 push、pop，也不能赋给可变数组，因为可变数组的方法会破坏只读约定。Object.freeze 才是运行时冻结，而且默认也是浅冻结。需要深层只读时，要写 DeepReadonly 或保证数据流本身不可变。
followUps:
  - question: readonly 数组还能 push 吗？
    answer: 不能通过这个只读引用 push、pop、splice。需要修改时应使用普通数组，或先复制再改。反过来，可变数组可以赋给 readonly 数组，因为只读引用不会通过这个视角去改它；只读数组不能赋给可变数组。
  - question: readonly 能代替 Object.freeze 吗？
    answer: 不能完全代替。readonly 编译后会消失，运行时仍要靠冻结、拷贝或不可变写法。freeze 默认只冻第一层，嵌套对象照样能改。类型约束和运行时保护要分开看。
  - question: 为什么函数参数经常写成 readonly T[]？
    answer: 表示函数只读取列表，不会在内部改调用方的数组。这样调用方既可以传普通数组，也可以传只读数组。如果参数写成 T[]，只读数组就传不进去。
---

`readonly` 把“这里不该改”变成编译错误。它适合配置、函数入参、对外暴露的只读视图。

属性上的写法：

```ts
interface User {
  readonly id: string
  name: string
}

const user: User = { id: 'u1', name: 'Ada' }
user.name = 'Lin'
// user.id = 'u2' 报错
```

`id` 创建后不应被替换。注意这只约束通过 `User` 这个类型看到的属性。如果别处拿到的是可变断言，或运行时直接改对象，TypeScript 拦不住已经编译完的代码。

数组上的差别更明显：

```ts
function sum(list: readonly number[]) {
  // list.push(1) 报错
  return list.reduce((total, n) => total + n, 0)
}

const nums = [1, 2, 3]
sum(nums)
```

`readonly number[]` 和 `ReadonlyArray<number>` 基本等价。只读数组没有 `push`、`pop`、`sort` 这些会改自身的方法，但有 `map`、`filter`、`concat`，因为它们返回新数组。

赋值方向要记牢：

```ts
const mutable: number[] = [1, 2]
const readonlyList: readonly number[] = mutable // 可以
// const back: number[] = readonlyList 不行
```

可变数组可以交给只读视角；只读数组不能交给可能修改它的可变视角。这和函数参数逆变、接口兼容是同一类问题。

`Readonly<T>` 是工具类型，把第一层属性都加上 `readonly`：

```ts
type ReadonlyUser = Readonly<User>
```

它是浅层的：

```ts
interface Form {
  user: { name: string }
}

const form: Readonly<Form> = { user: { name: 'Ada' } }
form.user.name = 'Lin' // 仍然可以
```

要深层只读，需要递归的 `DeepReadonly`，或者在更新时总是返回新对象。

`as const` 会把对象和数组收成只读字面量：

```ts
const config = {
  env: 'prod',
  ports: [80, 443],
} as const
```

这时 `config.env` 是 `'prod'`，`ports` 是 `readonly [80, 443]`。它比 `Readonly<typeof config>` 更窄，因为字面量也被保住了。

`Object.freeze` 是运行时 API：

```ts
const frozen = Object.freeze({ count: 1, nested: { ok: true } })
frozen.nested.ok = false // 运行时仍然改得动
```

TypeScript 里 `Object.freeze` 的返回类型会带上浅层 `readonly`，但它替代不了深层不可变设计。

面试收束：先说 `readonly` 是编译期约束，再讲只读数组的赋值方向和浅层限制。最后把 `Readonly`、`as const`、`Object.freeze` 分开，避免把类型保护和运行时冻结混成一件事。
