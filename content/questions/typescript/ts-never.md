---
id: ts-never
title: never 类型有什么用？
category: TypeScript
difficulty: medium
tags:
  - never
  - 穷尽检查
question: 请说明 never 的含义，以及如何用它做联合类型的穷尽检查。
answerFocus: never 表示不可能出现的值。函数如果走不到终点，返回类型就是 never。把 default 分支赋给 never，可以在联合类型新增成员时让编译器报错。
followUps:
  - question: never 和 void 有什么区别？
    answer: void 表示函数没有有意义的返回值；never 表示根本不会正常结束，比如抛错或死循环。never 是所有类型的子类型。
  - question: 条件类型里 never 为什么能用来过滤成员？
    answer: 分发后，不满足条件的成员会变成 never，而联合类型里的 never 会被自动去掉，于是剩下想保留的成员。
---

`void` 表示函数没有有意义的返回值；`never` 表示根本不会正常返回，比如抛错或死循环。

更常见的用法是穷尽检查：

```ts
type Shape = 'circle' | 'square'

function area(shape: Shape) {
  switch (shape) {
    case 'circle':
      return 1
    case 'square':
      return 2
    default: {
      const exhaustive: never = shape
      return exhaustive
    }
  }
}
```

如果以后给 `Shape` 加上 `'triangle'`，`shape` 在 default 里不再是 `never`，赋值就会失败，提醒补分支。

在条件类型里，`T extends U ? never : T` 常用来从联合中剔除某些成员。
