---
id: js-type-coerce
title: JavaScript 隐式类型转换有哪些规则？
category: JavaScript
hot: true
difficulty: medium
tags:
  - 类型转换
  - 隐式转换
question: 请说明 ToPrimitive、ToNumber、ToString、ToBoolean 的基本规则，并解释几道常见转换题。
answerFocus: 对象参与运算时通常先 ToPrimitive，优先 valueOf，再 toString，日期则更偏向先转字符串。数字运算会把值转成 Number，字符串拼接在有一边是字符串时更容易发生。布尔转换里，只有 false、0、''、null、undefined、NaN 是假值。面试时不要死记所有怪题，要能按这四步把表达式拆开。
followUps:
  - question: [] + {} 和 {} + [] 为什么结果可能不同？
    answer: 作为表达式时，两者都会先转原始值再拼接，常见结果是 [object Object]。如果 {} 被解析成空代码块，后面的 +[] 会变成一元加号，结果是 0。这是语句解析和类型转换叠在一起的问题。
  - question: 哪些值是假值？
    answer: false、0、-0、0n、''、null、undefined、NaN。空数组和空对象都是真值。判断时不要把“空”和“假值”混为一谈。
  - question: 为什么建议用 Number() 或显式转换？
    answer: 显式转换让意图清楚，也更容易审查。隐式转换适合理解旧代码和面试题，不适合作为业务代码的默认写法。
---

常见转换目标：

- `ToBoolean`：条件判断、`!`
- `ToNumber`：数学运算、`Number()`
- `ToString`：字符串拼接、`String()`
- `ToPrimitive`：对象先变成原始值

对象转原始值：

- 普通对象默认先 `valueOf`，还是对象再 `toString`
- `Date` 更偏向先 `toString`
- 有 `Symbol.toPrimitive` 时优先用它

```js
Number('') // 0
Number('  ') // 0
Number(null) // 0
Number(undefined) // NaN
Number([]) // 0
Number([1, 2]) // NaN
String(null) // 'null'
Boolean([]) // true
```

加法的特殊点：只要有一边是字符串，就容易走拼接。

```js
1 + '2' // '12'
1 + 2 + '3' // '33'
'1' + 2 + 3 // '123'
```

面试拆题方法：先看运算符，再看要不要 ToPrimitive，再看目标类型。能把 `[] == false` 拆成“布尔转数字、对象转原始值、再比较”，就比背答案强。
