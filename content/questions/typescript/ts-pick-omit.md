---
id: ts-pick-omit
title: Pick、Omit、Record 怎么用？
category: TypeScript
hot: true
difficulty: easy
tags:
  - Pick
  - Omit
  - Record
  - 工具类型
question: 请说明 Pick、Omit、Record 分别解决什么问题，并写出它们的实现思路。Omit 和 Exclude 有什么不同？Record 读取时为什么可能拿到 undefined？
answerFocus: Pick 从已有类型里挑出部分属性，Omit 去掉部分属性，Record 用一组键快速构造对象类型。它们都是在复用类型，源类型一改，派生类型跟着变。Pick 的实现是约束键后做映射；Omit 可以看成 Pick 加上 Exclude；Record 则是按键联合映射到同一值类型。Omit 删的是对象字段，Exclude 删的是联合成员。Record 用 string 做键时，读取结果在类型上往往被当成一定有值，运行时却可能是 undefined。
followUps:
  - question: Omit 和 Exclude 有什么不同？
    answer: Omit 作用在对象类型的属性上，删的是键；Exclude 作用在联合类型成员上，删的是联合分支。Omit<User, 'password'> 得到少一个字段的对象；Exclude<'a' | 'b', 'a'> 得到 'b'。实现 Omit 时，通常先 Exclude<keyof T, K>，再 Pick 剩下的键。
  - question: Record<string, User> 有什么注意点？
    answer: 它表示任意字符串键都对应 User。读取时编译器会认为一定有值，运行时却可能是 undefined。打开 noUncheckedIndexedAccess 后，这种索引会变成 User | undefined。键的范围如果能写成联合，就不要退回到 string。
  - question: Pick 的第二个类型参数为什么要 extends keyof T？
    answer: 这样传入不存在的键会在编译期报错。如果写成 string，调用方可以挑一个对象上没有的字段，得到的类型也不再可靠。约束之后，Pick 才能真正复用源类型的键。
---

这三个工具类型都很常用，核心都是复用已有类型，而不是把字段再抄一遍。

```ts
interface User {
  id: string
  name: string
  password: string
  age?: number
}

type UserPreview = Pick<User, 'id' | 'name'>
type UserWithoutPassword = Omit<User, 'password'>
type UserMap = Record<string, UserPreview>
```

- `Pick` 适合做展示模型、列表项，只留下当前场景需要的字段
- `Omit` 适合去掉敏感字段，或创建时还不该出现的 `id`
- `Record` 适合字典、映射表、按状态索引的配置

源类型改了，比如 `User` 新增 `email`，`Pick<User, 'id' | 'name'>` 不用跟着改；`Omit<User, 'password'>` 会自动带上新字段。这就是复用的价值。

实现思路要能手写：

```ts
type MyPick<T, K extends keyof T> = {
  [P in K]: T[P]
}

type MyExclude<T, U> = T extends U ? never : T

type MyOmit<T, K extends keyof T> = MyPick<T, MyExclude<keyof T, K>>

type MyRecord<K extends keyof any, V> = {
  [P in K]: V
}
```

`Pick` 先保证 `K` 是 `T` 的键，再按这些键取出属性类型。`Omit` 先从 `keyof T` 里去掉不要的键，再 `Pick` 剩下的。`Record` 则不依赖某个源对象，而是用键的联合直接造对象类型。

`Record` 的键不必是 `string`：

```ts
type Role = 'admin' | 'editor' | 'guest'
type RoleLabel = Record<Role, string>

const labels: RoleLabel = {
  admin: '管理员',
  editor: '编辑',
  guest: '访客',
}
```

这种写法要求三个键都在。漏写 `guest` 会报错，比 `{ [key: string]: string }` 更安全。

读取陷阱：

```ts
const map: Record<string, UserPreview> = {}
const user = map['missing']
user.name // 类型上认为 user 是 UserPreview，运行时却是 undefined
```

如果业务上键不一定存在，更诚实的类型是 `Partial<Record<string, UserPreview>>`，或打开 `noUncheckedIndexedAccess`。`Map<string, UserPreview>` 的 `get` 本身就会返回 `UserPreview | undefined`，有时比 `Record` 更贴近运行时。

`Omit` 的第二个参数不必严格是 `keyof T`。标准库允许传入更宽的键，方便去掉“可能存在的字段”。自己实现时如果写成 `K extends keyof T`，会更严，也更容易在面试里讲清楚。

和 `Partial` 组合很常见：

```ts
type UserPatch = Partial<Omit<User, 'id' | 'password'>>
```

更新接口里，`id` 走路径参数，`password` 走单独流程，其余字段都可以只传一部分。

面试收束：先讲三个类型各自删什么、留什么、造什么，再手写 `Pick` 和 `Omit` 的实现。能区分 `Omit` 与 `Exclude`，并指出 `Record<string, T>` 的空值风险，这题就够了。
