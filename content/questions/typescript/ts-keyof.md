---
id: ts-keyof
title: keyof 和 typeof 在类型里怎么用？
category: TypeScript
hot: true
difficulty: medium
tags:
  - keyof
  - typeof
  - 索引访问
question: 请解释 keyof 和 typeof 的作用，并写一个根据对象 key 安全取值的函数。keyof typeof、索引访问 T[K] 和数字索引有哪些坑？
answerFocus: typeof 用在类型位置时取出值的类型；keyof 取出对象类型的键组成联合。两者结合可以写出类型安全的 get 函数，返回值跟着 key 变成 T[K]。keyof any 是 string | number | symbol。直接用 string 做索引会丢掉已知属性的精确类型，运行时也可能读到不存在的字段。数组的 keyof 会包含 number 和数组方法名。从常量对象推导联合时，常用 keyof typeof。
followUps:
  - question: keyof any 是什么？
    answer: 结果是 string | number | symbol，也就是所有可能的对象键类型。它常被用作索引键的上界，例如 Record 的键约束。业务代码里如果能写成更窄的 keyof T，就不要退回到 keyof any。
  - question: 为什么直接用 string 索引可能不安全？
    answer: 对象不一定接受任意字符串键，硬写成 string 索引会丢掉已知属性的精确类型，也可能读到并不存在的字段。优先用 keyof T 或具体字面量联合。打开 noUncheckedIndexedAccess 后，索引读取还会带上 undefined。
  - question: typeof 在类型位置和值位置有什么不同？
    answer: 值位置的 typeof 是 JavaScript 运算符，返回字符串。类型位置的 typeof 读取变量、函数、类的类型，不会生成运行时代码。对类来说，typeof MyClass 得到的是构造函数类型，实例类型要写 InstanceType 或直接用类名。
---

这两个操作符经常成对出现。先分开记：

- 类型位置的 `typeof value`：得到这个值的类型
- `keyof T`：得到 `T` 的键的联合，比如 `'id' | 'name'`
- `T[K]`：按键取出属性类型，叫索引访问

```ts
const user = {
  id: 'u1',
  name: 'Ada',
  age: 18,
}

type User = typeof user
type UserKey = keyof User // 'id' | 'name' | 'age'
type Age = User['age'] // number
```

`typeof user` 避免把手写接口和真实对象维护成两份。配置表、枚举对象、路由表都很适合这样推导。

安全取值函数是这题的落地点：

```ts
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const age = getProp(user, 'age') // number
// getProp(user, 'email') 编译失败
```

`K extends keyof T` 保证 `key` 只能是已有字段，返回值 `T[K]` 会跟着具体 key 变化。这比写成 `(obj: T, key: string): unknown` 精确得多。

从常量对象得到字面量联合：

```ts
const STATUS = {
  idle: 'idle',
  loading: 'loading',
  done: 'done',
} as const

type Status = (typeof STATUS)[keyof typeof STATUS]
// 'idle' | 'loading' | 'done'
```

这里 `typeof STATUS` 拿到对象类型，`keyof` 拿到 `'idle' | 'loading' | 'done'`，再索引访问得到值的联合。这是不用 `enum` 时的常见写法。

`keyof` 的几个边界：

```ts
type A = keyof { 0: string; name: string } // 0 | 'name'
type B = keyof string[] // number | 'length' | 'push' | ...
type C = keyof any // string | number | symbol
```

数组的 `keyof` 不只是 `number`，还包含方法和 `length`。所以“按数组键取值”时，不要随手写 `keyof T[]` 再当索引用。

如果对象带字符串索引签名：

```ts
interface Dict {
  [key: string]: number
  count: number
}

type DictKey = keyof Dict // string | number
```

数字键会被转成字符串键的一部分，`keyof` 结果变宽。读取 `dict[someString]` 时，类型是 `number`，但运行时仍可能是 `undefined`。

`in` 操作符在类型层和值层也不同。值层的 `'id' in user` 做运行时检查；映射类型里的 `[K in keyof T]` 是遍历键。面试里如果被追问，把这两层分开说即可。

面试收束：先解释 `typeof` 取类型、`keyof` 取键，再手写 `getProp`。能补上 `keyof typeof` 从常量推导联合，以及数组 `keyof` 不只是下标，这题就比较完整。
