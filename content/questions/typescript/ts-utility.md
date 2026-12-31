---
id: ts-utility
title: 常用工具类型有哪些？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 工具类型
question: 请说明 Partial、Pick、Omit、Record 的用途，并各举一个使用场景。
answerFocus: 这些工具类型基于已有类型做变换，避免重复声明。Partial 变可选，Pick 取字段，Omit 排除字段，Record 构造键值映射。
followUps:
  - question: 如何自己实现一个 Partial？
    answer: 用映射类型把每个属性变成可选：type MyPartial<T> = { [K in keyof T]?: T[K] }。
  - question: ReturnType 适合什么场景？
    answer: 当你想复用某个函数的返回类型，又不想手写一遍时很合适。比如根据工厂函数推导实例类型或接口响应类型。
---

- `Partial<User>`：更新接口时，字段都可以缺省
- `Pick<User, 'id' | 'name'>`：列表页只需要部分字段
- `Omit<User, 'password'>`：返回给前端时去掉敏感字段
- `Record<string, number>`：用字符串做键的计数表

自己实现 `Partial` 可以体现映射类型：

```ts
type MyPartial<T> = {
  [K in keyof T]?: T[K]
}
```

`ReturnType<typeof fn>` 适合从函数反推返回值，避免手写重复类型。
