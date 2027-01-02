---
id: react-controlled
title: 受控组件和非受控组件有什么区别？
category: React
hot: true
difficulty: medium
tags:
  - 表单
  - 受控组件
  - 非受控组件
question: 请说明受控组件和非受控组件的差异，以及表单场景该怎么选。value 从 undefined 变成字符串、文件输入和默认值分别有哪些坑？
answerFocus: 受控组件的值由 React state 驱动，每次输入都走 onChange，React 是唯一数据源，方便校验、禁用按钮和其他字段联动。非受控组件把值留在 DOM 里，用 defaultValue 给初始值，需要时再用 ref 读取。需要即时校验或联动时用受控，简单一次性提交可用非受控。不要让 value 在 undefined 和字符串之间切换，否则会从非受控突然变成受控，React 会警告。文件输入出于安全通常保持非受控。受控组件每个按键都会触发渲染，大多数业务表单仍然更稳。
followUps:
  - question: 为什么受控输入框的 value 不能是 undefined 再变成字符串？
    answer: undefined 会让输入框先变成非受控，之后再传入字符串又切回受控，React 会警告，输入状态也可能跳动。应一开始就给空字符串。不要用可能为空的接口字段直接当 value，先兜底成 ''。
  - question: 文件输入为什么通常是非受控的？
    answer: 文件路径出于安全不能由脚本随意设置，value 不好受控。通常用 ref 在提交时读取用户选中的文件。如果要做预览或校验，可以在 onChange 里读 files，但不要试图用 state 去回写文件路径。
  - question: defaultValue 改了，非受控输入框会跟着变吗？
    answer: 不会。defaultValue 只在首次挂载时生效。后续要重置非受控表单，可以改 key 让组件重建，或直接操作 DOM。受控组件则只要改 state，界面就会跟着变。
---

表单值到底由谁保存，决定了受控还是非受控。

受控组件：

```jsx
function NameField() {
  const [name, setName] = useState('')

  return <input value={name} onChange={(event) => setName(event.target.value)} />
}
```

每次输入都会更新 state，再把新值传回 `value`。React 是唯一数据源。你可以立刻做这些事：

- 校验格式，决定按钮能不能点
- 把输入同步到别的字段
- 强制转大写、限制长度
- 从外部重置表单

非受控组件：

```jsx
function NameField() {
  const inputRef = useRef(null)

  function handleSubmit(event) {
    event.preventDefault()
    const name = inputRef.current?.value ?? ''
    submit(name)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input ref={inputRef} defaultValue="" />
      <button type="submit">保存</button>
    </form>
  )
}
```

初始值用 `defaultValue`，之后由 DOM 自己保存。提交时再通过 ref 读取。它写起来短，也不会每个按键都触发 React 渲染。

怎么选：

- 需要即时校验、联动、受控展示：用受控
- 简单搜索框、一次性提交、和第三方非 React 控件集成：可以非受控
- 大多数业务表单，受控更符合 React 数据流

受控输入的空值陷阱：

```jsx
const [name, setName] = useState()

// 第一次 value 是 undefined，输入框变成非受控
// 后来接口回来，value 变成字符串，又切回受控
<input value={name} onChange={(e) => setName(e.target.value)} />
```

React 会警告组件正在从非受控切到受控。一开始就写成 `useState('')`。如果值来自可能为空的 props，写成 `value={props.name ?? ''}`。

`checkbox` 对应的是 `checked`，不是 `value`：

```jsx
<input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} />
```

文件输入：

```jsx
<input type="file" ref={fileRef} onChange={(event) => setFile(event.target.files?.[0] ?? null)} />
```

出于安全，脚本不能随意设置文件路径，所以文件框通常保持非受控。可以用 state 保存选中的 `File` 对象做预览，但不要给文件框传一个字符串 `value`。

非受控的 `defaultValue` 只生效一次。父组件后来改了默认值，输入框不会自动更新。要重置时：

```jsx
<Form key={formId} defaultValues={data} />
```

换 `key` 让组件重建，是非受控表单重置的常见手法。

React 19 对表单有更多原生支持，比如 form action，但受控和非受控的基本分工没有变。面试时先把“值存在 state 还是 DOM”讲清，再补空值切换和文件输入这两个坑。

面试收束：先对比唯一数据源和 DOM 自管，再给出选择标准。能指出 `value={undefined}` 的切换警告，以及文件输入通常非受控，这题就完整了。
