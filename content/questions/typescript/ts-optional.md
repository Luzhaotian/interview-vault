---
id: ts-optional
title: 可选属性和可选参数怎么写？
category: TypeScript
difficulty: easy
tags:
  - 可选
  - undefined
  - exactOptionalPropertyTypes
question: 请说明 TypeScript 里 `?` 用在属性和参数上分别表示什么。可选、undefined、null 有什么差别？exactOptionalPropertyTypes 会带来什么变化？
answerFocus: `?` 表示这个属性或参数可以缺席。读取可选属性时结果通常是 T | undefined，使用前要收窄。可选表示可以没有这个键，不自动等于值可以是 null。函数可选参数通常放在必填参数后面，也可以用默认参数。开启 exactOptionalPropertyTypes 后，可选属性不能再被显式赋成 undefined，除非类型里写了 undefined。不要把“键不存在”和“键存在但值是空”完全混为一谈。
followUps:
  - question: 可选属性写成 name?: string 后，能赋 null 吗？
    answer: 默认不能，除非类型写成 string | null。可选表示可以缺席，不自动等于 null。如果业务上空值和缺席含义不同，类型里要把两者分开，运行时判断也要分开。
  - question: 函数可选参数为什么通常放在后面？
    answer: 因为调用时按位置传参。必填参数放前面，调用方才不容易传错。如果可选参数在前、必填参数在后，调用方往往只能显式传 undefined 占位，可读性很差。
  - question: 默认参数和可选参数有什么不同？
    answer: 可选参数在函数体内通常是 T | undefined，要自己处理缺席。默认参数在调用方不传时会补上默认值，函数体内可以按 T 使用。对外类型上，带默认值的参数常常表现为可选。
---

`?` 表达的是“可以不出现”，不是“值是空”。这个差别在表单、接口补丁和函数签名里都很常见。

属性上：

```ts
interface User {
  id: string
  nickname?: string
}

const a: User = { id: 'u1' }
const b: User = { id: 'u2', nickname: 'Ada' }

function printName(user: User) {
  // user.nickname.toUpperCase() 报错，可能是 undefined
  return user.nickname?.toUpperCase() ?? 'anonymous'
}
```

`nickname?: string` 读出来的类型是 `string | undefined`。在 `strictNullChecks` 下，必须先收窄或用可选链。

参数上：

```ts
function greet(name: string, title?: string) {
  return title ? `${title} ${name}` : name
}

greet('Ada')
greet('Ada', 'Dr')
```

`title` 在函数体内是 `string | undefined`。如果给了默认值，体内就可以按 `string` 用：

```ts
function greetWithDefault(name: string, title = 'Mx') {
  return `${title} ${name}`
}
```

可选、`undefined`、`null` 要分开建模：

```ts
interface Patch {
  nickname?: string // 可以不传这个字段
  avatar: string | null // 必须有这个字段，值可以是 null
  bio: string | undefined // 字段通常要出现，值可以是 undefined
}
```

接口更新里，这三种含义经常不同：没传表示不改，传 `null` 表示清空，传字符串表示覆盖。类型如果全写成 `string | null | undefined`，调用方和实现方都会更难对齐。

`exactOptionalPropertyTypes` 会让可选更严格：

```ts
interface User {
  nickname?: string
}

const user: User = { nickname: undefined }
```

默认配置下，很多项目允许给可选属性显式赋 `undefined`。打开 `exactOptionalPropertyTypes` 后，上面这种写法会报错，除非类型写成 `nickname?: string | undefined`。它更接近“可选就是键可以不存在”。

索引访问和可选也有关系。`noUncheckedIndexedAccess` 打开后，`list[0]` 会变成 `T | undefined`，因为数组可能是空的。这和属性上的 `?` 不是同一个语法，但处理方式一样：先判断再使用。

对象解构时，可选属性同样要给默认值或判空：

```ts
function render({ nickname = 'anonymous' }: User) {
  return nickname
}
```

面试收束：先说明 `?` 表示缺席，再把可选、`undefined`、`null` 三种含义分开。能提到读取结果带 `undefined`，以及默认参数和 `exactOptionalPropertyTypes`，这题就超过了语法介绍。
