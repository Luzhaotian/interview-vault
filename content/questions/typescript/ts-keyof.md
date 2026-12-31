---
id: ts-keyof
title: keyof 和 typeof 在类型里怎么用？
category: TypeScript
difficulty: medium
tags:
  - keyof
  - typeof
question: 请解释 keyof 和 typeof 的作用，并写一个根据对象 key 安全取值的函数。
answerFocus: typeof 在类型位置上取出值的类型；keyof 取出对象类型的键组成联合。两者结合可以写出类型安全的 get 函数。
followUps:
  - question: keyof any 是什么？
    answer: 结果是 string | number | symbol，也就是所有可能的对象键类型。它常被用作索引键的上界。
  - question: 为什么直接用 string 索引可能不安全？
    answer: 对象不一定接受任意字符串键，硬写成 string 索引会丢掉已知属性的精确类型，也可能读到并不存在的字段。
---

- `typeof value` 用在类型上下文时，得到这个值的类型
- `keyof T` 得到 `T` 的键的联合，比如 `'id' | 'name'`

组合起来可以约束“只能按已有字段取值”：

```ts
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}
```

这样传入不存在的 key 会在编译期报错，返回值类型也会跟着 key 变化。面试时可以再对比：`Record<string, T>` 更宽松，而 `keyof` 更精确。
