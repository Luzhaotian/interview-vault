---
id: react-usestate
title: useState 的状态是怎么保存的？
category: React
hot: true
difficulty: medium
tags:
  - useState
  - Hooks
  - 渲染
question: 请说明函数组件重新执行时，useState 如何拿到上一次的状态，以及为什么更新状态会触发重新渲染。函数式更新、惰性初始化和批处理分别解决什么问题？
answerFocus: 状态不存在函数局部变量里，而是挂在该组件对应的 Fiber 上。每次渲染按 Hooks 调用顺序读取。调用 setState 会登记更新并安排重新渲染，下一次执行时读到新值。连续多次更新会被批处理，所以更新后立刻读 state 往往还是旧值。下一次状态依赖上一次时，应传入更新函数，避免闭包里拿到过期值。初始值如果计算很贵，用惰性初始化，避免每次渲染都执行。直接改 state 对象或数组不会触发更新，必须返回新的引用。
followUps:
  - question: 为什么连续多次 setState 有时只渲染一次？
    answer: React 会把同一轮里的多次更新合并，最后按最新状态渲染一次。这是批处理，不是状态丢了。React 18 在 Promise、setTimeout、原生事件里也会自动批处理。需要基于上一次状态时，用函数式更新。
  - question: 函数式更新 setCount(c => c + 1) 解决什么问题？
    answer: 它基于最新的待更新状态计算，避免闭包里拿到旧的 count。同一事件里连续加一，或异步回调里更新时，尤其必要。直接写 setCount(count + 1) 两次，通常只会加一。
  - question: 为什么 useState 的初始值有时要写成函数？
    answer: useState(createInitial()) 每次渲染都会执行 createInitial，即使初始值只用第一次。写成 useState(() => createInitial()) 后，只有首次挂载会计算。读取 localStorage、做昂贵初始化时，应该用这种惰性写法。
---

函数组件每次渲染都会重新执行，但 `useState` 的值不会丢。原因是状态存在组件对应的 Fiber 节点上，不存在这次函数调用的局部变量里。

```jsx
function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
```

第一次渲染时，React 在 Fiber 上创建 Hooks 记录，把 `count` 存成 `0`。点击后，`setCount` 登记一次更新并请求重新渲染。组件函数再次执行时，还是按“第一个 Hook”取出已经更新后的值。

所以这段代码不会像普通变量那样工作：

```jsx
function Counter() {
  let count = 0
  return (
    <button
      onClick={() => {
        count += 1
      }}
    >
      {count}
    </button>
  )
}
```

`count` 改了，但没有通知 React，界面不会更新。即便强制重新渲染，下一次函数执行又会把 `count` 初始化成 `0`。

`setCount` 不会立刻改掉当前渲染里的 `count`：

```jsx
function handleClick() {
  setCount(count + 1)
  console.log(count) // 仍是点击前的值
}
```

当前这次渲染的 `count` 是常量快照。新值要等下一次渲染才会出现。需要基于最新状态连续更新时：

```jsx
setCount((value) => value + 1)
setCount((value) => value + 1)
```

两次函数式更新会按队列依次计算，最终加二。如果写成两次 `setCount(count + 1)`，两次都基于同一个旧 `count`，通常只加一。

对象和数组必须返回新引用：

```jsx
const [user, setUser] = useState({ name: 'Ada', age: 18 })

// 错误：直接改原对象
user.age = 19
setUser(user)

// 正确
setUser((prev) => ({ ...prev, age: 19 }))
```

React 用引用判断状态有没有换成新值。原地修改后，即使调用了 `setUser`，也可能因为引用没变而跳过更新。

惰性初始化：

```jsx
const [list, setList] = useState(() => readLocalList())
```

`useState(readLocalList())` 每次渲染都会读一次本地存储，只是结果被丢掉。初始化函数只在首次挂载执行。

React 18 会自动批处理同一轮里的多次 `setState`。点击处理函数、Promise、`setTimeout` 里连续更新多个状态，通常只渲染一次。如果确实要立刻读更新后的 DOM，用 `flushSync` 或布局 effect，不要把业务逻辑建立在“setState 立刻生效”上。

状态应该放在真正需要它的组件。放得太高，无关子树也会跟着重渲染。能从现有 props 和 state 算出来的值，不要再存一份。

面试收束：先说明状态挂在 Fiber 上、按 Hooks 顺序取回，再讲更新后当前渲染仍是旧快照。补上函数式更新、不可变更新和惰性初始化，这题就完整了。
