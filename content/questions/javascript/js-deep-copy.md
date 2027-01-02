---
id: js-deep-copy
title: 浅拷贝和深拷贝有什么区别？
category: JavaScript
hot: true
difficulty: medium
tags:
  - 拷贝
  - 引用
  - 手写题
question: 请说明浅拷贝、深拷贝的差异，分析 JSON 拷贝和 structuredClone 的局限，并手写支持循环引用的深拷贝。
answerFocus: 浅拷贝只复制第一层，嵌套对象仍共享引用。深拷贝会递归复制嵌套结构。JSON 方法处理不了函数、undefined、循环引用和多数特殊对象。structuredClone 能处理循环引用和多种内置类型，但仍不能克隆函数和 DOM。手写深拷贝要用 WeakMap 记录已拷贝对象，避免循环引用死递归，并分别处理数组、日期、正则、Map、Set。
followUps:
  - question: 如何处理循环引用？
    answer: 用 WeakMap 记录原对象到拷贝对象的映射。再次遇到同一引用时直接返回缓存结果。JSON 序列化遇到循环引用会直接报错。
  - question: 为什么展开运算符不是深拷贝？
    answer: 它只复制第一层。嵌套对象和数组仍然共享引用，改里层数据时原对象也会变。
  - question: 什么时候其实不需要深拷贝？
    answer: 不可变更新通常只浅拷贝被改到的那一层路径。整棵树都深拷贝更贵，也更容易丢掉原型和方法。只有需要完全隔离数据时才深拷贝。
---

对象赋值只是复制引用。浅拷贝如 `Object.assign`、展开运算符、`slice`，只会新建第一层容器。

```js
const a = { nested: { n: 1 } }
const b = { ...a }
b.nested.n = 2
a.nested.n // 2
```

深拷贝要递归复制。常见方案：

- `JSON.parse(JSON.stringify(obj))`：简单，但会丢掉 `undefined`、函数、`Symbol`，`Date` 会变成字符串，也不能处理循环引用、`Map`、`Set`
- `structuredClone`：能处理循环引用、Date、Map、Set、ArrayBuffer，仍然不能克隆函数、DOM、原型链上的方法
- 手写递归：按业务需要处理类型，并用 WeakMap 处理循环引用

```js
function deepClone(value, cache = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value
  if (cache.has(value)) return cache.get(value)

  if (value instanceof Date) return new Date(value)
  if (value instanceof RegExp) return new RegExp(value)
  if (value instanceof Map) {
    const result = new Map()
    cache.set(value, result)
    value.forEach((item, key) => result.set(deepClone(key, cache), deepClone(item, cache)))
    return result
  }
  if (value instanceof Set) {
    const result = new Set()
    cache.set(value, result)
    value.forEach((item) => result.add(deepClone(item, cache)))
    return result
  }

  const result = Array.isArray(value) ? [] : {}
  cache.set(value, result)
  Reflect.ownKeys(value).forEach((key) => {
    result[key] = deepClone(value[key], cache)
  })
  return result
}
```

面试时先讲清共享引用，再说明选型：状态更新用浅拷贝加路径复制，真正隔离数据才深拷贝。
