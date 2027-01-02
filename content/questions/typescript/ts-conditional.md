---
id: ts-conditional
title: 条件类型是什么？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 条件类型
  - 分布式
  - never
question: 请解释 T extends U ? X : Y 的含义，以及裸类型参数遇到联合类型时为什么会分发。怎样关闭分发？
answerFocus: 条件类型按类型关系在两个分支里选一个：能赋值给 U 就取 X，否则取 Y。它常配合 infer 拆结构，也是 Exclude、Extract、NonNullable 的基础。当检查目标是裸类型参数，并且传入联合类型时，会对每个成员分别计算再合并，这就是分布式条件类型。用 [T] extends [U] 把两边包进元组，可以把联合当成整体判断。never 作为裸类型参数时，条件类型会直接得到 never，不会进入任一分支。
followUps:
  - question: Exclude 和 Extract 是怎么用条件类型实现的？
    answer: Exclude<T, U> 是 T extends U ? never : T；Extract<T, U> 是 T extends U ? T : never。联合类型会分发，不满足的成员变成 never，而联合里的 never 会被丢掉，于是完成过滤或保留。
  - question: 怎样避免联合类型被自动分发？
    answer: 把检查的两边都包进元组，比如 [T] extends [U]。这样条件类型比较的是整个元组，不会把 T 拆成单个成员。需要判断“整个联合是不是都能赋给 U”时，必须关掉分发。
  - question: 条件类型和泛型约束 extends 是一回事吗？
    answer: 不是。T extends Constraint 是给类型参数设上限，不满足就报错。条件类型里的 extends 是做选择，结果是两个分支之一，不会因为不满足就编译失败。两者关键字相同，语义完全不同。
---

条件类型的语法是 `T extends U ? X : Y`。它问的是类型关系，不是运行时 `instanceof`。`T` 能赋值给 `U`，结果就是 `X`，否则是 `Y`。

```ts
type IsString<T> = T extends string ? true : false
type A = IsString<string> // true
type B = IsString<number> // false
```

它真正有用的地方是配合泛型，按传入类型改结果：

```ts
type Message<T> = T extends { text: string } ? T['text'] : never
```

分布式是面试里最容易讲错的点。看这段：

```ts
type ToArray<T> = T extends unknown ? T[] : never
type Result = ToArray<string | number> // string[] | number[]
```

`T` 是裸类型参数，传入 `string | number` 后，TypeScript 会拆成：

- `string extends unknown ? string[] : never` → `string[]`
- `number extends unknown ? number[] : never` → `number[]`

再合并成 `string[] | number[]`。这不是 bug，而是为了让条件类型能在联合上做成员级过滤。

关掉分发的标准写法：

```ts
type ToArrayWhole<T> = [T] extends [unknown] ? T[] : never
type Whole = ToArrayWhole<string | number> // (string | number)[]
```

`Exclude` / `Extract` / `NonNullable` 都建立在分发之上：

```ts
type MyExclude<T, U> = T extends U ? never : T
type MyExtract<T, U> = T extends U ? T : never
type MyNonNullable<T> = T extends null | undefined ? never : T

type Left = MyExclude<'a' | 'b' | 'c', 'a'> // 'b' | 'c'
```

`'a'` 那一支变成 `never`，联合类型会把 `never` 吃掉，剩下 `'b' | 'c'`。

还有一个容易忽略的边界：`never` 作为裸类型参数时，分布式条件类型直接返回 `never`，不会走真假分支。

```ts
type Weird<T> = T extends string ? 'yes' : 'no'
type N = Weird<never> // never
```

条件类型也可以嵌套，用来做类型层面的 if / else if：

```ts
type TypeName<T> = T extends string
  ? 'string'
  : T extends number
    ? 'number'
    : T extends boolean
      ? 'boolean'
      : 'other'
```

和 `infer` 的关系：条件类型负责分支，`infer` 负责在匹配成功时把内部类型取出来。没有条件类型，就没有标准库里那批拆函数、拆 Promise 的工具类型。

面试收束：先写 `T extends U ? X : Y`，再用 `ToArray<string | number>` 讲分发，最后补 `[T] extends [U]` 关分发，以及 `Exclude` 如何靠 `never` 过滤。能把这四步讲顺，条件类型这题就立住了。
