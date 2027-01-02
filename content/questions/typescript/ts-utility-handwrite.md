---
id: ts-utility-handwrite
title: 如何手写常用工具类型？
category: TypeScript
hot: true
difficulty: hard
tags:
  - 工具类型
  - 手写题
  - 映射类型
  - 条件类型
question: 请手写 Partial、Required、Readonly、Pick、Omit、Record、Exclude、Extract、ReturnType。哪些靠映射类型，哪些靠条件类型分发？实现时有哪些边界要注意？
answerFocus: Partial、Required、Readonly、Pick、Record 主要靠映射类型遍历键。Omit 可以看成先 Exclude 掉不要的键，再 Pick 剩下的键。Exclude、Extract、NonNullable 建立在条件类型分发上，不满足的成员变成 never 后会被联合类型丢掉。ReturnType 靠 infer 从函数类型里拆出返回值。手写时要写清泛型约束，比如 Pick 的键必须 extends keyof T。映射是浅层的，不会自动处理嵌套对象。能把实现和适用场景一起讲清，比只背标准库名字更有用。
followUps:
  - question: Omit 为什么通常依赖 Exclude？
    answer: Omit 要先从 keyof T 里去掉不要的键，这一步就是对联合类型做 Exclude。剩下的键再交给 Pick，得到少了这些字段的对象类型。所以 Omit 同时用到了条件类型分发和映射类型。
  - question: ReturnType 对重载函数为什么不准确？
    answer: 条件类型匹配函数时，重载会落到实现签名或最后一条可见签名，前面的重载不会被逐个 infer。需要精确拿到某一条重载时，只能手写那条签名，或避免依赖 ReturnType 去拆重载 API。
  - question: 为什么手写 Partial 时不要顺便改嵌套对象？
    answer: Partial 的约定就是只处理第一层。嵌套可选是 DeepPartial 的职责。如果题目没要求深层，手写时保持浅层，并主动说明数组、函数要另做处理，边界会更清楚。
---

面试里手写工具类型，考察的是映射、条件类型分发和 `infer` 有没有真的会用。先按实现方式分组，再逐个写。

映射类型这一组：

```ts
type MyPartial<T> = {
  [K in keyof T]?: T[K]
}

type MyRequired<T> = {
  [K in keyof T]-?: T[K]
}

type MyReadonly<T> = {
  readonly [K in keyof T]: T[K]
}

type MyPick<T, K extends keyof T> = {
  [P in K]: T[P]
}

type MyRecord<K extends keyof any, V> = {
  [P in K]: V
}
```

`Partial` 给每个键加上 `?`。`Required` 用 `-?` 去掉可选。`Readonly` 加上 `readonly`。`Pick` 先约束键必须来自 `T`，再按这些键取值。`Record` 不依赖源对象，而是用键的联合直接造对象。

条件类型这一组：

```ts
type MyExclude<T, U> = T extends U ? never : T
type MyExtract<T, U> = T extends U ? T : never
type MyNonNullable<T> = T extends null | undefined ? never : T
```

这些都依赖分发。`MyExclude<'a' | 'b' | 'c', 'a'>` 会拆成三次判断，`'a'` 变成 `never`，联合里的 `never` 被丢掉，剩下 `'b' | 'c'`。

`Omit` 把两组能力接起来：

```ts
type MyOmit<T, K extends keyof any> = MyPick<T, MyExclude<keyof T, K>>
```

先从键的联合里去掉 `K`，再按剩下的键 `Pick`。标准库里 `Omit` 的第二个参数比 `keyof T` 更宽，手写时可以先写成 `K extends keyof T`，讲起来更清楚。

`ReturnType` 和 `Parameters` 靠 `infer`：

```ts
type MyReturnType<T extends (...args: never[]) => unknown> = T extends (...args: never[]) => infer R
  ? R
  : never

type MyParameters<T extends (...args: never[]) => unknown> = T extends (...args: infer P) => unknown
  ? P
  : never
```

使用时通常配合 `typeof`：

```ts
function createUser(name: string) {
  return { id: '1', name }
}

type User = MyReturnType<typeof createUser>
```

几个实现细节：

- `Pick` / `Omit` 的键约束能提前拦住写错的字段名
- 映射默认浅层，`Partial<Form>` 不会让嵌套字段变成可选
- 分布式条件类型遇到 `never` 时，结果直接是 `never`
- 重载函数的 `ReturnType` 只能拿到最后一条签名
- `Required` 不会去掉值类型里的 `undefined`，只是要求键必须出现

如果时间不够，至少手写 `Partial`、`Pick`、`Exclude`、`ReturnType` 这四个。它们分别代表映射、键约束、分发过滤和 `infer`。被问到 `Omit` 时，再补上 `Exclude` + `Pick`。

面试收束：先按映射和条件类型分组，再逐个写出实现。能说明 `Omit` 的组合过程，以及这些工具类型都是浅层变换，这道手写题就立住了。
