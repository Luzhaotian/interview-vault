---
id: browser-cache
title: 强缓存和协商缓存有什么区别？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - HTTP
  - 缓存
question: 请说明强缓存、协商缓存的完整判断流程，常用响应头，以及 HTML 和带 hash 静态资源分别该怎么配。
answerFocus: 强缓存命中时浏览器直接用本地副本，不发请求，常见头是 Cache-Control 的 max-age，Expires 优先级更低。过期后再协商：带 If-None-Match 或 If-Modified-Since，资源没变返回 304，变了返回 200 和新内容。带 hash 的静态资源适合长强缓存，HTML 通常协商缓存或很短缓存，保证发版后能拿到新入口。
followUps:
  - question: Cache-Control 和 Expires 哪个优先级更高？
    answer: 同时存在时 Cache-Control 优先。Expires 是绝对时间，容易受客户端时钟影响，现在更多用 max-age。
  - question: ETag 和 Last-Modified 有什么差别？
    answer: Last-Modified 看修改时间，精度通常到秒，文件改了又改回去也可能误判。ETag 看内容指纹，更准，但生成和比较有成本。两者都在时，通常先看 ETag。
  - question: no-cache 和 no-store 有什么区别？
    answer: no-store 是不存，每次都重新拉。no-cache 是可以存，但每次用之前都要先协商。名字容易反，面试时最好主动解释。
---

判断流程：

1. 看本地有没有副本
2. 看强缓存是否仍新鲜：`Cache-Control: max-age`、`Expires`
3. 新鲜就直接用，状态常表现为 200 from memory/disk cache
4. 不新鲜就带条件头发请求：`If-None-Match` 对应 `ETag`，`If-Modified-Since` 对应 `Last-Modified`
5. 服务器认为没变，返回 304，浏览器继续用本地副本
6. 变了就返回 200 和新内容，并更新缓存

`Cache-Control` 常见指令：

- `max-age=31536000`：一年内新鲜
- `no-cache`：要协商
- `no-store`：不缓存
- `private`：只能浏览器缓存，CDN 等共享缓存不要存
- `public`：允许共享缓存
- `immutable`：新鲜期内内容不会变，刷新也不必再验证
- `s-maxage`：给共享缓存用的新鲜时间

发版策略：

- HTML：`no-cache` 或短 `max-age`，确保用户拿到新入口
- JS/CSS/图片：文件名带 hash，配很长 `max-age` 甚至 `immutable`
- 接口：按业务决定，用户相关数据通常 `no-store` 或很短缓存

用户强制刷新时，浏览器可能带 `Cache-Control: no-cache` 重新验证。面试时把“先强缓存，再协商，再按资源类型配策略”讲清楚，比只背两个名词有用。
