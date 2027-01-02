---
id: ts-never
title: never 类型有什么用？
category: TypeScript
hot: true
difficulty: medium
tags:
  - never
  - 穷尽检查
  - 条件类型
question: 请说明 never 的含义，以及如何用它做联合类型的穷尽检查。它和 void、unknown 有什么区别？在条件类型里为什么能过滤成员？
answerFocus: never 表示不可能出现的值，是所有类型的子类型，也是空联合。函数如果走不到正常返回，比如抛错或死循环，返回类型就是 never。把 switch 的 default 分支赋给 never，可以在联合类型新增成员时让编译器报错。void 表示没有有意义的返回值，调用方仍可能忽略它；never 表示根本不会正常结束。条件类型分发后，不满足的成员变成 never，联合里的 never 会被自动去掉，于是完成过滤。
followUps:
  - question: never 和 void 有什么区别？
    answer: void 表示函数没有有意义的返回值，调用方不该依赖它的结果，但函数确实返回了。never 表示根本不会正常结束，比如抛错、死循环，或类型上已经无路可走。void 函数可以赋值给返回 void 的回调；never 可以赋给任何类型，因为空集是所有集合的子集。
  - question: 条件类型里 never 为什么能用来过滤成员？
    answer: 分发后，不满足条件的成员会变成 never，而联合类型里的 never 会被自动去掉，于是剩下想保留的成员。Exclude、Extract、NonNullable 都靠这个性质。单独的 never 不会被“去掉”，它本身就是结果。
  - question: 为什么 never 是所有类型的子类型？
    answer: 因为它是空集，没有任何值能拿出来违反目标类型的约束。所以 never 可以赋给 string、number 或任意对象类型。反过来，除了 never 自己，其他类型都不能赋给 never。
---

`never` 是类型系统里的空集：没有任何值属于 `never`。它常出现在三个地方：不可能的返回、穷尽检查、条件类型过滤。

先看返回值：

```ts
function fail(message: string): never {
  throw new Error(message)
}

function loop(): never {
  while (true) {}
}
```

这两个函数都不会正常把值交回调用方。`void` 函数则不同，它执行完会回到调用方，只是没有可用结果。

穷尽检查是面试里最常写的用法：

```ts
type Shape = { kind: 'circle'; radius: number } | { kind: 'square'; size: number }

function area(shape: Shape) {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2
    case 'square':
      return shape.size ** 2
    default: {
      const exhaustive: never = shape
      return exhaustive
    }
  }
}
```

当前两个分支处理完后，`shape` 在 `default` 里会被收成 `never`。如果以后给 `Shape` 加上 `{ kind: 'triangle'; ... }`，`shape` 在 `default` 里不再是 `never`，赋值失败，提醒你补分支。这比靠运行时掉进 `default` 更早暴露问题。

条件类型里的过滤：

```ts
type MyExclude<T, U> = T extends U ? never : T
type Rest = MyExclude<'a' | 'b' | 'c', 'a' | 'b'> // 'c'
```

联合类型会分发：`'a'` 和 `'b'` 变成 `never`，`'c'` 留下。`never` 在联合中消失，所以结果是 `'c'`。`NonNullable<T>` 也是同一套路：`T extends null | undefined ? never : T`。

几个容易混的赋值关系：

```ts
let n: never
let s: string = n // 可以
// n = 'hello' // 不行

function accept(value: string | never) {
  // 等价于 string，因为 never 在联合里被去掉
}
```

`string | never` 就是 `string`。`string & never` 则是 `never`。交叉类型遇到不可能同时满足的成员，也会得到 `never`，比如 `string & number`。

`never` 作为裸类型参数传给分布式条件类型时，结果直接是 `never`，不会进入真假分支。写通用条件类型时，如果输入可能是 `never`，要单独考虑这个边界。

和 `unknown` 对照：

- `unknown`：什么值都能放进来，用之前必须收窄
- `never`：什么值都放不进来，通常表示控制流已经无法到达

面试收束：先说空集，再手写 `switch` + `never` 穷尽检查，最后说明条件类型如何靠 `never` 过滤联合成员。能把 `void` 和 `never` 分开，这题就不会停留在背定义。
