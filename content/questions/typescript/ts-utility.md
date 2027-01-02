---
id: ts-utility
title: 常用工具类型有哪些？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 工具类型
  - Partial
  - Pick
  - Record
question: 请说明 Partial、Required、Readonly、Pick、Omit、Record、Exclude、Extract、ReturnType 的用途，并各举使用场景。哪些是映射类型，哪些建立在条件类型上？
answerFocus: 工具类型基于已有类型做变换，避免把同一结构手写很多遍。Partial、Required、Readonly、Pick、Record 主要靠映射类型；Omit 是 Pick 加 Exclude；Exclude、Extract、NonNullable、ReturnType 建立在条件类型和 infer 上。Record 的索引读取在运行时可能是空的，不要把它当成一定有值。能讲清用途，并手写 Partial 和 Pick，通常就能过这一题。
followUps:
  - question: 如何自己实现 Partial 和 Pick？
    answer: Partial 用映射把每个属性变成可选：{ [K in keyof T]?: T[K] }。Pick 先约束 K extends keyof T，再映射 { [P in K]: T[P] }。面试时顺手写出这两个，比只背名字更有说服力。
  - question: Omit 和 Exclude 有什么不同？
    answer: Omit 作用在对象类型的属性上，删的是键；Exclude 作用在联合类型成员上，删的是联合分支。Omit<User, 'password'> 得到少一个字段的对象类型；Exclude<'a' | 'b', 'a'> 得到 'b'。
  - question: ReturnType 适合什么场景？有什么限制？
    answer: 想复用某个函数的返回类型、又不想手写一遍时很合适，比如根据工厂函数推导实例或接口响应。它对重载函数只能拿到最后一条签名，对泛型函数通常要先实例化或用 typeof 拿到具体函数类型。
---

工具类型解决的是“源类型变了，派生类型要跟着变”。列表页、更新接口、表单草稿，都不该把 `User` 的字段再抄一遍。

先按用途记：

- `Partial<User>`：每个字段都可选，适合更新接口、表单草稿
- `Required<User>`：去掉可选，适合“提交前必须填齐”
- `Readonly<User>`：浅层只读，适合配置和只读视图
- `Pick<User, 'id' | 'name'>`：只留下部分字段，适合预览模型
- `Omit<User, 'password'>`：去掉敏感或创建时不需要的字段
- `Record<Keys, Value>`：用一组键构造对象类型
- `Exclude<T, U>` / `Extract<T, U>`：在联合类型里剔除或留下成员
- `NonNullable<T>`：去掉 `null | undefined`
- `ReturnType<typeof fn>` / `Parameters<typeof fn>`：从函数反推返回值和参数

使用例子：

```ts
interface User {
  id: string
  name: string
  password: string
  age?: number
}

type UserPreview = Pick<User, 'id' | 'name'>
type UserPatch = Partial<Omit<User, 'id'>>
type UserMap = Record<string, UserPreview>
type Role = Exclude<'admin' | 'editor' | 'guest', 'guest'>
```

`UserPatch` 这种组合很常见：先 `Omit` 掉不允许改的 `id`，再 `Partial` 让其余字段都可以只传一部分。

实现上要分清两类。映射类型这一侧：

```ts
type MyPartial<T> = { [K in keyof T]?: T[K] }
type MyReadonly<T> = { readonly [K in keyof T]: T[K] }
type MyPick<T, K extends keyof T> = { [P in K]: T[P] }
type MyRecord<K extends keyof any, V> = { [P in K]: V }
```

条件类型这一侧：

```ts
type MyExclude<T, U> = T extends U ? never : T
type MyReturnType<T extends (...args: never[]) => unknown> = T extends (...args: never[]) => infer R
  ? R
  : never
```

`Omit<T, K>` 可以看成 `Pick<T, Exclude<keyof T, K>>`：先从键的联合里去掉不要的键，再按剩下的键取值。

`Record` 有一个运行时陷阱：

```ts
const map: Record<string, UserPreview> = {}
const user = map['missing']
// 类型是 UserPreview，运行时却是 undefined
```

`noUncheckedIndexedAccess` 打开后，这种索引读取会变成 `UserPreview | undefined`。面试里提到这一点，能说明你不只会背 API。

`Partial`、`Readonly` 都是浅层的。嵌套对象要深层变换，得自己写递归的 `DeepPartial` / `DeepReadonly`，并处理数组和函数。

面试收束：先按“改可选性、挑字段、造字典、滤联合、拆函数”把工具类型分组，再手写 `Partial` 和 `Pick`。被问到实现时，能说出哪些靠映射、哪些靠条件类型分发，就超过了只会查文档的水平。
