---
id: vue-router
title: Vue Router 导航守卫怎么用？
category: Vue
difficulty: medium
tags:
  - Vue Router
  - 导航守卫
question: 请说明全局守卫、路由独享守卫和组件内守卫的区别，以及登录拦截一般放在哪。
answerFocus: 全局前置守卫适合登录、权限这类所有路由都要过的检查。路由独享守卫适合个别页面，组件内守卫适合离开前提示未保存。守卫里必须明确 next 或返回值，避免死循环跳转。
followUps:
  - question: 动态路由和懒加载怎么配合？
    answer: 路由表里用动态 import 加载页面组件，用户进入对应路径时再拉取代码。这样首包不必包含所有页面。
  - question: hash 模式和 history 模式有什么差别？
    answer: hash 靠 # 后面的路径，刷新不依赖服务器回退；history 用真实路径，更好看，但服务器要把未知路径回退到 index.html。
---

常见守卫分三层：

- `router.beforeEach`：全局前置，适合登录态和权限
- `beforeEnter`：只作用于单条路由
- `beforeRouteLeave`：组件内，适合“内容未保存，确定离开吗”

登录拦截通常写在全局前置守卫：没有 token 就跳登录页，并带上原目标地址。已经在登录页时不要再重定向到登录页，否则会循环。

`history` 模式路径更干净，但服务器要把未知路径回退到 `index.html`。`hash` 模式不依赖服务端回退，适合静态托管但不改写规则的场景。
