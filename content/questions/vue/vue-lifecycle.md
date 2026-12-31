---
id: vue-lifecycle
title: Vue 3 常用生命周期有哪些？
category: Vue
difficulty: easy
tags:
  - 生命周期
question: 请按顺序列出 Vue 3 组件从创建到卸载的主要生命周期，并说明请求和事件监听该放在哪。
answerFocus: 创建后会 setup、beforeMount、mounted，更新时 beforeUpdate、updated，卸载时 beforeUnmount、unmounted。请求和订阅通常放在 mounted 或 onMounted，并在卸载时清理。
followUps:
  - question: setup 和 onMounted 有什么区别？
    answer: setup 在组件创建时同步执行，此时还拿不到真实 DOM；onMounted 在挂载完成后执行，适合访问节点、发请求后操作页面。
  - question: 为什么清理逻辑要放在 onUnmounted？
    answer: 组件销毁后，事件监听、定时器和订阅如果还在，就会泄漏或继续改已经不存在的界面。卸载时必须成对清理。
---

Composition API 里常用这些钩子：

- `onBeforeMount` / `onMounted`：挂载前后。真正能访问 DOM、发首屏请求，一般在 `onMounted`
- `onBeforeUpdate` / `onUpdated`：响应式更新前后
- `onBeforeUnmount` / `onUnmounted`：卸载前后，用来移除监听、清定时器、中断请求

`setup` 执行时组件实例已创建，但还没挂到页面上，所以不要在这里直接操作真实 DOM。父子组件的挂载顺序是父 beforeMount、子挂载完成、父 mounted；卸载则是父先 beforeUnmount，再卸子组件。

面试可以补一句：副作用一定要成对清理，否则路由切走后旧监听还在。
