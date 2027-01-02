---
id: eng-webpack-vite
title: Webpack 和 Vite 有什么区别？
category: 全站工程化
hot: true
difficulty: medium
tags:
  - Webpack
  - Vite
question: 请比较 Webpack 和 Vite 在开发服务器、热更新、生产构建和插件生态上的差别，并说明什么项目不该急着迁移。
answerFocus: Webpack 开发和生产都先建依赖图再打包，改一个文件往往要重算受影响模块，所以大项目冷启动和热更新都偏慢。Vite 开发阶段让浏览器按原生 ESM 请求模块，源码用 esbuild 按需转换，依赖先预构建；只有真正被访问到的文件才会编译。生产阶段 Vite 仍要打包，当前默认走 Rollup，目的是合并请求、拆包、压缩和兼容目标浏览器。面试时要分开讲开发体验和生产产物，并指出 Webpack 在复杂 loader、Module Federation、存量插件链上仍有优势。
followUps:
  - question: Vite 开发时为什么还要预构建依赖？
    answer: 很多第三方包仍是 CommonJS，浏览器原生 ESM 不能直接跑。依赖内部也可能拆成几十个小文件，不预构建就会打出成百上千次请求。Vite 用 esbuild 把这些依赖收成少量 ESM，并缓存到 node_modules/.vite，冷启动才会真正快。源码改动不会每次都重做预构建，除非依赖或配置变了。
  - question: Vite 生产环境为什么还要打包？
    answer: 上线后如果仍按模块逐个请求，HTTP 往返会把首屏拖慢，即便 HTTP/2 也扛不住深层依赖图。生产构建要合并、拆 vendor、压缩、生成带 hash 的静态资源，并按 browserslist 做必要转换。开发时的按需 ESM 是为了热更新，不是最终交付形态。
  - question: 什么项目还适合继续用 Webpack？
    answer: 已经深度绑定 Webpack 专有 loader、plugin、Module Federation 或自定义打包链路时，迁移成本可能高于热更新收益。需要极细粒度运行时拆包、老旧浏览器兼容策略、或团队还没有 Rollup/Vite 插件替代方案时，继续用 Webpack 更稳。新项目通常优先 Vite，但存量系统应按风险迁移，而不是按口号替换。
---

先把开发阶段和生产阶段拆开讲，不要只说“Vite 全面替代 Webpack”。

Webpack 的核心是：从入口出发解析依赖，经 loader 转换、plugin 介入，最后吐出 bundle。开发时 `webpack-dev-server` 仍然在内存里打包，文件一改就要重新走受影响的模块图。项目一大，冷启动和 HMR 都会变慢。

Vite 开发时把这件事反过来：

1. 源码按原生 ESM 提供给浏览器，改哪个文件就让浏览器重新拉哪个文件
2. `.ts`、`.vue`、`.jsx` 用 esbuild 或对应插件即时转换
3. `node_modules` 里的依赖先预构建，避免 CJS 和海量小文件拖垮开发服务器

所以 Vite 的启动时间更接近“打开页面”，而不是“先编完整个应用”。

生产阶段两者目标一致：产出可缓存、可压缩、请求次数可控的静态资源。Vite 这时不再依赖浏览器逐个拉源码模块，而是走打包。常见对比：

- Webpack：生态最全，loader/plugin 模型成熟，适合复杂定制和存量工程
- Vite：开发体验优先，配置更薄，生产侧依赖 Rollup 插件模型
- 两者都能做代码分割、Tree Shaking、Source Map，只是默认策略和插件接口不同

迁移时要单独核对：路径别名、环境变量前缀、静态资源处理、SSR 入口、测试工具链，以及原来只在 Webpack 里才有的运行时联邦能力。HMR 快不等于所有生产问题都消失。

面试收束：Webpack 胜在生产链路和生态厚度，Vite 胜在开发期按需编译。选型看团队现状、插件依赖和交付节奏，而不是只看冷启动秒数。
