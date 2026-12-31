---
id: eng-tree-shaking
title: Tree Shaking 生效需要什么条件？
category: 全站工程化
difficulty: medium
tags:
  - Tree Shaking
  - 打包
question: 请说明 Tree Shaking 的原理，以及为什么有的库明明按需引入却还是很大。
answerFocus: Tree Shaking 依赖 ES Module 的静态结构，打包器才能判断哪些导出没被用到。CommonJS、副作用模块、整包默认导入，都会让无用代码删不掉。
followUps:
  - question: sideEffects 字段是做什么的？
    answer: 它告诉打包器哪些文件有副作用。标成 false 后，未使用的导出更容易被删掉；有全局样式或垫片的文件要老实标出来。
  - question: 为什么 lodash 常常要按路径引入？
    answer: 整包引入时，很多工具很难确认其余函数都没用到。按 lodash/debounce 这种路径引入，未使用部分更容易被排除。
---

ESM 的 `import` / `export` 在编译期就能分析，打包器可以删掉没有被引用的导出。这就是 Tree Shaking。

它失效的常见原因：

- 库只提供 CommonJS
- `import _ from 'lodash'` 这种整包引入
- 模块顶层就执行了副作用，打包器不敢删
- `package.json` 没正确声明 `sideEffects`

按需引入、选择 ESM 构建、把副作用收敛到明确文件，体积优化才站得住。最终还是要看产物分析，而不是只看自己写了具名导入。
