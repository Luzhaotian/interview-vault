---
id: react-memo
title: React.memo、useMemo、useCallback 怎么用？
category: React
hot: true
difficulty: medium
tags:
  - memo
  - useMemo
  - useCallback
  - 性能
question: 这三个 API 分别缓存什么？什么情况下用了也没有收益？memo 的浅比较、依赖数组和 React Compiler 分别要注意什么？
answerFocus: memo 缓存组件渲染结果，props 浅比较没变时跳过函数组件重渲染。useMemo 缓存计算结果，useCallback 缓存函数引用。它们都不是默认优化，只有在能避免昂贵计算，或减少 memo 子组件无效渲染时才值得用。父组件每次渲染都新建对象或函数，引用变了，memo 就会失效。子组件本身很轻时，比较成本可能比重新渲染更高。依赖数组写漏会导致读到旧值。React Compiler 能自动做一部分记忆化后，许多手写包裹会变得没必要，但仍要保证渲染足够纯。
followUps:
  - question: 为什么传给 memo 子组件的新对象会让缓存失效？
    answer: memo 默认浅比较 props。父组件每次渲染都新建对象或函数，引用变了，子组件就会重新渲染。需要时把对象和回调用 useMemo、useCallback 稳住，或者把状态下沉，让父组件少传这些新引用。
  - question: React Compiler 会怎样影响这些手写优化？
    answer: 编译器能自动做一部分记忆化后，许多手写 memo、useMemo、useCallback 会变得没必要。但仍要保证渲染足够纯，才能让自动优化成立。不要在还没确认项目启用编译器时，就假设手写优化都可以删掉。
  - question: useMemo 和 useCallback 可以互相替代吗？
    answer: useCallback(fn, deps) 基本等价于 useMemo(() => fn, deps)。它们一个缓存值，一个缓存函数。如果只是为了稳定引用，两者都能做；如果是缓存计算结果，用 useMemo。不要为了“看起来优化了”到处包裹。
---

三个 API 经常被一起问，因为它们都和“复用上一次结果”有关，但缓存对象不同。

- `React.memo`：props 浅比较没变时，跳过函数组件重渲染
- `useMemo`：依赖不变时，复用计算结果
- `useCallback`：依赖不变时，复用同一个函数引用

```jsx
const List = memo(function List({ items, onSelect }) {
  return items.map((item) => (
    <button key={item.id} onClick={() => onSelect(item.id)}>
      {item.title}
    </button>
  ))
})

function Page() {
  const [keyword, setKeyword] = useState('')
  const [items, setItems] = useState([])

  const filtered = useMemo(
    () => items.filter((item) => item.title.includes(keyword)),
    [items, keyword],
  )

  const handleSelect = useCallback((id) => {
    console.log(id)
  }, [])

  return (
    <>
      <input value={keyword} onChange={(e) => setKeyword(e.target.value)} />
      <List items={filtered} onSelect={handleSelect} />
    </>
  )
}
```

`List` 被 `memo` 包住后，只有 `items` 或 `onSelect` 引用变化才会重渲染。如果 `handleSelect` 每次都是新函数，`memo` 就失效。这就是 `useCallback` 最常见的用途：配合 `memo` 稳住回调。

`useMemo` 适合计算确实贵的场景，比如大列表过滤、复杂转换。一个简单的 `items.length` 不必包。`useMemo` 也常用来稳住传给 `memo` 子组件的对象：

```jsx
const style = useMemo(() => ({ color: theme.color }), [theme.color])
```

没有 `memo` 的普通子组件，父组件一渲染它默认也会渲染。这时给子组件传稳定对象，通常没有收益。

什么情况下用了也没收益：

- 子组件很轻，浅比较成本不低于重新渲染
- 父组件每次都传入新的对象、数组、内联函数，比较总是失败
- 依赖数组写错，缓存了过期结果，或者几乎每次都失效
- 计算本身很便宜，`useMemo` 的比较和内存开销反而更明显

`memo` 可以传第二个参数自定义比较函数，但默认浅比较已经覆盖大多数场景。自定义比较如果漏字段，会出现界面不更新；如果比较过深，又可能比重新渲染更贵。

依赖数组要包含回调里用到的所有响应式值：

```jsx
const handleSave = useCallback(() => {
  save(id, draft)
}, [id, draft])
```

漏了 `draft`，点击保存时可能提交旧草稿。这比“少渲染一次”更严重。

React Compiler 会推动大家少手写记忆化，更多关注组件纯度和数据流。面试时可以补一句：先确认有没有真实性能问题，再定位是计算贵还是渲染次数多，最后才加缓存。不要把这三个 API 当成默认写法。

面试收束：先分清三者分别缓存什么，再讲 `memo` 浅比较为什么会被新引用打破。给出“有真实问题再优化”的判断顺序，并提到 Compiler 会改变手写习惯。
