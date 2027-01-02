---
id: ts-narrowing
title: TypeScript 怎么做类型收窄？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 类型收窄
  - 类型守卫
  - 控制流
question: 请说明常见的类型收窄方式，以及它们各自适合什么场景。收窄在赋值、闭包和可辨识联合里有哪些失效情况？
answerFocus: 收窄是控制流分析把宽类型缩小成更具体的类型。常用 typeof、instanceof、in、相等判断、可辨识联合和自定义类型谓词。收窄只在当前控制流里有效：把值赋给别的变量、放进闭包后才调用、或中途被重新赋值，都可能让收窄失效。typeof null 是 object，判断空值要直接和 null 比较。守卫如果写错，编译器仍会相信你，运行时却可能出错。
followUps:
  - question: typeof null 为什么是 object？
    answer: 这是 JavaScript 的历史行为，TypeScript 只能如实建模。判断 null 应直接写 value === null，判断对象时还要排除 null。不要指望 typeof value === 'object' 就能安全访问属性。
  - question: 自定义守卫的返回值为什么要写成 value is Type？
    answer: 这是类型谓词。函数返回 true 时，编译器会在后续分支把参数收窄成 Type。如果只返回 boolean，运行时判断也许是对的，但类型不会变窄，后面仍不能按 Type 使用。
  - question: 为什么把收窄后的值放进回调，类型又变宽了？
    answer: TypeScript 不能保证回调何时执行，期间变量可能被改掉。常见做法是先把收窄后的值赋给 const，再让闭包捕获这个常量；或者在回调里重新判断一次。
---

TypeScript 只能在编译期工作。它靠控制流分析记住：这段代码已经排除了哪些可能性。收窄之后，才能安全访问该分支的独有属性和方法。

常见手段：

```ts
function print(value: string | number) {
  if (typeof value === 'string') {
    return value.toUpperCase()
  }
  return value.toFixed(2)
}
```

- `typeof`：区分 `string`、`number`、`boolean`、`bigint`、`symbol`、`undefined`、`function`
- `instanceof`：判断类实例，注意跨 iframe 时可能失效
- `in`：看对象是否有某个属性，适合区分形状不同的对象
- `===` / `!==`：字面量、`null`、`undefined` 的精确判断
- 可辨识联合：用共同的字面量字段区分分支
- 自定义守卫：`function isUser(value: unknown): value is User`

`in` 的例子：

```ts
type Fish = { swim: () => void }
type Bird = { fly: () => void }

function move(animal: Fish | Bird) {
  if ('swim' in animal) {
    animal.swim()
    return
  }
  animal.fly()
}
```

可辨识联合更稳，因为字段是自己设计的，不依赖运行时碰巧有没有某个属性：

```ts
type Result = { status: 'ok'; data: string } | { status: 'error'; message: string }

function handle(result: Result) {
  switch (result.status) {
    case 'ok':
      return result.data
    case 'error':
      return result.message
  }
}
```

收窄会失效的几种情况，面试很爱追：

```ts
function demo(value: string | null) {
  if (value === null) return

  const later = () => {
    // value 仍是 string，因为 const 不会被改
    value.toUpperCase()
  }

  let mutable: string | null = value
  const unsafe = () => {
    // mutable 可能已被改回 null，收窄不保存在闭包里
    mutable?.toUpperCase()
  }
}
```

把联合值赋给另一个 `let` 变量后，原来的判断不会自动同步过去。重新赋值也会让收窄作废。

`unknown` 必须先收窄才能用。接口返回、`JSON.parse`、第三方回调，都应该先当 `unknown`，再用守卫缩小。

```ts
function isUser(value: unknown): value is { id: string } {
  return typeof value === 'object' && value !== null && 'id' in value
}
```

这个守卫仍然偏宽：只检查了有 `id`，没检查 `id` 是不是 `string`。生产代码里要么写完整校验，要么用 schema 库。类型谓词是你对编译器的承诺，承诺错了，后面整段代码都建立在假前提上。

`never` 可以用来检查有没有漏分支：`switch` 的 `default` 里把剩余值赋给 `never`，联合类型新增成员时这里会报错。

面试收束：先列收窄手段，再讲控制流和闭包失效，最后用手写守卫和可辨识联合落地。能指出 `typeof null` 和类型谓词撒谎的风险，这题就完整了。
