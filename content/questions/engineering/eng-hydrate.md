---
id: eng-hydrate
title: SSR 水合失败常见原因有哪些？
category: 全站工程化
hot: true
difficulty: hard
tags:
  - SSR
  - 水合
question: 请说明 hydration mismatch 是什么，以及前端工程上怎么减少这类问题。
answerFocus: 水合要求客户端第一次渲染结果和服务端 HTML 一致，框架才能复用已有 DOM 并挂上事件。时间、随机数、locale、窗口尺寸、本地存储、非法 HTML 嵌套、浏览器插件改 DOM，都会造成不匹配。应把仅客户端可知的内容放到挂载之后再渲染，并保证服务端和客户端用同一份数据和同一套分支。水合失败常见表现是闪烁、事件丢失、局部退回客户端重渲染。面试时还要提到 suppressHydrationWarning 只能用于已知差异，不能当万能补丁。
followUps:
  - question: 水合失败时用户会看到什么？
    answer: 常见是页面看起来出来了，但点击没反应、状态错乱，或控制台报 hydration mismatch。严重时局部会丢掉服务端 HTML，改由客户端重绘，首屏会闪一下。排查时先看警告里指出的节点，而不是先怀疑路由。
  - question: 为什么服务端要保证 HTML 合法嵌套？
    answer: 浏览器会自动纠正非法嵌套，比如把 p 里面的 div 拆出去。纠正后的 DOM 可能和服务端字符串不一致，水合时 React/Vue 按原结构比对就会对不上。这不是框架误报，是 HTML 被浏览器改写了。
  - question: 只有浏览器才有的数据应该怎么渲染？
    answer: 首屏先渲染与服务端一致的占位或空态，等 useEffect 或 onMounted 后再读 localStorage、窗口宽度和用户本地时区。如果首屏必须显示，就要让服务端也能拿到等价数据，比如通过 Cookie 传主题，而不是在渲染期直接读 window。
---

水合时，React 或 Vue 会拿客户端虚拟树去对服务端已经生成的 DOM。对不上就会警告，严重时整段重绘，首屏闪烁，事件也可能丢。

常见原因：

- 渲染期使用 `Date.now()`、`Math.random()`、`new Date().toLocaleString()`
- 服务端没有 `window`、`localStorage`、`navigator`
- 用户主题、语言、登录态在两端读到的值不同
- 浏览器扩展改了 DOM
- 非法嵌套被浏览器自动修复
- SSR 数据和客户端首屏请求到的数据不一致

错误示例：

```jsx
function Clock() {
  return <span>{new Date().toLocaleTimeString()}</span>
}
```

服务端输出一个时间，客户端水合时又是另一个时间，必然 mismatch。

更稳的写法：

```jsx
function Clock() {
  const [text, setText] = useState('')
  useEffect(() => {
    setText(new Date().toLocaleTimeString())
  }, [])
  return <span>{text || '--:--:--'}</span>
}
```

工程上可以按这个顺序查：

1. 看警告指向哪个组件和文本节点
2. 对比查看源码里的服务端 HTML 和客户端首屏
3. 查该组件是否在渲染期读了浏览器 API 或随机值
4. 查数据注水是否缺字段、时区是否不一致
5. 确认有没有插件或第三方脚本抢先改 DOM

`suppressHydrationWarning` 只适合时间戳这类已知、可控的文本差异。用它盖住结构不一致，会把真正的 bug 藏起来。

面试收束：水合的前提是两端第一次渲染结果一致。凡是只有浏览器才知道的状态，都不要出现在首屏同步渲染路径里。
