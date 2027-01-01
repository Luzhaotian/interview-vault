---
id: vue-sfc
title: 什么是 Vue 单文件组件？
category: Vue
hot: true
difficulty: easy
tags:
  - SFC
  - 基础
question: 请说明 `.vue` 单文件组件的组成，以及它比把代码拆在多个文件里好在哪。
answerFocus: 单文件组件把模板、逻辑和样式放在同一个 `.vue` 文件里，一个组件一份文件。这样边界清楚，也方便工具编译 scoped 样式和模板。
followUps:
  - question: scoped 样式是怎么做到局部生效的？
    answer: 编译时会给元素和选择器加上标记，让样式主要作用在当前组件。
  - question: 单文件组件能直接在浏览器里运行吗？
    answer: 通常不能。需要 Vite 这类工具先编译成浏览器能执行的 JavaScript。
---

`.vue` 文件一般包含：

- `<template>`
- `<script>` 或 `<script setup>`
- `<style>`

好处是：找一个按钮的结构、逻辑和样式时，不用在三个目录里来回跳。构建工具再把它编译成渲染函数和 CSS。

面试时可以补一句：单文件组件是组织方式，真正运行的仍是编译后的 JavaScript。
