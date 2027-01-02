---
id: react-fiber
title: React Fiber 解决了什么问题？
category: React
hot: true
difficulty: hard
tags:
  - Fiber
  - 调度
  - 可中断渲染
question: 请说明 Fiber 架构的核心思想，以及它和可中断渲染、render/commit 两阶段的关系。为什么并发特性要求渲染可重入？
answerFocus: Fiber 把渲染工作拆成可暂停的单元，每个节点是一个工作单元，做完后可以把控制权交回浏览器。这样 React 能按优先级调度更新，避免长时间占用主线程。render 阶段计算新的界面树，可以被打断和重做；commit 阶段把变更一次性提交到 DOM，并执行布局副作用，用户看到的更新发生在 commit。因为 render 可能被打断重来，这个阶段必须尽量纯，副作用放到 commit 之后的 effect 里。并发更新、Suspense、transition 都建立在这套调度能力上。
followUps:
  - question: render 阶段和 commit 阶段有什么区别？
    answer: render 阶段计算新的界面树，可以被打断；commit 阶段把变更一次性提交到 DOM，并执行布局副作用。用户看到的更新发生在 commit。commit 不能中途停下来给用户看半成品，所以必须快、必须同步完成这一轮提交。
  - question: 并发特性为什么要求渲染可重入？
    answer: 同一次更新可能渲染多次，只有渲染过程可重入、结果可丢弃，React 才能安全地让出主线程再继续。如果 render 里发请求、改 DOM、写外部变量，重入时就会产生重复副作用。
  - question: Fiber 节点上大概存了什么？
    answer: 它保存组件类型、props、state、对应的 DOM 节点，以及 child、sibling、return 这些链表指针。Hooks 状态也挂在 Fiber 上，按调用顺序存放。面试时不必背字段名，但要知道 Fiber 既是工作单元，也是组件实例的内部记录。
---

旧的递归渲染一旦开始就很难打断。组件树一大，一次更新可能长时间占用主线程，输入、动画、滚动都会卡住。Fiber 把组件树变成链表结构的工作单元，每个单元做完后都可以把控制权交回浏览器。

可以把它理解成：

```txt
App
 ├─ Header
 └─ Main
     ├─ List
     └─ Footer
```

递归渲染时，这棵树会一口气走完。Fiber 则把每个节点变成可中断的工作：处理完当前节点，看看还有没有更高优先级的任务，有就先让路，没有再继续 child 或 sibling。

两阶段必须分开讲：

- **render 阶段**：根据最新 state 计算出新的 Fiber 树和副作用列表。这个阶段可中断、可丢弃、可重做。
- **commit 阶段**：把变更一次性应用到真实 DOM，并执行 `useLayoutEffect`、ref 更新等。这个阶段不可中断。

用户看到界面变化，发生在 commit，而不是 render。所以 render 可以在后台做一半再扔掉，只要最终 commit 的是最新结果。

这也解释了为什么渲染函数必须尽量纯：

```jsx
function List({ items }) {
  // 不要在这里发请求、改 document.title、写全局变量
  return items.map((item) => <Row key={item.id} item={item} />)
}
```

并发模式下，同一次更新可能 render 多次。如果 render 里就产生副作用，重入时会重复请求、重复改 DOM。请求和订阅放到 `useEffect`，测量布局放到 `useLayoutEffect`。

优先级是 Fiber 调度的另一半。点击、输入属于紧急更新；列表过滤、非紧急刷新可以标成 transition。React 可以先响应用户输入，再去做昂贵渲染。没有可中断的工作单元，优先级就无从谈起。

`useState` 的状态也存在 Fiber 上。函数组件每次执行都是一次 render，Hooks 按调用顺序从当前 Fiber 取出对应状态。这就是 Hooks 不能写在条件语句里的底层原因。

和虚拟 DOM 的关系：虚拟 DOM 描述“界面应该长什么样”，Fiber 解决“这次更新怎么拆开、怎么调度、怎么提交”。没有 Fiber，声明式更新仍然可以做，但很难在大树上保持可中断和分优先级。

React 16 引入 Fiber，替代了之前的 Stack Reconciler。之后的 Concurrent Features、Suspense、`startTransition`，都建立在这套可中断渲染上。React 18 的自动批处理和并发根节点，也是同一条演进线。

面试收束：先讲旧递归渲染会卡住主线程，再讲 Fiber 把工作拆成可暂停单元。把 render 可中断、commit 不可中断讲清楚，并说明为什么 render 必须纯。能点出 Hooks 状态挂在 Fiber 上，这题就立住了。
