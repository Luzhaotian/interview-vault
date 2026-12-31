---
id: ts-satisfies
title: satisfies 解决什么问题？
category: TypeScript
difficulty: hard
tags:
  - satisfies
  - 类型推断
question: 请说明 satisfies 和类型注解、as 断言的区别，并举例它适合什么场景。
answerFocus: satisfies 检查值是否符合某个类型，同时保留这个值本身更精确的推断结果。它比类型注解更不容易把字面量拓宽，也比 as 更安全。
followUps:
  - question: 什么时候仍然该用类型注解？
    answer: 公共 API、函数参数、需要明确约束调用方时，注解更稳。satisfies 更适合“既要检查、又想保留推断出的窄类型”。
  - question: as const 和 satisfies 能一起用吗？
    answer: 能。常见写法是先 as const 收窄字面量，再用 satisfies 检查它是否符合某个更宽的类型，同时保住精确推断。
---

给对象加类型注解时，TypeScript 会按注解后的类型继续使用，字面量信息可能被拓宽。`as` 则是强制断言，检查更松。

`satisfies` 的目标是：确认值符合约束，但不改写推断结果。

```ts
const routes = {
  home: '/',
  vault: '/library',
} as const satisfies Record<string, string>
```

这样既能保证每个值都是 string，又能保留 `'/'` 和 `'/library'` 这些字面量，后续还能按 key 精确取值。适合配置表、路由表、主题 token 这类“既要校验结构，又要保留细节”的场景。
