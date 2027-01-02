---
id: ts-type-guard
title: 什么是类型守卫？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 类型守卫
  - 收窄
  - 类型谓词
question: 请说明 TypeScript 如何做类型收窄，并手写一个自定义类型守卫。类型谓词、断言函数和可辨识联合分别适合什么场景？
answerFocus: 类型守卫是在运行时检查后，让编译器把变量收窄到更具体的类型。常见方式有 typeof、instanceof、in、相等判断，以及返回 value is Type 的自定义函数。自定义守卫的判断逻辑必须真实可靠，因为编译器会按你承诺的类型继续检查。可辨识联合用共同的字面量字段配合 switch，比随手写 in 更稳。断言函数 asserts value is Type 在失败时抛错，适合入口校验；它和返回布尔值的守卫用途不同。
followUps:
  - question: 可辨识联合怎么配合 switch 使用？
    answer: 用共同的字面量字段做判别，在每个 case 里收窄到具体成员。default 里可把剩余值赋给 never，检查是否漏分支。判别字段最好是字面量联合，而不是宽泛的 string，否则收窄不稳定。
  - question: 类型守卫写错会有什么后果？
    answer: TypeScript 会按你承诺的类型继续检查，但运行时值可能根本不是那样。后续代码会在错误前提下访问属性，埋下隐患。守卫要检查到足够的字段和类型，不能只看某个属性在不在。
  - question: asserts 断言函数和 value is Type 有什么差别？
    answer: value is Type 返回布尔值，适合 if 分支里收窄。asserts value is Type 在条件不成立时抛错，调用之后的控制流里值已经被收窄。入口参数校验、不可能分支里，断言函数更直接。
---

TypeScript 只能在编译期检查。类型守卫的价值是：运行时做一次真实判断，编译器据此把后续代码里的类型变窄。

内建守卫先过一遍：

```ts
function format(value: string | number | Date) {
  if (typeof value === 'string') return value.toUpperCase()
  if (typeof value === 'number') return value.toFixed(2)
  if (value instanceof Date) return value.toISOString()
  return ''
}
```

`typeof` 处理原始类型，`instanceof` 处理类实例。跨窗口的 `instanceof` 可能失败，DOM 场景更常看 `nodeType` 或具体接口。

自定义守卫必须返回类型谓词：

```ts
interface User {
  id: string
  name: string
}

function isUser(value: unknown): value is User {
  if (typeof value !== 'object' || value === null) return false
  const record = value as Record<string, unknown>
  return typeof record.id === 'string' && typeof record.name === 'string'
}

function handle(input: unknown) {
  if (isUser(input)) {
    input.name.toUpperCase()
  }
}
```

如果只写成 `function isUser(value: unknown): boolean`，运行时判断也许正确，但 `if` 之后 `input` 仍是 `unknown`。谓词 `value is User` 才是告诉编译器“返回 true 时按 User 看”。

守卫撒谎的后果很直接：编译通过，运行时读到 `undefined` 或调用不存在的方法。所以不要写这种过宽判断：

```ts
function isUserLoose(value: unknown): value is User {
  return typeof value === 'object' && value !== null && 'id' in value
}
```

它没检查 `id`、`name` 的类型，也没检查 `name` 是否存在。

可辨识联合是另一种守卫，靠字段值收窄：

```ts
type LoadState =
  { status: 'idle' } | { status: 'success'; data: string[] } | { status: 'error'; message: string }

function render(state: LoadState) {
  switch (state.status) {
    case 'idle':
      return 'loading...'
    case 'success':
      return state.data.join(',')
    case 'error':
      return state.message
    default: {
      const exhaustive: never = state
      return exhaustive
    }
  }
}
```

`in` 也能区分对象，但字段可能碰巧同名。自己能设计数据结构时，优先可辨识联合。

断言函数适合“不满足就失败”的入口：

```ts
function assertUser(value: unknown): asserts value is User {
  if (!isUser(value)) {
    throw new Error('Expected User')
  }
}

function save(input: unknown) {
  assertUser(input)
  input.id // 已经是 User
}
```

`asserts value is User` 不返回布尔值，而是在失败时中断。调用之后的代码里，`input` 被收成 `User`。

收窄不是永久标签。把值放进 `let` 再被重新赋值，或在回调里延迟使用，都可能让守卫结果失效。需要时把收窄后的值赋给 `const`。

面试收束：先讲内建守卫和控制流，再手写 `value is User`。能指出谓词撒谎、`boolean` 返回值不会收窄，以及 `asserts` 的使用位置，这题就超过了“写个 if”的水平。
