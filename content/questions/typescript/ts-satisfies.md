---
id: ts-satisfies
title: satisfies 解决什么问题？
category: TypeScript
hot: true
difficulty: hard
tags:
  - satisfies
  - 类型推断
  - as const
question: 请说明 satisfies 和类型注解、as 断言的区别，并举例它适合什么场景。为什么配置表、路由表常用 as const satisfies？
answerFocus: satisfies 检查值是否符合某个类型，同时保留这个值本身更精确的推断结果。类型注解会按注解后的类型继续使用，字面量常常被拓宽；as 断言检查更松，写错也可能放行。satisfies 适合“既要校验结构，又要保留字面量和窄推断”的场景。它不改变运行时，也不产生额外代码。和 as const 一起用时，可以先收成只读字面量，再确认它满足更宽的约束。
followUps:
  - question: 什么时候仍然该用类型注解？
    answer: 公共 API、函数参数、需要明确约束调用方时，注解更稳。你希望变量后续就按那个宽类型使用，而不是按初始化值的窄类型使用，也应该写注解。satisfies 更适合局部常量：既要检查，又想保住推断出的细节。
  - question: as const 和 satisfies 能一起用吗？
    answer: 能。常见写法是先 as const 收窄字面量并变成只读，再用 satisfies 检查它是否符合某个更宽的类型。这样既能通过结构校验，又能按 key 精确取值。只写 satisfies 而不写 as const 时，字符串仍可能被推断成 string。
  - question: satisfies 能代替类型守卫或运行时校验吗？
    answer: 不能。它只在编译期检查当前这个值是否符合类型。接口返回、用户输入、JSON.parse 的结果仍然要做运行时校验。satisfies 解决的是“我已经写下的值，类型有没有写歪”。
---

给对象加类型注解时，TypeScript 会按注解后的类型继续使用。字面量信息可能被拓宽，后续按 key 取值就得不到精确类型。

```ts
type RouteMap = Record<string, string>

const routes: RouteMap = {
  home: '/',
  vault: '/library',
}

routes.home // string
// routes.missing 也被认为是 string，因为 Record<string, string> 允许任意键
```

`as` 则是强制断言，检查更松：

```ts
const routes = {
  home: '/',
  vault: 1,
} as RouteMap // 可能被放行，或只在部分配置下报错
```

`satisfies` 的目标是：确认值符合约束，但不改写推断结果。

```ts
const routes = {
  home: '/',
  vault: '/library',
} satisfies Record<string, string>

routes.home // '/'
routes.vault // '/library'
// routes.missing 报错，因为推断结果里没有这个键
```

如果还要把字面量收得更死，并阻止后续改配置：

```ts
const routes = {
  home: '/',
  vault: '/library',
} as const satisfies Record<string, string>
```

这时每个属性都是 `readonly`，值是 `'/'` 和 `'/library'`。适合路由表、主题 token、权限码这类“写死的配置”。

再看一个容易写歪的例子：

```ts
type Colors = Record<'primary' | 'danger', string | [number, number, number]>

const palette = {
  primary: '#1677ff',
  danger: [255, 77, 79],
} satisfies Colors

palette.primary.toUpperCase() // 可以，因为推断仍是 string
palette.danger.map((n) => n) // 可以，因为推断仍是 number[]
```

如果写成 `const palette: Colors = ...`，`primary` 会变成 `string | [number, number, number]`，调用 `toUpperCase` 前还得再收窄一次。

`satisfies` 不会让对象变成目标类型的别名。下面这种需求仍然要注解：

```ts
function setTheme(theme: Colors) {}

let current: Colors = palette
current = { primary: 'red', danger: 'black' }
```

`current` 后续可能被赋成另一种合法 `Colors`，所以应该按宽类型持有。

版本上，`satisfies` 从 TypeScript 4.9 引入。老项目如果还停在更早版本，只能用辅助函数模拟：传入约束类型，再原样返回泛型推断结果。

面试收束：三句话对比——注解改写后续类型，断言放松检查，`satisfies` 只做校验并保留推断。再写一个路由表或色板例子，说明为什么它比 `Record<string, string>` 注解更适合配置对象。
