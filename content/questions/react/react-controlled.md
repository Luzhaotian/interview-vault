---
id: react-controlled
title: 受控组件和非受控组件有什么区别？
category: React
difficulty: easy
tags:
  - 表单
  - 受控组件
question: 请说明受控组件和非受控组件的差异，以及表单场景该怎么选。
answerFocus: 受控组件的值由 React state 驱动，每次输入都走 onChange；非受控组件把值留在 DOM 里，需要时再用 ref 读取。需要即时校验或联动时用受控，简单提交可用非受控。
followUps:
  - question: 为什么受控输入框的 value 不能是 undefined 再变成字符串？
    answer: undefined 会让输入框先变成非受控，之后再传入字符串又切回受控，React 会警告，输入状态也可能跳动。应一开始就给空字符串。
  - question: 文件输入为什么通常是非受控的？
    answer: 文件路径出于安全不能由脚本随意设置，value 不好受控。通常用 ref 在提交时读取用户选中的文件。
---

- 受控：`value` 来自 state，`onChange` 负责更新。React 是唯一数据源，方便校验、禁用按钮、和其他字段联动。
- 非受控：用 `defaultValue` 给初始值，之后由 DOM 自己保存，提交时通过 ref 取值。

受控组件更符合 React 的数据流，但每个按键都会触发渲染。大多数业务表单用受控更稳。文件选择、一次性读取的简单字段，可以用非受控。

注意不要让 `value` 在 `undefined` 和字符串之间切换，否则会从非受控突然变成受控，React 会警告。
