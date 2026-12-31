---
id: ts-overload
title: 函数重载解决什么问题？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 重载
  - 函数
question: 请说明 TypeScript 函数重载的写法，以及它适合什么场景。
answerFocus: 重载用多个调用签名描述不同入参和返回值的对应关系，真正实现仍只有一个函数体。它适合“传什么类型，就返回什么类型”的 API。
followUps:
  - question: 为什么实现签名对外不可见？
    answer: 调用方只能看到重载签名。实现签名要足够宽，才能接住所有合法调用，但它本身不作为对外类型。
  - question: 什么时候用联合类型就够了？
    answer: 如果不同入参的返回值其实一样，或调用方不需要按入参收窄返回值，联合类型更简单。
---

重载适合这种 API：传入字符串返回字符串，传入数字返回数字。

```ts
function format(value: string): string
function format(value: number): string
function format(value: string | number): string {
  return String(value)
}
```

调用时，TypeScript 会按参数匹配对应的重载签名，从而给出更准确的返回类型。

如果只是“参数可以是几种类型”，但返回值并不随入参变化，不必上重载。
