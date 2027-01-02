---
id: vue-v-bind
title: v-bind 和插值表达式有什么区别？
category: Vue
difficulty: easy
tags:
  - 模板
  - v-bind
  - 基础
question: 请说明 Vue 模板里 {{ }} 和 v-bind 分别用在什么地方。动态 class、布尔属性、对象展开绑定有哪些常见坑？
answerFocus: 插值用来把数据显示成文本，出现在标签中间。v-bind 用来把数据绑到属性上，比如 id、class、disabled、以及传给子组件的 props。属性绑定不能靠双花括号直接写进标签属性。缩写是冒号。绑定的是表达式结果，运行时会按真实类型传值，不是字符串拼接。class 和 style 常用对象或数组，按条件开关更清楚。布尔属性要注意 false 和空字符串的差别。v-bind 展开对象可以一次传入多个 props，但不要把不该透传的字段一并展开进去。
followUps:
  - question: v-bind:href 可以缩写成什么？
    answer: 可以写成 :href。同样，v-on:click 可以缩写成 @click。缩写只是写法更短，语义仍然是绑定表达式结果。
  - question: class 绑定为什么常用对象或数组？
    answer: 因为经常要按条件开关多个类名，对象和数组比手写字符串拼接更清楚。对象适合“这个类开或关”，数组适合把固定类和动态类组合起来。它还可以和普通 class 同时存在，Vue 会合并。
  - question: 为什么 disabled="false" 仍然可能是禁用状态？
    answer: 在 HTML 里，只要出现 disabled 属性，浏览器就可能当成禁用，和字符串内容关系不大。Vue 里应写 :disabled="isDisabled"，让布尔值决定是否保留这个属性。插值或普通字符串绑定很容易把 false 也变成看起来像有值。
---

`{{ title }}` 适合出现在标签中间，作为文本。Vue 会把结果转成字符串再插入，并且默认做 HTML 转义，降低把用户输入当成标签执行的风险。

```vue
<h1>{{ title }}</h1>
<p>{{ count + 1 }}</p>
```

插值里可以写简单表达式，但不要塞复杂逻辑。复杂计算放到 `computed`。插值也不能用在标签属性上，下面这种写法是错的：

```vue
<!-- 不要这样写 -->
<a href="{{ url }}">链接</a>
```

属性要用 `v-bind`：

```vue
<a :href="url">链接</a>
<button :disabled="loading">保存</button>
<QuestionCard :title="title" :difficulty="item.difficulty" />
```

`:` 是 `v-bind:` 的缩写。绑定的是 JavaScript 表达式，所以 `:count="1 + 1"` 传下去的是数字 `2`，而 `count="1 + 1"` 传下去的是字符串 `'1 + 1'`。给子组件传 props 时，这个差别经常导致类型对不上。

`class` 绑定：

```vue
<div class="card" :class="{ active: isActive, disabled: loading }" />

<div :class="['card', isActive && 'active']" />
```

对象适合开关类名，数组适合组合。不要再手写 `'card ' + (isActive ? 'active' : '')`，条件一多就难维护。

`style` 可以绑对象，属性用驼峰或短横线都可以：

```vue
<div :style="{ fontSize: size + 'px', color: textColor }" />
```

布尔属性要绑真正的布尔值：

```vue
<button :disabled="loading">提交</button>
<input :readonly="locked" />
```

如果写成 `disabled="false"`，这是普通字符串属性，浏览器仍可能认为按钮被禁用。

一次绑定多个属性时，可以展开对象：

```vue
<QuestionCard v-bind="cardProps" />
```

封装基础组件时，也常用 `v-bind="$attrs"` 把未声明的属性透传下去。但页面业务组件不要图省事把整个大对象展开进去，否则子组件会收到一堆无关字段，排查也更难。

动态参数可以绑定属性名：

```vue
<a :[attrName]="url">链接</a>
```

这种写法少见，知道即可。更常见的是动态参数配合 `v-on`。

和 `v-model` 的关系：`v-model` 在原生输入框上，本质上也是 `value` 绑定加事件更新。只展示、不需要写回时，用 `:value` 就够了。

面试收束：先分清插值管文本、`v-bind` 管属性，再强调绑定的是表达式和真实类型。补上 class 对象写法和布尔属性的坑，这题就不会停在缩写介绍。
