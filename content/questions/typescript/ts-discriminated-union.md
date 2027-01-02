---
id: ts-discriminated-union
title: 什么是可辨识联合？
category: TypeScript
hot: true
difficulty: medium
tags:
  - 可辨识联合
  - 收窄
  - never
question: 请说明可辨识联合是什么，以及如何用共同的字面量字段配合 switch 做类型收窄。它和普通联合、in 判断有什么差别？如何用 never 做穷尽检查？
answerFocus: 可辨识联合是一组对象类型的联合，它们共享一个字面量判别字段，比如 status 或 kind。通过判断这个字段，TypeScript 能把值收窄到具体成员，从而安全访问该分支的独有属性。它比随手用 in 检查更稳定，因为判别字段是自己设计的契约。switch 处理完所有成员后，default 里可以把剩余值赋给 never，联合类型新增成员时编译器会报错。判别字段必须是字面量联合，不要写成宽泛的 string。这是接口结果、状态机和 Redux action 里最常见的建模方式。
followUps:
  - question: 为什么判别字段不要写成 string？
    answer: 如果 status 是 string，编译器很难根据具体字面量把联合收窄到某一个成员。判别字段应写成 'idle' | 'success' | 'error' 这种字面量联合。后端返回的宽字符串，要先校验再进入这个联合。
  - question: 可辨识联合和 in 判断怎么选？
    answer: 自己能设计数据结构时，优先可辨识联合，字段稳定、收窄也明确。面对别人给的、没有共同判别字段的对象，才用 in 检查某个属性在不在。in 可能碰到碰巧同名的字段，可靠性不如专门的判别器。
  - question: 新增一个联合成员时，怎样让编译器提醒补分支？
    answer: 在 switch 的 default 里把剩余值赋给 never。当前所有成员都处理完后，这里的类型应是 never。一旦联合新增成员，赋值失败，就能提醒补 case。不要只靠运行时掉进 default。
---

可辨识联合解决的是：一个值可能是几种形状之一，使用前必须先判断它到底是哪一种。

```ts
type LoadState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: string[] }
  | { status: 'error'; message: string }

function render(state: LoadState) {
  switch (state.status) {
    case 'idle':
      return '尚未开始'
    case 'loading':
      return '加载中'
    case 'success':
      return state.data.join(', ')
    case 'error':
      return state.message
    default: {
      const exhaustive: never = state
      return exhaustive
    }
  }
}
```

`status` 就是判别字段。进入 `case 'success'` 后，`state` 被收成成功分支，才能访问 `data`。进入 `case 'error'` 后，才能访问 `message`。如果直接写 `state.data`，编译器会报错，因为其它分支没有这个字段。

没有判别字段的普通联合也能用，但收窄更麻烦：

```ts
type Result = { data: string[] } | { message: string }

function bad(result: Result) {
  // result.data 不行，因为另一种形状没有 data
}
```

这时只能靠 `'data' in result` 这类检查。字段如果碰巧同名，收窄就会出错。自己能建模时，给每种形状一个明确的 `kind` 或 `status` 更稳。

设计时注意：

- 判别字段必须是字面量，不要写成 `string`
- 每个成员都要有这个字段
- 独有数据放在对应分支里，不要把所有字段都做成可选再堆到一个对象上
- 新增成员时，靠 `never` 穷尽检查逼你补分支

反例是“一个大对象 + 一堆可选字段”：

```ts
type BadState = {
  status: string
  data?: string[]
  message?: string
}
```

这种类型允许 `status: 'success'` 但没有 `data`，也允许 `status: 'error'` 却带着 `data`。可辨识联合能把这些非法组合挡在类型层。

Redux action、接口返回、异步状态机都很适合这种写法。配合 `Extract<LoadState, { status: 'success' }>`，还可以单独取出某一个成员类型。

面试收束：先给出带 `status` 的联合，再演示 switch 收窄。说明它比可选字段大对象更安全，并用 `never` 做穷尽检查。能对比 `in` 判断的适用边界，这题就完整了。
