---
id: ts-assertion
title: 类型断言是什么？什么时候不该用？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 断言
  - as
  - 类型安全
question: 请说明 as 类型断言和尖括号断言的作用，以及它和真正类型校验、satisfies 的区别。什么时候双重断言和 non-null 断言特别危险？
answerFocus: 类型断言是告诉编译器按这个类型看，它不会在运行时检查或转换值。确定局部类型时可以用，不确定的外部数据不该靠断言蒙混过去。as 和尖括号语法作用相同，TSX 里只能用 as。satisfies 会做校验并保留推断，断言则直接改写编译器看到的类型。as unknown as Target 会拆掉两边检查，non-null 断言会把 null 和 undefined 强行去掉，写错时运行时立刻出问题。能收窄就收窄，外部数据先校验，断言只留给你确实掌握的局部场景。
followUps:
  - question: as any 有什么风险？
    answer: 它几乎关掉了这一段的类型检查，后面更容易把错误带到运行时。any 还可能继续污染后续推断。实在需要过渡时，把范围缩到最小，并尽快收回到 unknown 或具体类型。
  - question: 从接口拿到的数据能直接 as 成业务类型吗？
    answer: 不建议只靠断言。外部数据应先做运行时校验，再进入有类型的业务代码。断言只能骗过编译器，接口字段缺失、类型变化时，页面仍会在使用处炸掉。
  - question: non-null 断言 ! 适合什么场景？
    answer: 你已经在控制流之外保证值一定存在，但编译器看不出来时，可以少量使用，比如初始化后的 DOM 节点。它不会做空值检查。更稳妥的是显式判断、抛错，或把类型改成真正可能为空。
---

类型断言不是类型转换。`value as string` 不会把值变成字符串，只是让编译器在后续代码里把 `value` 当成 `string`。

```ts
const input = document.querySelector('#name') as HTMLInputElement
input.value = 'Ada'
```

这里你比编译器更清楚：这个选择器对应的就是输入框。`querySelector` 的返回类型是 `Element | null`，不断言就无法直接读 `value`。代价是：如果节点不存在，或其实是别的元素，运行时仍会出错。更稳的写法是先判空，再判断节点类型。

两种断言语法：

```ts
const a = value as string
const b = <string>value // TSX 里不能用，会和 JSX 冲突
```

React 项目一律用 `as`。

断言和真正校验的差别：

```ts
function parseUser(raw: unknown) {
  const user = raw as { id: string }
  return user.id.toUpperCase()
}
```

这段代码编译能过。`raw` 如果是 `null`、字符串或缺少 `id`，运行时照样炸。正确顺序是：

1. 能用 `typeof`、`in`、自定义守卫收窄，就先收窄
2. 外部数据先做运行时校验
3. 断言只留给局部、你掌握实现的场景

和 `satisfies` 对比：

```ts
const config = {
  port: 8080,
} satisfies Record<string, number>

const forced = {
  port: 8080,
} as Record<string, number>
```

`satisfies` 会检查 `port` 是不是 `number`，并保留对象自己的推断。`as` 则是命令编译器按目标类型看，检查更松，还可能把字面量信息抹掉。

双重断言是高风险写法：

```ts
const value = '123' as unknown as number
```

先断言成 `unknown`，再断言成 `number`，两边的兼容性检查都被绕开了。除非在写测试替身或处理极端类型体操，业务代码里应视为危险信号。

`!` 是另一种断言：

```ts
const el = document.querySelector('#app')!
el.innerHTML = 'ready'
```

它告诉编译器“这里不是 `null` / `undefined`”。编译后感叹号消失，如果节点真的不存在，就是普通的运行时错误。

`as const` 名字里有 `as`，但它是 const 断言，作用是把值收成只读字面量，不是把类型强行改成另一个不相关的类型。面试里如果被问到，要把它和普通断言分开。

面试收束：先定性断言只改编译器视角、不改运行时值，再给出使用顺序：收窄、校验、最后才断言。能指出双重断言和 `!` 的风险，以及它和 `satisfies` 的差别，这题就完整了。
