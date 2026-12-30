---
id: react-transition
title: startTransition 和 useDeferredValue 解决什么问题？
category: React
difficulty: hard
tags:
  - 并发
  - startTransition
  - useDeferredValue
question: 请说明这两个 API 分别适合什么场景，以及它们和防抖有什么不同。
answerFocus: 它们把更新标成可延后的低优先级，让输入这类紧急更新先完成。startTransition 包住 setState；useDeferredValue 延后某个值的使用。它们不减少计算本身，只是避免慢渲染堵住交互。
followUps:
  - 过渡更新过程中界面为什么可能短暂显示旧内容？
  - 什么情况下更适合防抖而不是这两个 API？
---

输入框要立刻响应，列表过滤可能很慢。如果两者绑在同一次高优先级渲染里，打字会卡住。

- `startTransition`：把一组状态更新标成过渡更新，React 可以先处理点击、输入，再去做昂贵渲染
- `useDeferredValue`：拿到一个可以滞后的值，适合“输入立刻显示，结果列表稍后再跟”

它们和防抖不同：防抖是推迟调用，过渡是让 React 按优先级调度渲染。慢计算还在，只是不再堵住紧急交互。请求搜索、提交表单这类必须尽快发出的动作，不要放进 transition。
