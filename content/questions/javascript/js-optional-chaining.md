---
id: js-optional-chaining
title: 可选链和空值合并解决什么问题？
category: JavaScript
difficulty: easy
tags:
  - 可选链
  - 空值合并
question: 请说明 ?. 和 ?? 分别处理什么问题，以及它们和 &&、|| 的差异。
answerFocus: 可选链在中间值为 null 或 undefined 时短路，返回 undefined，避免继续读属性报错。空值合并只在左侧是 null 或 undefined 时取右侧，不会把 0、''、false 当成空。|| 会把这些假值都替换掉，所以默认值场景更容易用 ??。
followUps:
  - question: obj?.fn() 和 obj.fn?.() 有什么不同？
    answer: 前者在 obj 为空时短路。后者要求 fn 这个调用本身可选，fn 不存在时不执行。两者可以组合，但仍要保证调用形式合法。
  - question: 为什么不要写 a?.b = 1？
    answer: 可选链用于读取和调用，不能作为赋值目标。左边不存在时，赋值没有明确语义，语法上也不允许。
  - question: ?? 和 || 什么时候结果不同？
    answer: 左侧是 0、''、false 时不同。|| 会走右侧默认值，?? 会保留左侧原值。配置项允许 0 或空字符串时，应该用 ??。
---

可选链解决的是“中间层可能不存在”：

```js
const city = user?.address?.city
const name = user?.getName?.()
const first = list?.[0]
```

只要遇到 `null` 或 `undefined`，整段短路为 `undefined`，不会抛 `Cannot read properties of undefined`。

空值合并解决的是“只有真空才用默认值”：

```js
const pageSize = query.pageSize ?? 20
const title = input.title || '未命名' // 空字符串也会被换掉
```

对比：

| 写法 | 左侧为 0 | 左侧为 '' | 左侧为 null |
| ---- | -------- | --------- | ----------- |
| `??` | 保留 0   | 保留 ''   | 用默认值    |
| `    |          | `         | 用默认值    | 用默认值 | 用默认值 |
| `&&` | 得到 0   | 得到 ''   | 得到 null   |

注意：

- `?.` 不能用在赋值左侧
- `a?.b.c` 不合法，短路后还要继续写 `a?.b?.c`
- 可选链不能替代所有判空，业务上如果缺字段就是错误，应显式抛出或提示

面试时用一个接口响应例子说明：`data?.list ?? []` 比 `data && data.list || []` 更不容易把合法空列表和缺失数据搅在一起。
