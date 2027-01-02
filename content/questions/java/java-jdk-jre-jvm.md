---
id: java-jdk-jre-jvm
title: JDK、JRE、JVM 有什么区别？
category: Java
difficulty: easy
tags:
  - JDK
  - JRE
  - JVM
  - 基础
question: 请说明 JDK、JRE、JVM 各自负责什么，以及字节码、类加载和跨平台分别落在哪一层。
answerFocus: JVM 是运行字节码的虚拟机，负责类加载、执行引擎和运行时数据区。JRE 是运行环境，包含 JVM 和核心类库。JDK 是开发工具包，包含 JRE 以及 javac、jdb、jar 等工具。跨平台靠的是字节码加各平台 JVM，不是源码直接在所有系统上跑。现在很多发行版不再单独提供传统意义上的 JRE，开发一般直接装 JDK。
followUps:
  - question: 只装 JRE 能不能编译 Java 源文件？
    answer: 通常不能。编译要用 JDK 里的 javac。JRE 主要用来运行已经编译好的 .class 或 jar。
      现代 Oracle/OpenJDK 发行里，很多版本已经不再单独拆出传统 JRE 安装包，服务器上更常见的是完整 JDK 或 jlink 裁出来的运行时。
  - question: JVM 和操作系统是什么关系？
    answer:
      Java 源码先由 javac 编译成与平台无关的字节码，再由对应操作系统上的 JVM 解释或 JIT 编译成本地机器码执行。
      所以“一次编写，到处运行”的前提是目标机器有合适的 JVM，并且用到的本地库、路径、字符集也兼容。
  - question: .class 文件和字节码是什么关系？
    answer:
      javac 把 .java 编译成 .class，里面是 JVM 指令、常量池和元数据。JVM 不直接执行 Java 源码。
      运行时可以先解释执行，热点方法再被 JIT 编译成本地代码。这也是为什么启动后性能会逐渐上来。
---

按包含关系记：

- **JVM**：加载并执行字节码，管理内存和 GC
- **JRE**：JVM + 核心类库，例如 `java.lang`、`java.util`
- **JDK**：JRE + 开发工具，例如 `javac`、`jar`、`javap`

```text
.java  --javac-->  .class  --JVM-->  机器码
         JDK 提供编译          JRE/JDK 提供运行
```

开发阶段装 JDK。只运行别人打好的程序时，历史上会强调 JRE；现在很多环境直接给 JDK，或者用 `jlink` 生成精简运行时。

JVM 不只是“执行器”。它还负责：

- 类加载和链接
- 运行时数据区：堆、栈、方法区/元空间
- 垃圾回收
- 解释执行和 JIT

面试时先讲三者包含关系，再补一句：跨平台靠字节码和各平台 JVM。这题是概念题，能讲清分层就够，不必展开 GC 细节。
