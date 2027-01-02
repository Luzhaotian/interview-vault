---
id: ts-tuple
title: 元组和数组类型有什么区别？
category: TypeScript
difficulty: easy
tags:
  - 元组
  - 数组
  - 可变参数
question: 请说明元组类型的用途，以及它和普通数组类型的差别。可选元素、剩余元素、只读元组、标签元组分别怎么写？as const 为什么能把数组收成元组？
answerFocus: 元组固定长度和每个位置的类型，适合表示坐标、返回值对、useState 这种结构。普通数组只约束元素类型，不约束长度。可选元素写成 T?，剩余元素写成 ...T[]，只读元组写成 readonly [A, B]。标签元组给位置加上名字，方便阅读，不改变运行时结构。as const 会把数组收成只读元组，并保留字面量。元组可以赋给兼容的数组类型，但长度和位置信息会丢掉；反过来通常不行。越界访问在严格配置下要当成可能为空。
followUps:
  - question: 为什么 as const 能把数组收成元组？
    answer: as const 会把数组收成只读元组，并把元素收成字面量类型，长度和位置信息都会保留下来。普通数组字面量默认推断成元素联合或宽类型数组，位置信息会丢。
  - question: 可选元素和剩余元素怎么写？
    answer: 可选位置写成 [string, number?]，表示第二项可以没有。剩余元素写成 [string, ...number[]]，表示第一项是 string，后面可以跟任意多个 number。可选元素必须位于必填元素之后，除非后面还有剩余元素。
  - question: 元组为什么能赋给数组，数组却很难赋给元组？
    answer: [string, number] 可以看成元素为 string | number 的数组，所以能赋给 (string | number)[]。反过来，普通数组长度不确定，不能保证一定有两个固定位置。需要按位置使用时，应保持元组类型，不要先拓宽成数组。
---

`string[]` 表示任意长度的字符串数组，每个元素都是 `string`。`[string, number]` 是元组，第一个必须是 `string`，第二个必须是 `number`，默认长度也是 2。

```ts
const list: string[] = ['vue', 'react']
const pair: [string, number] = ['age', 18]

pair[0].toUpperCase()
pair[1].toFixed(0)
```

元组适合位置有固定含义的数据：

- 函数返回一对值，比如 `[data, error]`
- React 的 `[state, setState]`
- 坐标、范围、RGB
- 可变参数在类型层的展开

普通数组适合“一串同类数据”。如果只是列表，不要为了看起来精确而写成超长元组。

可选元素和剩余元素：

```ts
type Point2Or3 = [x: number, y: number, z?: number]
type StringThenNumbers = [label: string, ...scores: number[]]

const a: Point2Or3 = [1, 2]
const b: Point2Or3 = [1, 2, 3]
const c: StringThenNumbers = ['math', 90, 95]
```

标签 `x`、`y`、`label` 只存在于类型层，方便阅读和提示，编译后不会变成具名参数。可选元素读出来会带上 `undefined`。

只读元组：

```ts
const point: readonly [number, number] = [10, 20]
// point[0] = 11 报错
```

`as const` 得到的就是只读元组，并且元素还是字面量：

```ts
const point = [10, 20] as const
// readonly [10, 20]
```

没有 `as const` 时，`[10, 20]` 通常被推断成 `number[]`，因为数组默认可变，TypeScript 会把类型拓宽，方便你后续 `push`。

元组和数组的赋值：

```ts
const tuple: [string, number] = ['age', 18]
const arr: (string | number)[] = tuple // 可以
// const back: [string, number] = arr 不行
```

元组可以丢掉位置信息，变成更宽的数组；数组不能自动收成元组。函数如果返回 `[boolean, string]`，调用方解构时才能按位置得到精确类型。

```ts
function parse(input: string): [ok: boolean, message: string] {
  if (!input) return [false, 'empty']
  return [true, input]
}

const [ok, message] = parse('vue')
```

越界访问：

```ts
const pair: [string, number] = ['age', 18]
const third = pair[2]
```

在打开 `noUncheckedIndexedAccess` 时，这类访问会更谨慎。即使没开，也不要把元组当可变数组随便用下标。需要动态长度时，回到数组或带剩余元素的元组。

元组在泛型和可变参数里很重要：

```ts
function call<T extends unknown[]>(fn: (...args: T) => void, args: T) {
  fn(...args)
}
```

`T` 被约束成元组，才能把参数列表完整传下去。这也是 `Parameters<F>` 的结果是元组，而不是普通数组。

面试收束：先对比长度和位置约束，再写可选、剩余、只读和 `as const`。能说明元组推断为什么会被拓宽成数组，以及 `Parameters` 为什么返回元组，这题就超过了基础语法介绍。
