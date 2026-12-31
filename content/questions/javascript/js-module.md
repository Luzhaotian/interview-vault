---
id: js-module
title: ES Module 和 CommonJS 有什么区别？
category: JavaScript
difficulty: medium
tags:
  - 模块
  - ESM
question: 请比较 ESM 和 CommonJS 的加载时机、导出方式和循环依赖处理。
answerFocus: CommonJS 是运行时加载、值拷贝；ESM 是编译期静态分析、值引用。ESM 支持 tree shaking，也更适合浏览器原生加载。
followUps:
  - question: 为什么 ESM 可以做静态分析？
    answer: import 和 export 必须出现在模块顶层，依赖关系在运行前就能确定。打包器因此能做 tree shaking 和循环依赖分析。
  - question: 循环依赖时两种模块分别会怎样？
    answer: CommonJS 可能拿到尚未执行完的 exports 部分结果；ESM 会保留实时绑定，但在初始化完成前访问仍可能报错。两者都说明模块边界该重新拆。
---

核心差异：

- CommonJS：`require` 运行时执行，`module.exports` 导出的是值的拷贝。Node 早期默认用它。
- ESM：`import` / `export` 是静态语法，模块在解析阶段就能确定依赖，导出的是绑定引用。

因此 ESM 更容易做 tree shaking，也支持 `import()` 动态加载。循环依赖时，CommonJS 可能拿到尚未执行完的部分导出；ESM 会先建立引用，等模块执行后再读到完整值，但仍要避免在初始化阶段互相调用。

面试可以补一句：现代前端工程基本以 ESM 为主，打包工具会把依赖图转成浏览器能跑的产物。
