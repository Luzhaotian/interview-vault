---
id: ts-strict
title: TypeScript 的 strict 模式主要检查什么？
category: TypeScript
hot: true
difficulty: medium
tags:
  - strict
  - tsconfig
  - strictNullChecks
question: 请说明开启 strict 后，项目里通常会多出哪些约束。strictNullChecks、noImplicitAny、strictFunctionTypes 分别拦住什么问题？老项目怎么渐进打开？
answerFocus: strict 会打开一组严格检查，常见包括 noImplicitAny、strictNullChecks、strictFunctionTypes、strictBindCallApply、strictPropertyInitialization、noImplicitThis 等。它让隐式 any、空值和函数参数不兼容更早暴露，而不是拖到运行时。strictNullChecks 最能减少读到空属性才报错的问题。strictFunctionTypes 让函数参数按逆变检查，事件回调和数组方法更容易暴露不安全赋值。老项目可以先开其中几项，再按模块收紧，新项目默认应该打开。
followUps:
  - question: strictNullChecks 为什么最有用？
    answer: 它让 null 和 undefined 不能随便赋给普通类型。很多“读到空属性才报错”的问题，会提前在编译期出现。关闭它时，string 也能接受 null，类型看起来简单，运行时却更脆。
  - question: 老项目不敢开 strict 怎么办？
    answer: 可以先开其中几项，比如 noImplicitAny 和 strictNullChecks，再按模块逐步收紧。也可以用局部 tsconfig 或先把新目录纳入严格检查。一次改完全仓库通常会淹没在错误里，反而推进不下去。
  - question: strictFunctionTypes 为什么说函数参数是逆变的？
    answer: 如果一个回调承诺能处理 Animal，你就不能把它当成只处理 Dog 的回调来用，因为调用方可能传入 Cat。strictFunctionTypes 会对函数类型参数做这种更严的检查。方法参数在历史上更宽松，这是为了兼容一些 DOM 和数组 API。
---

`strict: true` 不是单一规则，而是一组检查的总开关。面试时至少能说到下面几项，并各举一个会报错的例子。

`noImplicitAny`：不允许悄悄变成 `any`。

```ts
function log(value) {
  console.log(value)
}
```

参数没写类型，也推不出来时，严格模式下会报错。这能挡住一大片“先跑起来再说”留下的无类型边界。

`strictNullChecks`：空值必须显式处理。

```ts
function len(text: string) {
  return text.length
}

// len(null) 在严格模式下报错
```

关闭这项时，`null` 和 `undefined` 几乎可以赋给任何类型，类型系统对最常见的运行时错误几乎失明。打开后，可选属性、查找结果、DOM 查询都必须先收窄。

`strictFunctionTypes`：函数参数检查更严。

```ts
type Handler = (value: string | number) => void

const handleString = (value: string) => {
  value.toUpperCase()
}

// const handler: Handler = handleString 报错
```

`Handler` 可能传入 `number`，但 `handleString` 只能安全处理 `string`。如果允许这样赋值，调用时就会在运行时炸掉。方法写法 `{ handle(value: string): void }` 在同样场景下可能更宽松，这是兼容性留下的差别。

`strictBindCallApply`：`call`、`bind`、`apply` 的参数要和函数签名对上，不能再靠 `any` 混过去。

`strictPropertyInitialization`：类属性要在构造时完成初始化，或明确写成可选、明确赋值断言。

```ts
class User {
  name: string
  constructor(name: string) {
    this.name = name
  }
}
```

如果 `name` 既没在声明时赋值，也没在构造函数里赋值，严格模式会报错。它逼你面对“对象刚 new 出来时字段可能是空的”这个问题。

`noImplicitThis`：`this` 隐式变成 `any` 时会报错，常见于把方法拆出来当回调。

`useUnknownInCatchVariables` 在较新版本里也会随严格模式打开：`catch (error)` 里的 `error` 是 `unknown`，不能直接当 `Error` 用，要先收窄。

`alwaysStrict` 会让输出文件带上 JS 的 `"use strict"`，这和类型层的 `strict` 相关但不是一回事。面试里点到即可。

还有几项经常和严格工程一起开，但不全部包含在 `strict` 里：

- `noUncheckedIndexedAccess`：索引读取带上 `undefined`
- `exactOptionalPropertyTypes`：可选属性不能随便赋 `undefined`
- `noImplicitOverride`：重写父类方法必须写 `override`

老项目迁移建议：先开 `noImplicitAny` 和 `strictNullChecks`，修边界和空值；再开函数类型和类属性检查。不要为了零错误长期关严格模式，否则 TypeScript 只能提供很薄的一层提示。

面试收束：先说明 `strict` 是一组开关，再重点讲空值、隐式 any 和函数参数逆变。最后给出渐进打开的路径，说明类型错误提前出现，是为了减少线上的空值和乱传参。
