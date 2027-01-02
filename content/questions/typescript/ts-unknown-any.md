---
id: ts-unknown-any
title: any 和 unknown 有什么区别？
category: TypeScript
hot: true
difficulty: easy
tags:
  - any
  - unknown
  - 类型安全
question: any 和 unknown 分别适合什么场景？为什么更推荐 unknown？它们和 never、类型断言是什么关系？
answerFocus: any 会关闭类型检查，几乎可以赋值给任何类型，也可以被当成任何类型使用。unknown 是最宽的安全类型，什么都能接住，但使用前必须先收窄或断言。接口返回、JSON.parse、第三方回调这类“先拿到再确认”的数据，优先用 unknown。any 只留给迁移旧代码或临时打通类型。never 是最窄的类型，表示不可能出现的值，和 unknown 正好相对。把 unknown 直接 as 成业务类型，等于绕过了 unknown 的意义。
followUps:
  - question: never 和 unknown 有什么区别？
    answer: unknown 是最宽的安全类型，什么都能赋给它，但它不能直接赋给别的具体类型，用之前必须收窄。never 是所有类型的子类型，表示空集，通常来自抛错、死循环或穷尽检查后剩下的不可能分支。unknown 什么都能接，never 什么值都没有。
  - question: unknown 能直接调用方法或传给 string 参数吗？
    answer: 不能。unknown 只能赋给 unknown 或 any。要调用 toUpperCase，必须先 typeof 判断成 string，或自己写类型守卫。这正是它比 any 安全的原因。
  - question: 什么时候 as 断言可以接受？
    answer: 你确实比编译器更清楚局部类型时可以用，比如断言 DOM 节点。外部输入不该靠断言蒙混过去，应先做运行时校验。as unknown as Target 这种双重断言会把两边的检查都拆掉，风险最高。
---

`any` 和 `unknown` 都能接住任意值，差别在“接住之后还让不让你乱用”。

```ts
function fromAny(value: any) {
  value.toUpperCase() // 编译通过，运行时可能炸
  const n: number = value // 也能赋给 number
}

function fromUnknown(value: unknown) {
  // value.toUpperCase() 报错
  if (typeof value === 'string') {
    value.toUpperCase()
  }
}
```

`any` 会沿着赋值链传播：一个 `any` 可以污染后续推断，让周围代码也失去检查。`unknown` 不会，它强迫你在边界处把类型问清楚。

推荐用法：

```ts
function parseUser(raw: unknown): { id: string } {
  if (typeof raw === 'object' && raw !== null && 'id' in raw && typeof raw.id === 'string') {
    return { id: raw.id }
  }
  throw new Error('Invalid user')
}

const data: unknown = JSON.parse(text)
const user = parseUser(data)
```

`JSON.parse` 的返回值在较新的类型定义里已经是 `any` 或需要自己标注。更稳妥的做法是立刻收成 `unknown`，再交给校验函数。不要 `as User` 一下了事。

和断言的关系：

```ts
const value: unknown = getInput()
const name = value as string // 编译器放行，运行时不检查
```

断言比收窄省事，也把责任完全交给你。外部数据、缓存、`postMessage`、本地存储读出来的内容，都应该先校验。断言只留给你掌握实现细节的局部场景。

`any` 仍有位置：

- 渐进迁移 JavaScript 项目
- 类型实在描述不动的第三方边缘 API
- 需要暂时关掉某一小段检查

即便如此，也尽量把 `any` 关在边界模块里，不要让它漏进核心业务类型。`noImplicitAny` 打开后，至少不会悄悄出现隐式 `any`。

`never` 经常被拿来对比：

- `unknown`：所有值的集合，最宽
- `never`：没有任何值的集合，最窄
- 任何类型都可以赋给 `unknown`
- `never` 可以赋给任何类型

函数如果总是抛错，返回类型是 `never`。条件类型里用 `never` 过滤联合成员，也是因为它在联合中会被丢掉。

面试收束：一句话先定性——`any` 是放弃检查，`unknown` 是承认未知。再写一段 `unknown` 收窄，并说明为什么 `JSON.parse` 后不要直接断言。最后用 `never` 做对照，避免把三个顶层类型讲混。
