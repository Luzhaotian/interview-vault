---
id: ts-mapped
title: 映射类型是什么？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 映射类型
  - keyof
  - 工具类型
question: 请说明映射类型的写法，以及 Partial、Readonly 这类工具类型和它的关系。如何用修饰符和 key remapping 过滤、改名属性？
answerFocus: 映射类型按已有键生成新对象类型，语法核心是 [K in keyof T]。它可以批量改成可选、只读，或换成新的值类型。Partial、Required、Readonly、Pick、Record 都可以看成映射类型的封装。+?、-?、readonly、-readonly 用来添加或去掉修饰符。as 子句可以重命名或过滤键，映射成 never 的键会被丢掉。映射是浅层的，嵌套对象要递归才会继续变换。
followUps:
  - question: 怎么在映射时去掉 readonly 或可选标记？
    answer: 用 -readonly 和 -? 修饰符。例如 { -readonly [K in keyof T]-?: T[K] } 会得到可写且必填的版本。Required 和把只读配置还原成可变草稿时会用到。
  - question: key remapping 能做什么？
    answer: 通过 as 子句重命名或过滤键，比如只保留字符串键、给键加前缀，或把某些键映射成 never 从而删掉。Getters 类型把 name 变成 getName，就是典型例子。
  - question: 映射类型遇到联合类型的键会怎样？
    answer: [K in 'a' | 'b'] 会生成同时拥有 a 和 b 的对象类型。这和条件类型的分发不是一回事。如果键本身来自 keyof T，而 T 是联合对象，要先想清楚是对每个成员映射再联合，还是先把键合并。
---

映射类型的核心是遍历键，再为每个键生成新的属性：

```ts
type Optional<T> = {
  [K in keyof T]?: T[K]
}

type Flags<T> = {
  [K in keyof T]: boolean
}
```

`Optional<T>` 就是 `Partial<T>` 的思路。`Flags<T>` 则把所有值类型换成 `boolean`，适合做“哪些字段被改过”的标记。

`keyof T` 拿到键的联合，`in` 表示对联合中的每个成员做一次映射。键不一定非要来自 `keyof`：

```ts
type Role = 'admin' | 'editor'
type RoleMap = { [K in Role]: boolean }
// { admin: boolean; editor: boolean }
```

这就是 `Record<Role, boolean>`。

修饰符是第二层能力：

```ts
type Concrete<T> = {
  -readonly [K in keyof T]-?: T[K]
}
```

- `?` / `-?`：加上或去掉可选
- `readonly` / `-readonly`：加上或去掉只读

`Required<T>` 就是 `-?`，把可选属性变回必填。注意它不会去掉值类型里的 `undefined`，只是要求这个键必须出现。

key remapping 从 TypeScript 4.1 开始可用：

```ts
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]
}

type User = { name: string; age: number }
type UserGetters = Getters<User>
// { getName: () => string; getAge: () => number }
```

过滤键时，把不想要的键映射成 `never`：

```ts
type OnlyStringKeys<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K]
}
```

值不是 `string` 的键会变成 `never`，对象类型里就不会再出现这些键。

和条件类型组合，可以做出更实用的工具：

```ts
type NullableFields<T> = {
  [K in keyof T]: T[K] | null
}
```

映射默认是浅层的：

```ts
interface Form {
  user: { name: string }
}

type PartialForm = Partial<Form>
// user 仍是 { name: string }，内部 name 还是必填
```

要深层可选，需要递归，并在遇到函数、Date、数组时决定是继续映射还是停住。这就是 `DeepPartial` 比 `Partial` 难写的原因。

同态映射会尽量保留原属性的可选和只读修饰符；`[K in SomeUnion]` 这种非同态映射则按你写下的修饰符重新生成。面试里能提到“从 `keyof T` 映射时会保留原修饰符”，就已经比较细了。

面试收束：先写 `[K in keyof T]`，说明 `Partial` / `Readonly` / `Record` 都是它的变体，再补 `-?`、`-readonly` 和 `as` 重映射。最后点一句浅层限制，为递归工具类型留下追问空间。
