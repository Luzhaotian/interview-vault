---
id: vue-provide-inject
title: provide 和 inject 怎么用？
category: Vue
hot: true
difficulty: medium
tags:
  - provide
  - inject
  - 依赖注入
question: 请说明 provide/inject 的适用场景，以及为什么它不适合直接当全局状态库。inject 的值默认是响应式的吗？如何保持响应式并避免来源不清？
answerFocus: provide 由祖先提供值，inject 由后代读取，适合跨多层传递主题、表单上下文、组件库配置这类依赖，避免一层层手写 props。如果 provide 的是 ref 或 reactive，后代拿到的仍是响应式引用；如果 provide 的是普通值，后来改原始变量，inject 不会自动更新。inject 最好提供默认值，组件才能在缺少 provider 时单独使用。它没有统一的变更入口和调试工具，复杂业务状态更适合 Pinia。为了来源清楚，推荐用 Symbol 或 InjectionKey 做类型化注入，并尽量提供修改方法，而不是让任意后代直接改。
followUps:
  - question: inject 的值默认是响应式的吗？
    answer: 取决于 provide 出去的是什么。provide 的是 ref 或 reactive，后代拿到的仍是响应式引用。provide 的是普通字符串或数字，后来改原始变量，inject 不会自动更新。需要响应式时，把 ref 本身提供出去，不要 provide 一个当时解包后的普通值。
  - question: 为什么要给 inject 提供默认值？
    answer: 组件不一定总能找到对应的 provide。默认值能避免注入失败，也方便单独使用这个组件。开发环境里，缺少 provider 且没有默认值时，Vue 会给出警告。
  - question: 为什么推荐用 Symbol 做注入键？
    answer: 字符串键在大型项目里容易撞名，尤其是组件库和业务代码混用时。Symbol 或 TypeScript 的 InjectionKey 能减少冲突，也让 inject 的类型更准确。键应该从共享模块导出，不要在各处手写同一段字符串。
---

`provide/inject` 解决的是多层传递，避免中间组件转发自己并不使用的 props。

```vue
<!-- 祖先 -->
<script setup>
import { provide, ref } from 'vue'

const theme = ref('light')
provide('theme', theme)
provide('setTheme', (next: string) => {
  theme.value = next
})
</script>

<!-- 后代 -->
<script setup>
import { inject, ref } from 'vue'

const theme = inject('theme', ref('light'))
const setTheme = inject<(next: string) => void>('setTheme')
</script>
```

后代读 `theme.value`，祖先改 `theme.value`，中间层不必知道这件事。这适合：

- 主题、语言、尺寸
- 表单的校验上下文、禁用状态
- 组件库里 Tabs、Select 这类父子协作
- 布局向深层页面传递只读配置

响应式是这题最容易答错的点：

```ts
const count = ref(0)
provide('count', count) // 后代 inject 到的是 ref，能跟上更新
provide('countValue', count.value) // 传出去的是当时的数字 0，之后不会变
```

`reactive` 对象也可以直接 provide，后代改字段会反映到同一份代理上。但“任意后代都能改”会让数据流变乱。更稳的做法是提供只读状态和显式修改函数，或者 `provide(key, readonly(state))`。

TypeScript 下用 `InjectionKey`：

```ts
import type { InjectionKey, Ref } from 'vue'

export const themeKey: InjectionKey<Ref<string>> = Symbol('theme')

provide(themeKey, theme)
const theme = inject(themeKey, ref('light'))
```

这样 `inject` 的返回类型是明确的，也不会和别的 `'theme'` 字符串撞车。

`inject` 只能在 `setup` 或函数式组件的同步阶段调用，因为它要顺着当前组件实例向上找 provider。在 `setTimeout` 里再 `inject`，上下文已经不对了。

和 props 对比：

- props 来源显式，适合父子契约
- provide/inject 适合跨层依赖，来源要靠约定和类型键维持
- 能用 props 讲清楚的，不要为了省事改成注入

和 Pinia 对比：

- provide/inject 的范围是组件树局部
- 没有统一的 store 面板、插件和时间旅行
- 跨页面、需要持久化的用户态、权限、购物车，应该进 Pinia
- 组件库内部状态、表单上下文，不必上全局 store

应用级 `app.provide` 可以给整棵树提供依赖，比如路由、全局配置。它仍然是依赖注入，不是完整状态管理。

面试收束：先讲跨层传依赖，再强调 provide 出去的必须是 ref/reactive 才能保持响应式。补上默认值、Symbol 键，以及它和 Pinia 的分工。能指出不要 provide 解包后的普通值，这题就到位了。
