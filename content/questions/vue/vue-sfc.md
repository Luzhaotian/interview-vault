---
id: vue-sfc
title: 什么是 Vue 单文件组件？
category: Vue
difficulty: easy
tags:
  - SFC
  - script setup
  - scoped
question: 请说明 `.vue` 单文件组件的组成，以及它比把代码拆在多个文件里好在哪。scoped 样式如何生效？script setup 和普通 script 有什么差别？浏览器能直接运行 .vue 文件吗？
answerFocus: 单文件组件把模板、逻辑和样式放在同一个 .vue 文件里，一个组件一份文件，边界清楚。浏览器通常不能直接运行它，需要 Vite 这类工具先编译成渲染函数和 CSS。scoped 会在编译时给元素和选择器加上属性标记，让样式主要作用在当前组件。script setup 是编译语法糖，顶层绑定会自动暴露给模板，defineProps 等宏也在这一层使用。单文件组件是组织方式，真正运行的仍是编译后的 JavaScript。样式如果要改子组件内部，需要 :deep，不要随便去掉 scoped 把污染扩散出去。
followUps:
  - question: scoped 样式是怎么做到局部生效的？
    answer: 编译时会给当前组件元素加上类似 data-v-xxxxx 的属性，并把选择器改写成带这个属性的形式。这样样式主要作用在当前组件。子组件根节点也会带上父组件的 scoped 属性，所以父组件可以改子组件根节点，但改内部节点要用 :deep。
  - question: 单文件组件能直接在浏览器里运行吗？
    answer: 通常不能。需要 Vite 或 vue-loader 先把模板编译成渲染函数，把 script setup 转成普通 setup，再处理 scoped CSS。开发环境和生产构建都依赖这套编译。
  - question: script setup 里为什么还能写两个 script 块？
    answer: 一个普通 script 可以写组件 name、inheritAttrs 这类选项，script setup 负责组合式逻辑。Vue 3.3 之后也可以用 defineOptions 在 script setup 里声明这些选项，不一定非要拆两个块。
---

`.vue` 文件一般包含三块：

```vue
<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <button class="btn" @click="count += 1">{{ count }}</button>
</template>

<style scoped>
.btn {
  padding: 8px 12px;
}
</style>
```

好处是：找一个按钮的结构、逻辑和样式时，不用在三个目录里来回跳。组件边界和文件边界一致，删除、移动、懒加载都更直接。

它不是浏览器原生格式。构建工具会做这些事：

- 把 `<template>` 编译成渲染函数
- 把 `<script setup>` 编译成 `setup()`，并把顶层绑定暴露出去
- 处理 `scoped`、CSS Modules、预处理器
- 生成浏览器能执行的 JS 和 CSS

所以面试时要说：单文件组件是组织方式，运行时看到的仍是 JavaScript。

`script setup` 的关键规则：

- 顶层变量和函数自动可用于模板
- `import` 进来的组件可以直接在模板里用
- `defineProps`、`defineEmits`、`defineExpose`、`defineModel` 是编译宏，不用 import
- 需要向外暴露方法时，用 `defineExpose`

```vue
<script setup lang="ts">
const props = defineProps<{ title: string }>()
const emit = defineEmits<{ close: [] }>()

function reset() {}
defineExpose({ reset })
</script>
```

普通 `<script>` 仍然有用，比如补充 `name`。Vue 3.3 起可以用 `defineOptions({ name: 'QuestionCard' })`，`keep-alive` 的 `include` 也依赖这个名字。

`scoped` 的机制：

编译后，当前组件元素会带上 `data-v-f3f3eg9` 这类属性，选择器变成 `.btn[data-v-f3f3eg9]`。子组件的根节点也会带上父组件的属性，所以父组件写 `.child { margin: 8px }` 往往能作用到子组件根节点。要改子组件内部，用：

```vue
<style scoped>
.wrapper :deep(.inner) {
  color: #333;
}
</style>
```

不要为了改一点样式就去掉 `scoped`，否则很容易污染全局。真正的全局样式放到单独的 CSS 文件，或使用不带 scoped 的样式块，并控制范围。

一个 `.vue` 文件也可以有多个 style 块，比如一个 scoped、一个写穿透样式。模板只能有一个。自定义块比如 `<i18n>` 可以存在，但要有对应工具处理。

和 JSX、渲染函数相比，SFC 模板对 Vue 编译器更友好，静态提升、PatchFlag 这些优化都能做。复杂动态逻辑仍然可以写渲染函数，但业务组件默认用 SFC 即可。

面试收束：先讲三块组成和构建编译，再说明 `script setup` 与 `scoped`。强调浏览器不能直接跑 `.vue`，以及 `:deep` 的使用边界。
