---
id: ts-basic-types
title: TypeScript 常用基础类型有哪些？
category: TypeScript
difficulty: easy
tags:
  - 类型
  - 基础
question: 请说明 TypeScript 里常见基础类型，以及它们比 JavaScript 多解决了什么问题。类型擦除之后，运行时还剩下什么？
answerFocus: TypeScript 在 JavaScript 之上补了静态类型。string、number、boolean、null、undefined、数组、元组、对象、void、unknown、never 是最常见的基础。类型能在编译期拦住一部分明显错误，但编译后会被擦除，运行时仍是 JavaScript。所以接口入参、JSON、用户输入不能只靠类型，还要做运行时校验。能推断出来的局部类型不必处处手写，函数参数、公共接口和复杂返回值更值得写清楚。
followUps:
  - question: TypeScript 类型运行时还在吗？
    answer: 不在。类型、interface、大部分类型别名都会在编译后擦除，运行时仍是 JavaScript。enum、namespace 这类会生成运行时代码的语法除外。所以不能在运行时用 interface 做判断，只能检查真实的值和结构。
  - question: 能推断出来的类型还要手写吗？
    answer: 简单赋值通常可以推断。函数参数、公共接口、导出函数的返回值和复杂对象更值得写清楚，因为它们是模块边界。边界写清楚，内部实现就可以更多交给推断。
  - question: null 和 undefined 在 strictNullChecks 下有什么差别？
    answer: 打开严格空值检查后，null 和 undefined 不能随便赋给 string、number 这类普通类型。可选属性读出来通常是 T | undefined，空值则是 T | null。两者都要显式处理，不要指望类型系统替你兜底运行时数据。
---

TypeScript 的基础类型大多能在 JavaScript 值上找到对应物，多出来的是编译期约束，以及 `unknown`、`never`、元组、字面量类型这些更精确的描述。

常见基础：

- `string`、`number`、`boolean`、`bigint`、`symbol`
- `null`、`undefined`
- `string[]` 或 `Array<string>`
- 元组，例如 `[string, number]`
- 对象类型、函数类型
- `void`、`unknown`、`any`、`never`

字面量类型把范围收得更窄：

```ts
type Direction = 'left' | 'right'
type Dice = 1 | 2 | 3 | 4 | 5 | 6

let dir: Direction = 'left'
// dir = 'up' 报错
```

`'left'` 是 `string` 的子类型。状态机、事件名、路由名都适合用字面量联合，而不是宽泛的 `string`。

函数类型要同时看参数和返回值：

```ts
type Mapper = (input: string) => number

function mapLength(fn: Mapper) {
  return fn('vue')
}
```

`void` 表示调用方不该依赖返回值。回调写成 `() => void` 时，实现仍然可以返回一个值，这是为了兼容 `forEach` 这类 API。真正不会返回的函数才用 `never`。

数组和元组不要混：

```ts
const list: string[] = ['a', 'b']
const pair: [string, number] = ['age', 18]
```

`string[]` 不限制长度，每个元素都是 `string`。元组固定位置含义，越界访问在严格配置下会得到更谨慎的结果。

类型擦除是这题必须讲清的机制：

```ts
function greet(name: string) {
  return `hello ${name}`
}
```

编译后大约只剩 `function greet(name) { return 'hello ' + name }`。运行时不会因为参数类型写了 `string` 就自动检查。下面这种代码，类型帮不上忙：

```ts
const raw: unknown = JSON.parse(text)
```

正确做法是把 `raw` 当未知值，校验通过后再进入有类型的业务逻辑。

`any` 会关掉检查，基础类型题里也要顺带划清界限：能写具体类型就不要写 `any`；暂时不知道类型时用 `unknown`。

`object` 表示非原始值，不等于“任意对象结构”。要描述具体字段，应写出 `{ id: string }`，或使用 `interface` / `type`。

面试收束：列出常用基础类型，用字面量联合说明 TypeScript 比 JavaScript 多出来的约束，再强调类型擦除和运行时校验。不要把这题答成名词清单。
