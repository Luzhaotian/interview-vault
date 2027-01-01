---
id: java-jdk-jre-jvm
title: JDK、JRE、JVM 有什么区别？
category: Java
hot: true
difficulty: easy
tags:
  - JDK
  - JRE
  - JVM
  - 基础
question: 请说明 JDK、JRE、JVM 各自负责什么，以及开发时通常要装哪一个。
answerFocus: JVM 负责运行字节码。JRE 是运行环境，包含 JVM 和核心类库。JDK 是开发工具包，包含 JRE 以及编译器等开发工具。写 Java 程序通常安装 JDK。
followUps:
  - question: 只装 JRE 能不能编译 Java 源文件？
    answer: 通常不能。编译要用 JDK 里的 javac。JRE 主要用来运行已经编译好的程序。
  - question: JVM 和操作系统是什么关系？
    answer: Java 源码先编译成字节码，再由对应平台的 JVM 执行。所以常说一次编写，到处运行，前提是目标机器有合适的 JVM。
---

可以按职责记：

- **JVM**：虚拟机，加载并执行 `.class` 字节码
- **JRE**：运行环境，包含 JVM 和标准类库
- **JDK**：开发工具包，包含 JRE，再加上 `javac` 等开发工具

开发阶段装 JDK。只运行别人已经打好的程序时，历史上会强调 JRE；现在很多发行版直接提供 JDK 或精简运行时。

面试时先讲三者包含关系：JDK 包含 JRE，JRE 包含 JVM。再补一句：跨平台靠的是字节码加各平台 JVM，不是源码直接在所有系统上运行。
