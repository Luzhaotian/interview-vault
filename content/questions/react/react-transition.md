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
  - question: 过渡更新过程中界面为什么可能短暂显示旧内容？
    answer: 过渡更新可以被标成不紧急，React 会先保住当前可交互界面，等新结果准备好再切换。所以旧内容可能停留一小会儿。
  - question: 什么情况下更适合防抖而不是这两个 API？
    answer: 搜索框连续输入、窗口 resize 这类高频事件，先减少状态更新次数更直接。startTransition 解决的是更新优先级，不负责合并触发频率。
---

输入框要立刻响应，列表过滤可能很慢。如果两者绑在同一次高优先级渲染里，打字会卡住。

- `startTransition`：把一组状态更新标成过渡更新，React 可以先处理点击、输入，再去做昂贵渲染
- `useDeferredValue`：拿到一个可以滞后的值，适合“输入立刻显示，结果列表稍后再跟”

它们和防抖不同：防抖是推迟调用，过渡是让 React 按优先级调度渲染。慢计算还在，只是不再堵住紧急交互。请求搜索、提交表单这类必须尽快发出的动作，不要放进 transition。
