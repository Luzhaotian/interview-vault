---
id: js-debounce-throttle
title: 防抖和节流有什么区别？
category: JavaScript
hot: true
difficulty: medium
tags:
  - 防抖
  - 节流
  - 手写题
question: 请说明防抖和节流的差异，手写基础实现，并说明立即执行、取消和组件卸载时要注意什么。
answerFocus: 防抖是连续触发时只在停下来后执行一次，适合搜索联想、resize 结束后计算。节流是固定时间窗口内最多执行一次，适合滚动、拖拽、按钮防重复。两者都靠闭包保存定时器或上次执行时间。工程上还要支持 cancel，并在组件卸载时清掉，避免卸载后 setState 或泄漏。
followUps:
  - question: 如何实现带立即执行的防抖？
    answer: 第一次触发立刻执行并进入冷却。冷却期内再次触发只重置计时；冷却结束后，下一次触发再立即执行。也可以做成首次立即、停止后再补一次尾调用。
  - question: 节流用时间戳和定时器有什么差别？
    answer: 时间戳版第一次立刻执行，停止后不会再补一次。定时器版第一次会延迟，但停止后还能再执行最后一次。实际项目里常用两者结合，保证首尾都能响应。
  - question: 为什么防抖函数里要保存 timer？
    answer: 每次新触发都要清掉上一次还没执行的计时再重新等待。不保存 timer，就无法取消前一次预约，也无法在卸载时清理。
---

两者都限制高频事件，策略不同：

- **防抖 debounce**：每次触发都重新计时，安静 `wait` 毫秒后才执行。输入过程中不会发请求，停下来才发。
- **节流 throttle**：`wait` 时间内最多执行一次，适合滚动加载、mousemove、拖拽计算。

```js
function debounce(fn, wait, immediate = false) {
  let timer = null

  function debounced(...args) {
    const callNow = immediate && timer === null
    clearTimeout(timer)
    timer = setTimeout(() => {
      timer = null
      if (!immediate) fn.apply(this, args)
    }, wait)
    if (callNow) fn.apply(this, args)
  }

  debounced.cancel = () => {
    clearTimeout(timer)
    timer = null
  }

  return debounced
}

function throttle(fn, wait) {
  let last = 0
  let timer = null

  function throttled(...args) {
    const now = Date.now()
    const remaining = wait - (now - last)

    if (remaining <= 0) {
      clearTimeout(timer)
      timer = null
      last = now
      fn.apply(this, args)
      return
    }

    if (!timer) {
      timer = setTimeout(() => {
        last = Date.now()
        timer = null
        fn.apply(this, args)
      }, remaining)
    }
  }

  throttled.cancel = () => {
    clearTimeout(timer)
    timer = null
  }

  return throttled
}
```

场景选择：

- 搜索框输入：防抖 200 到 400ms
- 窗口 resize 后重排图表：防抖
- 滚动加载下一页：节流
- 提交按钮：节流或提交中禁用，避免连点

React 里要把防抖函数放在 `useRef` 或 `useMemo` 里，避免每次渲染都生成新函数；卸载时调用 `cancel`。面试官能接受你先写简化版，但要主动说出取消和 this/参数透传。
