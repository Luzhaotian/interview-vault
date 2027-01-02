---
id: react-render
title: React 为什么会重新渲染？
category: React
hot: true
difficulty: medium
tags:
  - 渲染
  - 状态
  - 性能
question: 请说明 React 组件重新渲染的常见原因，以及如何避免无意义渲染。父组件渲染、Context 变化、引用变化分别会怎样影响子组件？
answerFocus: 自身 state 变化、父组件渲染、context 变化都会触发重渲染。父组件重新渲染时，子组件默认也会跟着渲染，即使 props 看起来没变。可以用状态下沉、拆分组件、memo、稳定引用和合理的 Context 拆分来减少无效渲染。先找真正的性能问题，再考虑优化。useMemo 和 useCallback 只有在计算很贵，或要把稳定引用传给 memo 子组件时才值得用。列表保持稳定 key。React Compiler 会推动大家少手写记忆化，更多关注组件纯度。
followUps:
  - question: useMemo 和 useCallback 什么时候真的有用？
    answer: 计算很贵，或要把稳定引用传给 memo 子组件、作为 effect 依赖时才值得用。到处包一层通常没有收益，还会让依赖更难维护。先确认瓶颈，再决定要不要缓存。
  - question: React 19 的编译器会改变哪些优化习惯？
    answer: 它会推动大家少手写记忆化，更多关注组件纯度和数据流。性能优化从到处包 Hook 转向让编译器能看懂代码。项目如果还没启用编译器，现有的 memo 习惯仍然要按实际收益判断。
  - question: 父组件渲染时，子组件一定会渲染吗？
    answer: 默认会。函数组件没有默认的 props 比较。只有子组件被 memo 包住，并且 props 浅比较没变时，才可能跳过。children 如果是父组件每次新建的元素，memo 也可能失效，因为 children 引用变了。
---

React 重新渲染，意思是组件函数再次执行，算出新的界面描述。它不等于每次都会改真实 DOM。Diff 之后，没变化的节点可以复用。但函数执行本身、子树继续往下走，仍然有成本。

常见触发原因：

- 组件自己的 `state` 或 `useReducer` 更新
- 父组件重新渲染，子组件默认也会跟着渲染
- 订阅的 Context 值变化
- 自定义 Hook 内部的状态更新，也会让调用它的组件更新

```jsx
function Parent() {
  const [count, setCount] = useState(0)
  return (
    <>
      <button onClick={() => setCount(count + 1)}>{count}</button>
      <ExpensiveTree />
    </>
  )
}
```

`count` 一变，`Parent` 重渲染，`ExpensiveTree` 即使不接收 `count`，默认也会重渲染。这是最常见的“无意义渲染”来源。

处理顺序：

1. 先确认有没有真实卡顿，不要为了优化而优化
2. 把状态放到真正需要它的组件，也就是状态下沉
3. 把昂贵子树拆出去，必要时用 `memo`
4. 稳住传给 memo 子组件的对象、数组、函数引用
5. Context 拆细，避免一个大 value 带动整棵树

状态下沉的例子：

```jsx
function Parent() {
  return (
    <>
      <Counter />
      <ExpensiveTree />
    </>
  )
}

function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```

`count` 只存在于 `Counter`，点击时 `ExpensiveTree` 不必跟着渲染。

`memo` 不是免费午餐。它要浅比较 props。父组件如果每次都传入 `style={{ color: 'red' }}` 或内联箭头函数，比较总会失败。这时要么稳住引用，要么接受子组件重渲染。子组件很轻时，`memo` 的比较成本可能更高。

Context 的特点是：Provider 的 value 一变，所有 `useContext` 的组件都会更新。把高频状态和低频状态拆开，比到处包 `memo` 更有效。

列表要保持稳定 `key`。`key` 乱变会导致节点重建，比普通重渲染更贵，状态也会丢。

开发时可以用 React DevTools 的高亮更新，看是谁在频繁渲染。不要只凭感觉加 `useMemo`。

渲染必须保持纯。不要在渲染阶段改外部变量、发请求、直接操作 DOM。并发渲染下，一次更新可能渲染多次，不纯的渲染会放大问题。

面试收束：先列出三类触发原因，再给出状态下沉、拆分、memo、稳定引用的顺序。强调父组件渲染会带动子组件，以及先定位再优化。能提到 Compiler 会改变手写记忆化习惯，这题就完整了。
