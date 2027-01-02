---
id: browser-dns
title: DNS 解析过程是怎样的？
category: 浏览器与网络
hot: true
difficulty: medium
tags:
  - DNS
  - 网络
question: 请说明浏览器访问一个域名时，DNS 查询会经过哪些缓存和服务器，递归查询和迭代查询有什么区别。
answerFocus: 浏览器先查自身缓存、系统缓存和 hosts，没有再问本地递归解析器。解析器若也没有缓存，会从根服务器、顶级域服务器问到权威服务器，拿到 IP 后返回给客户端。客户端到递归解析器通常是递归查询，解析器向外查找通常是迭代查询。DNS 结果有 TTL，也会被缓存。
followUps:
  - question: DNS 一定走 UDP 吗？
    answer: 查询通常走 UDP 53，开销小。响应过大或区域传送时会改用 TCP。现在也有 DNS over HTTPS、DNS over TLS，用来保护查询隐私。
  - question: 为什么 DNS 解析慢会影响首屏？
    answer: 没有 IP 就无法建连。首次访问新域名时，DNS 时间会直接加到等待里。dns-prefetch、preconnect 就是为了把这一步提前。
  - question: hosts 和 DNS 谁优先？
    answer: 通常先看本机 hosts，再走 DNS。hosts 适合本地调试，不适合当正式解析方案。
---

一次常见解析路径：

1. 浏览器 DNS 缓存
2. 操作系统缓存
3. hosts 文件
4. 本地递归解析器，比如运营商 DNS 或公共 DNS
5. 根域名服务器
6. 顶级域服务器，比如 `.com`
7. 权威域名服务器，返回最终记录

递归和迭代：

- 递归：客户端把问题交给解析器，等最终答案
- 迭代：解析器自己一层层问，每次只得到下一步线索

常见记录：

- `A`：IPv4
- `AAAA`：IPv6
- `CNAME`：别名
- `MX`：邮件
- `TXT`：文本，常用于校验

TTL 决定缓存多久。TTL 太长，改解析生效慢；太短，查询次数变多。

前端相关优化：

```html
<link rel="dns-prefetch" href="//cdn.example.com" />
<link rel="preconnect" href="https://cdn.example.com" />
```

`dns-prefetch` 只提前解析，`preconnect` 还会提前做 TCP 和 TLS。面试时把缓存层级和“先本机、再递归、再层级查询”讲清即可。
