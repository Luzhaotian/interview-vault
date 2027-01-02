---
id: java-optional
title: Optional 应该怎么用？
category: Java
difficulty: medium
tags:
  - Optional
  - 空指针
question: 请说明 Optional 的设计目的、常见用法和误用，以及它为什么不适合当字段或方法参数。
answerFocus: Optional 用来明确表达“返回值可能没有”，减少调用方忘记判空。它适合作为方法返回值，配合 map、flatMap、orElse、orElseGet、orElseThrow 处理缺失情况。不要用 get 在不确定有值时直接取，这和裸空指针差不多。orElse 的参数会先求值，即使 Optional 有值也会执行；有值才计算默认值时用 orElseGet。Optional 不适合当实体字段、方法参数或集合元素，因为它本身也可能是 null，还会增加序列化和调用成本。它也不能替代所有判空，集合为空应返回空集合，而不是 Optional 包一层 List。
followUps:
  - question: orElse 和 orElseGet 有什么区别？
    answer:
      orElse 不管 Optional 有没有值，都会先计算括号里的参数。如果默认值来自一次查询或创建对象，即使用不上也会执行。
      orElseGet 接收 Supplier，只有 Optional 为空时才计算，适合昂贵的默认逻辑。
  - question: 为什么不建议 Optional.get？
    answer:
      空的 Optional 调用 get 会抛 NoSuchElementException。如果调用前还要 isPresent，写法和判空差不多，Optional 的链式价值就没了。
      更合适的是 orElseThrow、ifPresent 或 map 之后再处理。
  - question: Optional 能解决所有空指针吗？
    answer: 不能。它主要改善返回值契约。字段、局部变量、外部 JSON 反序列化结果仍然可能是 null。
      集合、数组更推荐返回空集合。Optional 是表达缺失，不是新的全局防空方案。
---

典型用法：

```java
Optional<User> user = repo.findById(id);
String name = user.map(User::getName).orElse("anonymous");
User required = user.orElseThrow(() -> new NotFoundException(id));
```

推荐：

- 查询可能没有结果时，返回 `Optional<T>`
- 用 `map` / `flatMap` 转换，用 `filter` 加条件
- 明确选择默认值、抛错或忽略

不推荐：

- `Optional` 作为字段，序列化框架和 ORM 都不友好
- `Optional` 作为参数，调用方还要先包装
- 返回包着 List 的 Optional，空列表已经能表达没有数据
- `if (opt.isPresent()) { opt.get() }` 这种写法

`orElse(createDefault())` 会先执行 `createDefault()`。如果默认对象创建成本高，改成 `orElseGet(this::createDefault)`。

`Optional` 是值对象，不要用 `==` 比较，也不要把它设成 `null`。方法返回 `Optional` 时，永远返回 `Optional.empty()` 或 `Optional.ofNullable(...)`，不要返回 `null`。

面试收束：Optional 是返回值契约。会用链式处理，能讲 orElse 急切求值，并知道哪些地方不该用。
