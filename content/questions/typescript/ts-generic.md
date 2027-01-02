---
id: ts-generic
title: 泛型解决什么问题？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 泛型
  - 类型参数
  - 类型推导
question: 什么是泛型？请举例说明它如何在保持复用的同时保留类型信息，以及默认类型参数和推导是怎么工作的。
answerFocus: 泛型把类型当成参数，让函数、接口、类、类型别名在复用时仍能把调用方的具体类型传下去。没有泛型时，复用常常退化成 any 或过宽的联合，返回值就丢了精度。调用时 TypeScript 会根据实参推导类型参数，必要时再手写。约束、默认参数和多类型参数是面试里最常追问的三点。不要为了炫技把已经固定的类型也改成泛型。
followUps:
  - question: 泛型约束 extends 怎么用？
    answer: 用 T extends Constraint 限制类型参数必须满足某种形状，比如必须有 length，或 K extends keyof T。约束之后，函数内部才能安全访问这些属性，返回值也能跟着 key 变化。约束是下限，不是把 T 收成 Constraint 本身；T 仍可以是更具体的子类型。
  - question: 什么时候不该上泛型？
    answer: 入参和返回值已经固定、只有一两种情况时，直接写具体类型或联合类型更清楚。为了看起来高级，给每个函数都加无约束的 T，报错会更难读，调用方也得不到额外信息。
  - question: 泛型默认值和多类型参数怎么配合？
    answer: 可以写成 T = string 这种默认值，调用方没传也没推导出来时使用。多个参数之间可以互相约束，例如 MapLike<K extends string, V>。推导通常从左到右、从实参出发，缺省值只在推不出来时兜底。
---

如果不用泛型，一个“取数组第一项”的函数只能写成返回 `any`，或者写成一堆重载。调用方要么丢掉类型，要么每来一种元素就复制一份函数。

```ts
function first<T>(list: T[]): T | undefined {
  return list[0]
}

const name = first(['vue', 'react']) // string | undefined
const age = first([18, 20]) // number | undefined
```

`T` 在调用时由实参推出来。`first(['vue', 'react'])` 里 `T` 是 `string`，返回值跟着变成 `string | undefined`。这就是泛型的核心：复用实现，同时把类型关系保留下来。

泛型不只用在函数上：

```ts
interface ApiResult<T> {
  data: T
  error?: string
}

class Box<T> {
  constructor(public value: T) {}
}

type Factory<T> = () => T
```

需要限制能力时加约束。没有约束的 `T` 几乎什么都不能做，编译器只知道它是“某种类型”：

```ts
function getId<T extends { id: string }>(item: T): string {
  return item.id
}

function pick<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}
```

`K extends keyof T` 是面试高频写法：`key` 必须是对象已有键，返回值是对应属性的类型。传入 `'missing'` 会在编译期失败。

默认类型参数适合“大多数调用都是同一种，偶尔才改”的场景：

```ts
interface RequestState<T = unknown> {
  data: T | null
  loading: boolean
}
```

推导失败时，TypeScript 不会随便猜成你想要的业务类型。空数组 `first([])` 可能得到 `never[]` 或 `unknown[]`，这时要显式写成 `first<string>([])`。

和 `any` 对比：

```ts
function firstAny(list: any[]): any {
  return list[0]
}
```

`firstAny` 也能复用，但返回值可以调用任何方法，错误会拖到运行时。泛型复用的是实现，检查仍按具体类型走。

面试收束：泛型解决的是“同一套逻辑，多种类型，还要保住精度”。能手写带约束的 `pick`，并说明推不出来时要显式传类型参数，就够应付大部分追问。约束细节如果继续挖，可以落到 `extends`、`keyof` 和条件类型。
