---
id: ts-deep-partial
title: 如何实现 DeepPartial？
category: TypeScript
difficulty: hard
tags:
  - 工具类型
  - 递归
  - 映射类型
question: 请手写一个 DeepPartial，把对象及其嵌套对象的属性都变成可选，并说明数组、元组和函数要怎么处理。遇到联合类型和递归过深时要注意什么？
answerFocus: 用映射类型把当前层属性变成可选，再对属性值递归。数组要映射到元素类型，元组要按位置递归，函数和原始类型直接返回，避免把函数也拆开。Date、Map、Set 这类内置对象通常也应停止递归。T 是联合类型时，条件类型会分发，每个成员各自变成 DeepPartial。递归过深可能触达编译器深度限制，需要终止条件或改成有限层。Partial 只处理第一层，这是它和 DeepPartial 的本质差别。
followUps:
  - question: DeepReadonly 和它有什么相似之处？
    answer: 两者都是递归映射：DeepPartial 把每层属性变成可选，DeepReadonly 把每层属性变成只读。实现上都要处理对象、数组、元组和终止条件。函数通常保持原样，不要把参数和返回值一起改掉。
  - question: 遇到联合类型时要注意什么？
    answer: 递归工具类型碰到联合时可能被分发，结果变成每个成员各自变换后再联合。若要保持整体结构，需要先用元组包一层关掉分发。可辨识联合被分发后通常仍然可用，但中间结果会更难读。
  - question: 为什么不能对所有 object 都直接递归？
    answer: TypeScript 里数组、函数、Date 都是 object。如果一律按对象映射，函数会被改成奇怪的可选对象，Date 的方法也会被拆开。必须先把这些特殊结构拦下来，再处理普通对象。
---

`Partial<T>` 只处理第一层。嵌套表单、深层配置要变成草稿时，需要递归的 `DeepPartial`。

先写一个面试里够用的版本：

```ts
type Primitive = string | number | boolean | bigint | symbol | null | undefined

type DeepPartial<T> = T extends Primitive
  ? T
  : T extends (...args: never[]) => unknown
    ? T
    : T extends ReadonlyArray<infer U>
      ? Array<DeepPartial<U>>
      : T extends object
        ? { [K in keyof T]?: DeepPartial<T[K]> }
        : T
```

逐条解释终止和分支：

- 原始类型直接返回
- 函数保持原样，否则参数和返回值会被错误改写
- 数组递归到元素，而不是把数组当成普通对象去映射 `length`、`push`
- 普通对象把每个属性变成可选，并继续递归

使用效果：

```ts
interface Page {
  title: string
  author: {
    name: string
    address: { city: string }
  }
  tags: string[]
}

type Draft = DeepPartial<Page>
// title?: string
// author?: { name?: string; address?: { city?: string } }
// tags?: Array<string>
```

元组要比普通数组更小心。`[string, number]` 如果走 `ReadonlyArray<infer U>`，会先被收成 `(string | number)[]`，位置信息丢掉。更完整的写法可以单独处理元组：

```ts
type DeepPartialTuple<T extends readonly unknown[]> = {
  [K in keyof T]?: DeepPartial<T[K]>
}
```

`Date`、`RegExp`、`Map`、`Set` 通常也不该按普通对象拆：

```ts
type BuiltIn = Date | RegExp | Map<unknown, unknown> | Set<unknown>

type DeepPartialSafe<T> = T extends Primitive | BuiltIn
  ? T
  : T extends (...args: never[]) => unknown
    ? T
    : T extends ReadonlyArray<infer U>
      ? Array<DeepPartialSafe<U>>
      : T extends object
        ? { [K in keyof T]?: DeepPartialSafe<T[K]> }
        : T
```

联合类型会分发：

```ts
type Result = DeepPartial<{ a: string } | { b: number }>
// DeepPartial<{ a: string }> | DeepPartial<{ b: number }>
```

多数场景这正是想要的。如果某个工具类型必须把联合当整体，就要先 `[T] extends [object]` 关掉分发，再决定怎么映射。

递归深度是工程上的真实限制。类型套太深时，TypeScript 可能报 “Type instantiation is excessively deep”。这时可以改成有限层 `DeepPartial2`，或在业务里只把真正需要草稿化的那几层展开。

`DeepReadonly` 几乎同构，只是把 `?` 换成 `readonly`，并且通常连可选性一起保留：

```ts
type DeepReadonly<T> = T extends Primitive
  ? T
  : T extends (...args: never[]) => unknown
    ? T
    : T extends ReadonlyArray<infer U>
      ? ReadonlyArray<DeepReadonly<U>>
      : T extends object
        ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
        : T
```

面试收束：先写出对象递归，再主动补上函数、数组、原始类型三个终止条件。被问到元组、内置对象或联合分发时再展开。不要一上来交一份没有终止条件、会把函数也映射掉的实现。
