---
id: ts-declaration
title: 声明文件解决什么问题？
category: TypeScript
hot: true
difficulty: hard
tags:
  - 声明文件
  - d.ts
  - 模块
question: 什么是 .d.ts？给没有类型的 JS 库补类型时要注意什么？declare module、三斜线指令和 package.json 的 types 字段分别做什么？
answerFocus: 声明文件只描述类型，不包含实现，编译后也不会生成对应 JS。它让 TypeScript 能检查 JS 模块、全局变量、资源导入和第三方库。补类型时要覆盖公开 API，写清参数和返回值，避免用 any 把检查全部关掉。declare module 用来给某个模块或通配资源补声明；三斜线指令用于旧的全局依赖；包的 types 或 exports 决定消费者如何找到声明。类型和运行时不一致时，检查通过也不代表线上安全。
followUps:
  - question: declare module 和普通模块声明有什么区别？
    answer: 普通 .ts 或 .d.ts 模块描述的是项目里真实存在或对外发布的实现。declare module 'pkg' 用来补充或凭空声明某个模块的类型，常见于给没有类型的包、图片、CSS Module 写声明。写错模块名时，真正的导入仍然找不到类型。
  - question: 为什么有的包要同时看 types 和源码？
    answer: 声明文件可能滞后、过宽或和实现不一致。对关键 API，对照源码或运行时导出，才能确认参数、返回值和是否真的存在。@types 包和库自带类型冲突时，也要以实际解析到的那一份为准。
  - question: 全局声明和模块声明怎么选？
    answer: 文件里有 import 或 export，它就是模块，顶层 declare 默认只在该模块内可见。要扩展 Window、给全局变量补类型，用 declare global，或写在没有 import/export 的脚本声明文件里。把全局声明误写进模块文件，是补类型时最常见的失效原因。
---

`.d.ts` 是类型说明书。业务代码 `import` 某个模块时，编译器靠它知道导出了什么、参数是什么、返回值是什么。它不参与打包，`tsc` 可以在 `declaration: true` 时从 `.ts` 源码生成声明，供其他 TypeScript 项目消费。

常见来源：

- 自己写的 JS 库补一份声明
- 库的 `package.json` 通过 `types` / `typings` / `exports` 指向声明
- DefinitelyTyped 上的 `@types/*`
- 项目里给图片、CSS Module、环境变量、`*.vue` 补模块声明

给没有类型的包补声明，最小可用的写法是：

```ts
// src/types/legacy-chart.d.ts
declare module 'legacy-chart' {
  export interface ChartOptions {
    container: HTMLElement
    data: number[]
  }

  export function render(options: ChartOptions): void
  export default render
}
```

资源模块也一样：

```ts
declare module '*.svg' {
  const src: string
  export default src
}

declare module '*.module.css' {
  const classes: Record<string, string>
  export default classes
}
```

全局变量要小心模块作用域：

```ts
export {}

declare global {
  interface Window {
    __APP_VERSION__: string
  }
}
```

如果这个 `.d.ts` 里既没有 `import` / `export`，也没有 `declare global`，它会被当成脚本，顶层声明进入全局。一旦文件变成模块，同样的 `interface Window` 可能就补不进去。

给第三方库补类型时的注意点：

- 先确认包本身有没有自带类型，避免和 `@types` 重复或打架
- 只声明公开 API，内部函数不必暴露
- 不要为了省事把参数写成 `any`
- 默认导出、命名空间导出、CommonJS `export =` 要按真实导出方式写
- 版本升级后，声明要跟着实现改

`export =` 和 `esModuleInterop` 经常一起被问到。老的 CommonJS 库可能是 `module.exports = fn`，声明写成 `export = fn`。消费侧的导入写法取决于 `esModuleInterop` 和 `allowSyntheticDefaultImports`。

三斜线指令 `/// <reference types="node" />` 现在更多出现在声明文件和旧项目里。现代项目更常靠 `tsconfig` 的 `types`、`typeRoots` 和模块解析。面试里知道它是“手动把另一份声明拉进当前编译上下文”即可。

类型和运行时可能脱节：声明写了 `foo(): string`，实现却返回 `number`，TypeScript 项目内部如果直接引用源码还能发现；只消费 `.d.ts` 的下游项目会被骗过去。所以声明是契约，不是运行时校验。

面试收束：先说明 `.d.ts` 只描述类型，再演示 `declare module` 和 `declare global`，最后讲模块与脚本作用域、以及声明可能撒谎。能指出“有 import 的文件里补 Window 要用 declare global”，这题就答到点子上了。
