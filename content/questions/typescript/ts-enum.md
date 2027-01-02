---
id: ts-enum
title: enum 和联合类型怎么选？
category: TypeScript
hot: true
difficulty: medium
tags:
  - enum
  - 联合类型
  - as const
question: 请比较 TypeScript enum、字符串联合类型和 as const 对象。数字枚举、字符串枚举、const enum 在编译产物、反向映射和类型安全上有什么差别？
answerFocus: 字符串联合类型更轻，编译后不会多出运行时代码，也更容易和普通字符串协作。enum 会生成真实对象，适合需要运行时遍历、反向映射或和现有枚举风格保持一致的场景。数字枚举允许反向映射，也可能被任意数字赋值，类型检查更松。const enum 会在编译时内联，不能反向映射，在 isolatedModules、verbatimModuleSyntax 和跨包声明场景容易出问题。只约束一组字符串时，优先联合类型或 as const 对象。
followUps:
  - question: const enum 有什么限制？
    answer: 它会在编译时被内联成字面量，不能反向映射，也不能在运行时遍历。isolatedModules、babel、某些打包器和跨项目声明消费时容易出问题。很多团队因此更倾向普通对象加联合类型，或保留普通 enum。
  - question: 为什么数字 enum 更容易用错？
    answer: 数字枚举允许反向映射，编译后对象里既有 Name -> 0，也有 0 -> Name。更危险的是，旧版本里任意 number 都可能被当成该枚举传入。字符串枚举不会反向映射，也不能把普通字符串随便塞进去，通常更安全、更好调试。
  - question: as const 对象如何替代 enum？
    answer: 先写 const Status = { Idle: 'idle', Loading: 'loading' } as const，再用 typeof 和 keyof 取出值的联合。这样既有可引用的运行时常量，又没有 enum 的额外语义。需要反向查找时，自己建一张表，比依赖数字枚举的反向映射更可控。
---

三种写法都能表示“一组有限状态”，但编译产物和类型严格程度不同。

字符串联合最轻：

```ts
type Status = 'idle' | 'loading' | 'done'

function setStatus(status: Status) {}
setStatus('loading')
```

它只存在于类型层，编辑器能提示可选值，打包后也不会多出一个对象。和接口字段、URL 参数、后端返回的字符串也最容易对齐。

`enum` 会生成真实对象：

```ts
enum Status {
  Idle = 'idle',
  Loading = 'loading',
  Done = 'done',
}

Status.Idle // 'idle'
```

字符串枚举编译后大约是：

```js
var Status
;(function (Status) {
  Status['Idle'] = 'idle'
  Status['Loading'] = 'loading'
  Status['Done'] = 'done'
})(Status || (Status = {}))
```

适合需要运行时遍历、或团队已经统一用枚举表达状态机的项目。它不能把普通 `'idle'` 随便赋给枚举，除非类型兼容规则允许，这一点比数字枚举严。

数字枚举是坑最多的：

```ts
enum Direction {
  Up, // 0
  Down, // 1
}

Direction.Up // 0
Direction[0] // 'Up'
```

反向映射方便调试，也让对象里多了一倍键。历史上数字枚举可以和 `number` 互相流动，任意数字都可能被传进去。新代码如果还用枚举，优先字符串枚举。

`const enum` 会内联：

```ts
const enum Kind {
  A = 'a',
}

const kind = Kind.A // 编译后常常直接变成 'a'
```

内联减少运行时对象，但有代价：

- 不能 `Kind[x]` 反向查，也不能可靠遍历
- `isolatedModules` 下，单文件编译看不到 const enum 的完整信息
- 声明文件和实现如果不同步，下游会拿到错误的值
- `verbatimModuleSyntax`、某些打包链路不鼓励这种跨文件内联

很多业务约束其实不需要 `enum` 关键字。`as const` 对象是更常见的替代：

```ts
const StatusMap = {
  Idle: 'idle',
  Loading: 'loading',
  Done: 'done',
} as const

type Status = (typeof StatusMap)[keyof typeof StatusMap]
```

这样既有 `StatusMap.Idle` 这种引用，又得到 `'idle' | 'loading' | 'done'`。

怎么选：

- 只约束一组字符串，联合类型足够
- 需要运行时常量，又不想引入 enum 语义，用 `as const` 对象
- 需要和现有 TypeScript / 后端枚举风格一致，或依赖反向映射，再用 `enum`
- 尽量避免数字枚举和跨包 `const enum`

`preserveConstEnums`、`erasableSyntaxOnly` 这类编译选项会进一步限制枚举能不能出现在“可擦除语法”里。面试被问到工程配置时，可以补一句：枚举是 TypeScript 特有的运行时语法，不是纯类型。

面试收束：先对比三种写法的编译产物，再讲数字枚举反向映射和 `const enum` 内联的风险。最后给出选择顺序：联合类型优先，其次 `as const` 对象，最后才是字符串 `enum`。
