---
id: react-hooks-rules
title: Hooks 为什么不能写在条件语句里？
category: React
hot: true
difficulty: medium
tags:
  - Hooks
  - 调用顺序
question: 请解释 React Hooks 的调用规则，以及为什么必须保持稳定的调用顺序。自定义 Hook、提前返回和 eslint 规则分别要注意什么？
answerFocus: React 按调用顺序把 Hooks 存在组件对应的 Fiber 链表或数组里。函数组件每次渲染都会从头执行，React 不靠变量名识别 useState，而是靠这是第几个 Hook。条件调用、循环调用或提前返回之后再调用，都会打乱顺序，导致状态错位。所以只能在函数组件或自定义 Hook 的顶层调用，不能在普通函数、条件、循环里调用。自定义 Hook 要以 use 开头，方便人和 lint 检查继续遵守这套规则。条件逻辑应该放进 Hook 内部，或放到 Hook 调用之后。
followUps:
  - question: 自定义 Hook 为什么也要以 use 开头？
    answer: 这是约定，让人和 lint 规则能识别它内部用了 Hook，从而继续检查调用顺序。不叫 useXxx，规则就很难判断它是否遵守 Hooks 规则。自定义 Hook 本身也必须在顶层调用，不能在条件里调用。
  - question: 为什么函数组件每次渲染都会重新执行？
    answer: 函数组件本身就是渲染函数。状态存在 React 内部的 Fiber 上，组件函数每次执行都根据最新 props 和 state 算出新的界面描述。Hooks 靠这次执行中的调用顺序，把状态对回上一次。
  - question: 如果某个状态只在条件成立时才需要，应该怎么写？
    answer: 仍然在顶层调用 useState，再在渲染或事件里按条件使用这个状态。不要把 useState 放进 if。也可以把条件分支拆成两个子组件，让每个组件自己拥有稳定的 Hooks 顺序。
---

函数组件每次渲染都会从头执行。React 不靠变量名识别 `useState`，而是靠“这是第几个 Hook”。

```jsx
function Form() {
  const [name, setName] = useState('')
  const [age, setAge] = useState(18)
  const inputRef = useRef(null)
  // 第 1 个 Hook 是 name
  // 第 2 个 Hook 是 age
  // 第 3 个 Hook 是 inputRef
}
```

第一次渲染按顺序创建状态，之后的渲染按同样顺序取回。如果某次少调用了一个 Hook，后面的状态就会全部错位：`age` 可能读到 `name` 的值，`ref` 可能对上 `age`。

错误写法：

```jsx
function Profile({ editable }) {
  if (!editable) {
    return <ReadOnly />
  }

  const [draft, setDraft] = useState('')
  return <input value={draft} onChange={(e) => setDraft(e.target.value)} />
}
```

`editable` 从 `false` 变成 `true` 时，这次渲染才出现 `useState`。React 看到的 Hooks 数量和顺序都变了。正确做法是始终调用 Hook：

```jsx
function Profile({ editable }) {
  const [draft, setDraft] = useState('')

  if (!editable) {
    return <ReadOnly />
  }

  return <input value={draft} onChange={(e) => setDraft(e.target.value)} />
}
```

条件可以决定渲不渲染，不能决定调不调 Hook。

规则可以收成三条：

- 只在函数组件或自定义 Hook 的顶层调用
- 不要在 `if`、循环、嵌套函数、`try/catch` 的不稳定分支里调用
- 不要在普通工具函数里调用

自定义 Hook 也遵守同一套规则：

```jsx
function useQuestion(id) {
  const [data, setData] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetchQuestion(id).then((next) => {
      if (!cancelled) setData(next)
    })
    return () => {
      cancelled = true
    }
  }, [id])

  return data
}
```

`useQuestion` 内部用了 Hook，所以它自己也只能在顶层调用。名字以 `use` 开头，是为了让 `eslint-plugin-react-hooks` 能检查它。

提前返回必须发生在所有 Hook 调用之后，或者把分支拆成子组件。循环里渲染列表时，不要在 `map` 回调里调 Hook；应该把每一项做成独立组件，让每个实例拥有自己的 Hooks 链表。

```jsx
function List({ items }) {
  return items.map((item) => <Row key={item.id} item={item} />)
}

function Row({ item }) {
  const [open, setOpen] = useState(false)
  return <div onClick={() => setOpen(!open)}>{open ? item.detail : item.title}</div>
}
```

每个 `Row` 都是独立组件实例，Hooks 顺序互不影响。`key` 变化导致实例重建时，状态会重置，这是另一件事。

React 官方的 Hooks 规则检查能在编译或 lint 阶段拦住大部分违规。面试时不要只说“规定如此”，要讲清 Fiber 上按顺序存放状态。

面试收束：先说明 React 靠调用顺序对齐状态，再给一个条件调用导致错位的例子。补上自定义 Hook 命名、提前返回和列表项拆组件，这题就完整了。
