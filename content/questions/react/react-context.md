---
id: react-context
title: Context 适合解决什么问题？
category: React
hot: true
difficulty: medium
tags:
  - Context
  - 渲染
  - 状态管理
question: 请说明 Context 的适用场景，以及它为什么不能完全替代专门的状态库。Provider 的 value 变化后，消费组件为什么会重渲染？怎样减少无效更新？
answerFocus: Context 用来跨层级传递主题、登录用户、语言这类相对稳定的数据，避免一层层 props。它解决的是依赖注入和跨层读取，不是完整的状态管理方案。Provider 的 value 一变，所有消费该 Context 的组件都会重新渲染，即使它们只用到其中一部分字段。高频变化的状态，比如鼠标位置、输入中间态，不适合直接放进一个大 Context。可以把 Context 拆细，把 state 和 dispatch 分开，并稳定 provider 的 value。局部状态仍应留在组件内部。复杂全局状态如果还需要选择器、中间件和细粒度订阅，再考虑专门的状态库。
followUps:
  - question: 怎么减少 Context 引起的无效渲染？
    answer: 把 Context 拆细，只让真正依赖变化值的组件订阅。稳定 provider 的 value，避免每次渲染都传入新对象。必要时再配合 memo，让不消费 Context 的中间层挡住一部分重渲染。
  - question: 为什么要把 state 和 dispatch 拆成两个 Context？
    answer: dispatch 通常不变，只消费动作的组件不必因为 state 更新而重渲染。拆开后订阅范围更精确。如果两个值的变化频率差很多，也应该拆成不同 Context。
  - question: Context 和 props 怎么选？
    answer: 只有一两层、而且中间组件本身也需要这些数据时，props 更直观。很多深层节点都要读同一份相对稳定的数据时，再用 Context。不要为了少写几层 props，就把所有状态都塞进 Context。
---

当很多深层组件都要读同一份数据时，逐层传 props 会让中间组件被迫转发自己并不使用的字段。Context 提供了一条跨层读取通道。

```jsx
const ThemeContext = createContext('light')

function App() {
  const [theme, setTheme] = useState('light')
  const value = useMemo(() => ({ theme, setTheme }), [theme])

  return (
    <ThemeContext.Provider value={value}>
      <Page />
    </ThemeContext.Provider>
  )
}

function Toolbar() {
  const { theme, setTheme } = useContext(ThemeContext)
  return <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>{theme}</button>
}
```

常见适用场景：

- 主题、语言、当前用户
- 路由信息、权限开关
- 组件库内部的复合组件协作

它的限制也很明确：

- Provider 的 `value` 变化后，所有消费组件都会更新
- 不适合鼠标位置、输入中间态这类高频状态
- 没有选择器，不能只订阅对象里的某一个字段
- 缺少中间件、时间旅行这些状态库能力

`value` 如果每次渲染都是新对象，即使字段没变，消费组件也会更新：

```jsx
<ThemeContext.Provider value={{ theme, setTheme }}>
```

所以要用 `useMemo` 稳住，或把不常变的数据和更新函数拆开：

```jsx
const ThemeStateContext = createContext('light')
const ThemeDispatchContext = createContext(() => {})
```

只负责切换主题的按钮消费 dispatch，主题变化时它不必重渲染。这是 Context 性能优化里最常见的拆分。

中间组件默认不会因为 Context 变化而重渲染，真正订阅的是调用了 `useContext` 的组件。但如果中间层自己也消费了 Context，或者 Provider 包得太高，更新范围就会变大。把 Provider 放到真正需要共享的那棵子树，不要一上来就挂到应用根上。

Context 也不能替代所有状态：

- 输入框草稿、弹窗开关，留在组件内
- 兄弟组件共享，先考虑状态提升
- 跨页面、高频、需要细粒度订阅的业务状态，再上 Redux、Zustand 这类库
- Context 可以当这些库的注入通道，但不必自己承担全部状态逻辑

React 19 里可以用 `use(Context)` 读取，并且允许在条件语句里使用。这和 `useContext` 的订阅语义一致，只是调用方式更灵活。面试时知道即可。

面试收束：先讲 Context 解决跨层传递，再强调 value 变化会让所有消费者重渲染。给出拆分 Context、稳住 value 的做法，并说明它和状态库的分工。
