---
id: eng-tree-shaking
title: Tree Shaking 生效需要什么条件？
category: 全站工程化
hot: true
difficulty: medium
tags:
  - Tree Shaking
  - 打包
question: 请说明 Tree Shaking 的原理，以及为什么有的库明明按需引入却还是很大。
answerFocus: Tree Shaking 依赖 ES Module 的静态结构，打包器在编译期就能判断哪些导出没有被引用，再交给压缩阶段删掉死代码。CommonJS 的 require 和 module.exports 是运行时行为，很难做同样的静态分析。package.json 的 sideEffects、整包默认导入、动态属性和模块顶层副作用，都会让无用代码删不掉。面试时要能区分“导出没被用”和“模块有副作用不能删”，并用产物分析证明摇树是否真的生效。
followUps:
  - question: sideEffects 字段是做什么的？
    answer: 它告诉打包器哪些文件有副作用。标成 false 后，未使用的再导出更容易被整模块丢掉；有全局样式、polyfill 或改原型的文件必须老实标出来。标错的代价是线上样式丢失或垫片没执行，比产物略大更严重。
  - question: 为什么 lodash 常常要按路径引入？
    answer: 整包 `import _ from 'lodash'` 会把默认导出整包拉进来，很多构建很难确认其余函数都没用到。按 `lodash/debounce` 或改用 `lodash-es` 后，未使用函数更容易被排除。面试时要说明这是模块格式和导出方式的问题，不是 lodash 本身不能摇树。
  - question: 如何证明 Tree Shaking 没有生效？
    answer: 用打包分析看目标库是否整包进入产物，并对比按需引入前后的模块列表。再检查该库是否提供 ESM 入口、是否被转成 CJS、以及 Babel 是否把 import 编译成了 require。只看源码写了 named import 不够，最终要以产物为准。
---

ESM 的 `import` / `export` 在解析阶段就能确定绑定，打包器可以标记未使用导出，压缩器再把死代码删掉。这就是 Tree Shaking。

它通常分两步：

1. 构建器根据静态导入图做标记，留下真正用到的导出
2. 压缩阶段删除没有被引用的函数和模块

所以生产构建、压缩开关、以及不要把 ESM 提前转成 CJS，都很关键。开发模式为了速度，经常不做完整摇树。

失效的常见原因：

- 库只提供 CommonJS：`require('./math')` 的内容要运行时才知道
- `import * as utils from './utils'` 后再 `utils[name]()`，静态分析看不到具体用了谁
- 模块顶层有副作用，例如 `import './polyfill'`、改 `Array.prototype`、引入全局 CSS
- `sideEffects: false` 标错，或组件库把样式文件当成可丢弃模块
- Babel `preset-env` 默认把模块转成 CJS，后面的打包器就摇不动了
- 再导出写成 `export * from './all'`，又没有 ESM 入口

一个容易在面试里写的对照：

```js
// 难以摇树
import _ from 'lodash'
_.debounce(fn, 200)

// 更容易只留下 debounce
import debounce from 'lodash-es/debounce'
debounce(fn, 200)
```

还要注意：有的函数虽然没被业务直接调用，但被 re-export 或挂到全局，分析器会认为它还活着。组件库如果在入口文件里副作用导入全部样式，按需引入组件也救不了 CSS 体积。

面试收束：Tree Shaking 的前提是静态 ESM、可分析副作用、压缩阶段真正删除。讨论体积时先看产物，再回头查模块格式、sideEffects 和编译配置。
