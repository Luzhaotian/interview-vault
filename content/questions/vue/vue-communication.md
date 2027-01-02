---
id: vue-communication
title: Vue 组件之间怎么通信？
category: Vue
hot: true
difficulty: medium
tags:
  - 组件通信
  - provide
  - Pinia
question: 请按父子、跨层级、全局状态分别说明 Vue 里常用的通信方式，以及怎么选。为什么不建议用事件总线把所有通信都做成全局广播？
answerFocus: 父子用 props 和 emits，需要双向同步时用 v-model。跨层级用 provide/inject，适合主题、表单上下文这类局部依赖。多个页面共享的业务状态用 Pinia。兄弟组件优先把状态提升到共同父级，不要直接互调。事件总线缺少类型和来源追踪，中大型项目里优先用明确的数据流。provide/inject 没有统一的变更入口和调试工具，不适合当全局 store。选择时先看共享范围和生命周期，而不是先找一个万能 API。
followUps:
  - question: provide/inject 为什么不适合当全局状态？
    answer: 它适合祖先向后代传递依赖，但来源分散后很难追踪谁改了值。跨页面、可调试、需要持久化的全局状态更适合 Pinia 这类显式 store。provide 的普通值也不是响应式的，必须传 ref 或 reactive 才能让后代跟上更新。
  - question: 兄弟组件为什么不建议直接互调？
    answer: 兄弟之间没有稳定的父子契约，直接互调会把组件耦死。更常见的做法是状态提升到共同父级，再分别用 props 下发、用事件回收。共享范围继续扩大时，再交给 store。
  - question: 什么时候用 v-model，什么时候用普通事件？
    answer: 这个值需要和父组件持续同步，比如输入框、开关，用 v-model。提交、删除、打开详情这类一次性通知，用普通 emits 更清楚。不要把所有子传父都包装成 v-model。
---

按距离选方式，比罗列 API 更清楚。

父子通信是最基本的契约：

```vue
<!-- 父 -->
<QuestionCard :title="title" @select="onSelect" />

<!-- 子 -->
<script setup>
defineProps<{ title: string }>()
const emit = defineEmits<{ select: [id: string] }>()
</script>
```

父传子靠 props，子传父靠事件。数据留在持有它的那一层，子组件不要直接改 props。需要双向时，用 `v-model`，本质仍是 prop 加 `update:xxx` 事件。

跨一层两层还可以继续传 props。层数一多，中间组件会被迫转发自己并不使用的数据，这就是 prop drilling。这时用 `provide/inject`：

```ts
const theme = ref('light')
provide('theme', theme)

const theme = inject('theme', ref('light'))
```

它适合主题、表单校验上下文、组件库内部协作。问题是数据来源不够显式，复杂业务里很难看出谁在改。所以它不适合当全局状态库。

全局业务状态用 Pinia：

```ts
const user = useUserStore()
```

登录用户、权限、跨路由筛选条件，生命周期超过单个页面，需要调试和持久化，放到 store 更合适。

兄弟组件：

```vue
<!-- 不要让 A 直接拿到 B 的实例去改 -->
<FilterBar @change="keyword = $event" />
<QuestionList :keyword="keyword" />
```

共同父组件持有 `keyword`，这就是状态提升。范围再大，再上升到 Pinia。

其它手段和边界：

- `attrs`：父组件传来但子组件没声明为 props 的属性和监听器，适合封装基础组件
- `expose` / 模板 ref：父组件调用子组件方法，比如 `formRef.validate()`。这是命令式出口，不适合当常规数据流
- 事件总线：Vue 3 已经去掉实例上的 `$on`。mitt 这类库能用，但事件从哪来、谁在听，后期很难查
- 路由参数和 query：跨页面传递可分享的状态，比如当前题目 id、筛选条件

选择顺序可以记成：

1. 能留在本地的，留在本地
2. 父子之间，props / emits / v-model
3. 多层布局依赖，provide / inject
4. 跨页面业务状态，Pinia
5. 可分享、可刷新恢复的状态，放到路由

Vue 2 项目里常见的 `this.$root`、`$parent`、事件总线，维护成本都高。面试时主动说“不推荐”，比只报 API 名字更能体现边界意识。

面试收束：按父子、跨层级、全局三条线讲，并给出选择顺序。强调单向数据流，以及不要用事件总线包办所有通信。能指出 provide/inject 和 Pinia 的分工，这题就完整了。
