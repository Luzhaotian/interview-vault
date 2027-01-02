---
id: java-hashcode
title: 为什么重写 equals 必须重写 hashCode？
category: Java
hot: true
difficulty: medium
tags:
  - equals
  - hashCode
  - 集合
question: 请说明 equals 和 hashCode 的约定，HashMap 查找时如何使用它们，以及只重写其中一个、或把可变对象当键会出什么问题。
answerFocus: 约定是：equals 为 true 的两个对象，hashCode 必须相同；hashCode 相同，equals 不一定为 true。HashMap 先用哈希定位桶，再在桶内用 equals 确认 key。只重写 equals 不重写 hashCode 时，相等对象可能进不了同一个桶，表现为 put 进去却 get 不到。对象放进 HashSet 或当作 HashMap 的 key 之后，如果再改参与哈希的字段，哈希值变了，原来的位置就找不到它。
followUps:
  - question: hashCode 相同，equals 一定为 true 吗？
    answer:
      不一定。哈希是 32 位整数，冲突很常见。hashCode 相同只说明可能落在同一位置，最终还要靠 equals 判断是不是同一个 key。
      这也是为什么好的 hashCode 要尽量分散，但正确性仍然靠 equals。
  - question: 对象放进 HashSet 后再改参与哈希的字段，会怎样？
    answer:
      Set 按放入时的哈希找到了桶，改字段后哈希变了，contains 和 remove 都可能失败。对象还在集合里，却像丢了一样。
      用作键或 Set 元素的字段，放入后应保持稳定，最好用不可变对象。
  - question: HashMap 比较 key 时为什么先比 hash 再比 equals？
    answer:
      hash 不同就可以立刻判定不是同一个 key，避免昂贵的 equals。hash 相同还不够，冲突时必须再 equals。
      这也解释了扰动函数和 equals 各自负责什么：一个管分布，一个管相等。
---

约定只有两句，但集合行为全靠它：

1. `equals` 为 true ⇒ `hashCode` 必须相同
2. `hashCode` 相同 ⇏ `equals` 为 true

`HashMap.get` 的路径是：算哈希、定位桶、桶内逐个比较。比较时通常先看 hash 是否相等，再看 `key == k || key.equals(k)`。

```java
class User {
    String id;
    String name;

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof User)) return false;
        User user = (User) o;
        return Objects.equals(id, user.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }
}
```

只重写 `equals` 的后果：两个 `id` 相同的 User，`equals` 为 true，但 `hashCode` 仍可能是 Object 默认的身份哈希。它们进不同桶，`map.get(new User(sameId))` 找不到。

反过来，只重写 `hashCode` 也不行：哈希对上了，equals 仍按引用比，内容相同的对象还是对不上。

作为 Map 键的字段要稳定。常见错误是把实体对象放进 HashSet 后改了 id。正确做法是用不可变键，或只用放入后不会变的字段参与计算。

面试收束：先找桶，再比内容。equals 和 hashCode 必须成对重写，键对象放入后不要再改哈希字段。
