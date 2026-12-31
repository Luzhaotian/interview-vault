---
id: react-synthetic-event
title: React 合成事件是什么？
category: React
difficulty: medium
tags:
  - 事件
  - 合成事件
question: 请说明 React 为什么要封装合成事件，以及它和原生事件在监听位置、冒泡上有何不同。
answerFocus: 合成事件是 React 对原生事件的统一封装，用来抹平浏览器差异并接入 React 的更新流程。React 17 起监听挂在根节点上，事件仍按 React 树冒泡，包括 Portal。
followUps:
  - question: e.stopPropagation 能阻止原生监听吗？
    answer: 它能阻止 React 合成事件继续传播，但不一定等于拦住所有原生监听，尤其是直接绑在节点或 window 上的监听。要分清事件系统边界。
  - question: React 事件和原生事件谁先执行？
    answer: 取决于监听挂在哪、处于捕获还是冒泡。不能简单记成永远谁先谁后，要以实际绑定位置为准。
---

React 不会把 `onClick` 直接绑到每个 DOM 节点上，而是用合成事件统一处理：

- 对外提供接近标准的事件对象
- 把事件纳入 React 的批量更新
- 按 React 组件树决定冒泡路径

React 17 之后，委托监听挂在应用根节点，不再挂在 `document`。所以即使子节点在 Portal 里，React 事件仍可能冒泡到逻辑上的父组件。

`e.stopPropagation()` 会阻止 React 树上的继续冒泡，但不一定拦住同一节点上后注册的原生监听。和原生事件混用时，要分清两套系统，不要假设执行顺序永远一致。
