---
id: ts-infer
title: infer 是做什么的？
category: TypeScript
hot: true
difficulty: hard
tags:
  - infer
  - 条件类型
  - 工具类型
question: 请解释条件类型中的 infer，并手写 Parameters、ReturnType，以及从 Promise 或数组里拆出内部类型。
answerFocus: infer 只能写在条件类型的 extends 子句里，用来声明“如果结构匹配成功，就把其中某一块类型取出来”。它常用来拆函数参数和返回值、Promise 包裹值、数组元素、构造函数实例。匹配失败时走假分支，通常返回 never 或原类型。infer 变量的位置会影响推断结果，函数参数位置在严格函数类型下按逆变处理。能手写 MyParameters 和 Awaited 的简化版，并说明 infer 不是任意位置都能声明的通用变量。
followUps:
  - question: 分布式条件类型和 infer 是什么关系？
    answer: 分发发生在裸类型参数遇到联合类型时，和 infer 没有必然绑定。T extends (...args: infer P) => unknown 如果 T 是联合，会先对每个函数成员分别 infer，再把结果联合起来。若不想分发，把 T 包进元组：[T] extends [(...args: infer P) => unknown]。
  - question: infer 能推断多次或加约束吗？
    answer: 可以。TypeScript 4.7 起支持 infer P extends string 这种约束，匹配失败就走假分支。同一 extends 子句里也可以声明多个 infer，分别取出参数和返回值。协变位置上的多个候选会联合，逆变位置上的多个候选会交叉。
  - question: 为什么 ReturnType 对重载函数只能拿到最后一个签名？
    answer: 条件类型匹配函数时，重载会落到实现签名或最后一条可见签名，前面的重载不会被逐个 infer。需要精确拿到某一条重载时，只能手写那条签名，或避免依赖 ReturnType 去拆重载 API。
---

`infer` 不是运行时关键字，它只存在于类型层。写法固定：出现在 `T extends 某种结构 ? 使用推断结果 : 失败分支` 里。

先手写两个最常考的工具类型：

```ts
type MyParameters<T> = T extends (...args: infer P) => unknown ? P : never
type MyReturnType<T> = T extends (...args: never[]) => infer R ? R : never

type Fn = (id: string, retry: boolean) => number
type Params = MyParameters<Fn> // [id: string, retry: boolean]
type Ret = MyReturnType<Fn> // number
```

匹配过程可以口述成：如果 `T` 能看成“接收若干参数并返回某值的函数”，就把参数列表命名为 `P`，或把返回值命名为 `R`。`T` 不是函数时，结果是 `never`。

继续拆包装类型：

```ts
type UnpackPromise<T> = T extends Promise<infer U> ? U : T
type ElementOf<T> = T extends (infer U)[] ? U : never
type InstanceOf<T> = T extends new (...args: never[]) => infer I ? I : never

type A = UnpackPromise<Promise<string>> // string
type B = ElementOf<number[]> // number
type C = InstanceOf<typeof Date> // Date
```

递归就能做出简化版 `Awaited`：

```ts
type MyAwaited<T> = T extends Promise<infer U> ? MyAwaited<U> : T
```

注意 `Promise<Promise<string>>` 会被一层层剥开。真正的 `Awaited` 还要处理 thenable，面试里能讲到递归终止条件就够。

`infer` 的位置会影响结果。函数参数在 `strictFunctionTypes` 下是逆变的：联合函数类型被推断参数时，可能得到交叉类型。这是追问时的加分点，不必一上来展开。

带约束的写法：

```ts
type FirstString<T> = T extends [infer S extends string, ...unknown[]] ? S : never
type R1 = FirstString<[string, number]> // string
type R2 = FirstString<[number, string]> // never
```

如果元组第一项不是 `string`，约束失败，走假分支。

常见坑：

- 把 `infer` 写到 `extends` 外面，语法就不成立
- 对联合类型期望“整体匹配”，却忘了裸类型参数会分发
- 用 `ReturnType` 去拆重载函数，只能拿到最后一条签名
- 在假分支返回原类型还是 `never`，要想清楚调用方怎么用

和 `typeof` 的分工：`typeof fn` 拿到的是整个函数类型，`infer` 是从已有类型结构里再拆出一块。两者常一起出现：`MyParameters<typeof fetchUser>`。

面试收束：先写出 `Parameters` / `ReturnType`，再补一个 Promise 或元组的例子。被问到分发，就说明裸类型参数和 `[T]` 包一层的差别。不要把 `infer` 说成运行时反射，它只是条件类型里的模式匹配。
