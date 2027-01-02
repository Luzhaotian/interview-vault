---
id: ts-overload
title: 函数重载解决什么问题？
category: TypeScript
difficulty: medium
tags:
  - 重载
  - 函数
  - 类型收窄
question: 请说明 TypeScript 函数重载的写法，以及它适合什么场景。重载签名、实现签名和联合类型分别怎么选？调用顺序和 this 重载有哪些坑？
answerFocus: 重载用多个调用签名描述不同入参和返回值的对应关系，真正实现仍只有一个函数体。调用方只能看到重载签名，实现签名对外不可见，而且必须足够宽，才能接住所有合法调用。它适合传什么类型就返回什么类型的 API。如果不同入参的返回值其实一样，联合类型或泛型更简单。重载按书写顺序匹配，更具体的签名要放前面。实现签名里的参数往往需要自己再收窄，不能假设调用方已经帮你选好分支。
followUps:
  - question: 为什么实现签名对外不可见？
    answer: 调用方只能看到重载签名。实现签名要足够宽，才能接住所有合法调用，但它本身不作为对外类型。如果实现签名比某条重载更窄，合法调用会在实现处对不上，编译器会报错。
  - question: 什么时候用联合类型就够了？
    answer: 如果不同入参的返回值其实一样，或调用方不需要按入参收窄返回值，联合类型更简单。也可以用泛型把入参和返回值绑在一起。重载适合少数几条、对应关系明确的签名，签名一多就难维护。
  - question: 重载顺序为什么重要？
    answer: TypeScript 从上到下匹配第一条兼容的重载。如果把更宽的签名写在前面，后面更具体的签名可能永远轮不到，返回类型也会变宽。通常把字面量、更具体的参数写在前面，宽签名写在后面。
---

重载解决的是“同一函数，多种调用方式，返回值还要跟着变”。实现仍然只有一个，类型层却可以列出多条对外签名。

```ts
function format(value: string): string
function format(value: number): string
function format(value: Date): string
function format(value: string | number | Date): string {
  if (value instanceof Date) return value.toISOString()
  return String(value)
}
```

调用 `format(new Date())` 时，编译器按参数匹配对应重载，给出 `string`。如果只写实现签名 `value: string | number | Date`，返回类型也能是 `string`，这个例子其实还不必上重载。重载真正有价值的是返回类型随入参变化：

```ts
function parse(input: string): string[]
function parse(input: string[]): string
function parse(input: string | string[]): string | string[] {
  if (Array.isArray(input)) return input.join(',')
  return input.split(',')
}

const a = parse('a,b') // string[]
const b = parse(['a', 'b']) // string
```

没有重载时，返回值只能是 `string | string[]`，调用方每次都要再收窄。

实现签名的参数必须能接住所有重载。常见写法是联合类型，或更宽的类型。实现体里仍然要自己判断当前是哪一种，因为运行时并没有“当前命中了第几条重载”这个信息。

```ts
function format(value: string | number | Date): string {
  // 这里拿到的是联合类型，要靠 typeof / instanceof 收窄
}
```

匹配顺序从上到下。把宽签名写在前面，具体签名可能失效：

```ts
function wrap(value: string): string
function wrap(value: string | number): string | number
```

如果反过来，先写 `string | number`，那么传入 `string` 也可能先匹配到宽签名，返回类型变宽。经验是：字面量和更窄的类型放前面。

和泛型怎么选：

```ts
function first<T>(list: T[]): T | undefined {
  return list[0]
}
```

入参和返回值能用同一个类型参数绑定时，泛型比一长串重载更干净。重载适合无法用单一类型关系表达的少数几条 API，比如 DOM 里 `createElement('canvas')` 返回 `HTMLCanvasElement` 这种按字面量分派的场景。

`this` 也可以重载，常见于回调风格的老 API。新代码更推荐显式参数，`this` 重载可读性较差。

类方法同样可以重载，签名写在实现前面。注意实现方法的访问修饰符和参数要兼容所有重载。

不要为了重载而重载。下面这种签名，联合类型就够：

```ts
function log(value: string | number) {
  console.log(value)
}
```

返回值不随入参变化，调用方也不需要按入参得到不同结果。

面试收束：先写清“多条对外签名 + 一条实现”，再举一个返回类型随入参变化的例子。能说明实现签名对外不可见、顺序要从窄到宽，以及何时该改用联合或泛型，这题就答完整了。
