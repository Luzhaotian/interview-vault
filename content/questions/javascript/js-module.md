---
id: js-module
title: ES Module 和 CommonJS 有什么区别？
category: JavaScript
hot: true
difficulty: medium
tags:
  - 模块
  - ESM
  - CommonJS
question: 请比较 ESM 和 CommonJS 的加载时机、导出方式、循环依赖和 tree shaking，并说明浏览器和 Node 里的实际差异。
answerFocus: CommonJS 是运行时加载，exports 是值的拷贝，require 可以写在条件分支里。ESM 是编译期静态分析，导出的是实时绑定，import/export 必须在顶层。因此 ESM 更容易做 tree shaking。循环依赖时，CommonJS 可能拿到尚未执行完的部分导出；ESM 会保留绑定，但初始化完成前访问可能报错。
followUps:
  - question: 为什么 ESM 可以做静态分析？
    answer: import 和 export 必须出现在模块顶层，依赖关系在运行前就能确定。打包器因此能判断哪些导出没被用到，并做 tree shaking。
  - question: 循环依赖时两种模块分别会怎样？
    answer: CommonJS 先把 module.exports 放进缓存，对方可能读到还不完整的对象。ESM 会先建立导入绑定，等模块执行后再读到最新值，但在初始化阶段互相调用仍可能失败。
  - question: import() 和 require 有什么不同？
    answer: import() 返回 Promise，适合按需加载。require 是同步的。浏览器原生支持静态 import 和动态 import()，不支持直接 require。
---

核心差异：

| 维度         | CommonJS                          | ESM                                   |
| ------------ | --------------------------------- | ------------------------------------- |
| 语法         | require / module.exports          | import / export                       |
| 加载         | 运行时                            | 编译期静态分析                        |
| 导出         | 值拷贝                            | 实时绑定                              |
| 动态性       | 可以条件 require                  | 静态 import 必须顶层，动态用 import() |
| tree shaking | 较难                              | 更容易                                |
| this         | 模块顶层 this 指向 module.exports | 模块顶层 this 是 undefined            |

```js
// counter.cjs
let count = 0
module.exports = {
  count,
  inc() {
    count += 1
  },
}

// counter.mjs
export let count = 0
export function inc() {
  count += 1
}
```

CommonJS 导出的是当时的值，外面拿到 `count` 后，里面再 `inc`，外面看到的还是旧值。ESM 导出的是绑定，外面再读 `count` 能看到更新。

循环依赖时，两边都说明模块边界该重新拆。更稳的做法是把共享逻辑抽到第三个模块，避免 A 和 B 在初始化阶段互相调用。

现代前端工程以 ESM 为主。Node 里两种都能用，但要注意 `.mjs`、`.cjs`、`package.json` 的 `type` 字段，以及默认导出和 `module.exports` 互操作时的差异。
