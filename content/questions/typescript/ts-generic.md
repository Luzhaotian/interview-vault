---
id: ts-generic
title: 泛型解决什么问题？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 泛型
question: 什么是泛型？请举例说明它如何在保持复用的同时保留类型信息。
answerFocus: 泛型把类型当作参数，让函数、接口、类可以复用，同时根据调用方传入的类型推导出准确结果。
followUps:
  - question: 泛型约束 extends 怎么用？
    answer: 用 T extends Constraint 限制类型参数必须满足某种形状，比如必须有 length 或必须是某个键的子集。这样函数内部才能安全访问这些属性。
  - question: 什么时候不该上泛型？
    answer: 类型关系很简单、只有一两种固定情况时，直接写具体类型更清楚。为了炫技把所有函数都改成泛型，只会让报错更难读。
---

如果不用泛型，复用函数时常常只能写成 `any`，调用方就丢了类型。

```ts
function first<T>(list: T[]): T | undefined {
  return list[0]
}

const name = first(['vue', 'react']) // string | undefined
```

需要限制类型能力时，用约束：

```ts
function getId<T extends { id: string }>(item: T) {
  return item.id
}
```

如果逻辑和类型都已经固定，就不必为了“看起来高级”强行加泛型。
