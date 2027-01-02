---
id: java-spi
title: Java SPI 是什么？
category: Java
hot: true
difficulty: medium
tags:
  - SPI
  - 类加载
  - 扩展
question: 请说明 SPI 的机制、ServiceLoader 如何发现实现，以及它为什么需要打破双亲委派。
answerFocus: SPI 是 Service Provider Interface，用来按接口发现实现，而不是在代码里写死具体类。JDK 通过 ServiceLoader 读取 META-INF/services 下以接口全限定名命名的文件，文件里列出实现类，再反射实例化。JDBC 的 Driver、日志门面、注解处理器都用过这种扩展方式。因为接口往往由启动类加载器加载，而实现类在应用 classpath，父加载器自己找不到实现，所以要用线程上下文类加载器反过来加载，这是打破双亲委派的典型场景。SPI 的问题是会一次性加载全部实现、缺少按需选择，也缺少依赖注入能力，所以框架里还常见更完整的扩展机制。
followUps:
  - question: ServiceLoader 是怎么找到实现类的？
    answer:
      它按接口全限定名查找 META-INF/services/接口名 文件，读取其中的实现类名，再用类加载器加载并实例化。
      实现类需要有无参构造。遍历 ServiceLoader 时才会真正加载，但一旦开始遍历，默认会把配置里的实现都走一遍。
  - question: JDBC 为什么是 SPI 的经典例子？
    answer:
      java.sql.Driver 是 JDK 的接口，具体驱动 jar 在应用侧。DriverManager 初始化时通过 SPI 加载驱动实现。
      这就是父加载器加载接口、子加载器提供实现的典型结构。JDBC 4 之后也可以靠驱动 jar 里的服务文件自动注册。
  - question: SPI 和 API 有什么区别？
    answer:
      API 是调用方向实现方要能力，调用方依赖具体接口使用。SPI 是框架或平台定义扩展点，第三方提供实现，运行时再被发现。
      简单说，API 是“我来调用你”，SPI 是“你来实现，我来发现并调用”。
---

SPI 解决的是“平台只定义接口，实现由外部提供”。

约定：

1. 定义接口，例如 `com.example.Codec`
2. 实现类实现该接口
3. 在 `META-INF/services/com.example.Codec` 里写实现类全限定名
4. 运行时用 `ServiceLoader.load(Codec.class)` 加载

```java
ServiceLoader<Codec> loader = ServiceLoader.load(Codec.class);
for (Codec codec : loader) {
    codec.decode(bytes);
}
```

类加载上的矛盾：

- `Driver`、`ServiceLoader` 相关类可能由启动类加载器加载
- 驱动实现在应用 classpath，启动类加载器看不到
- 于是通过 `Thread.currentThread().getContextClassLoader()` 去加载实现

这就是双亲委派被打破的地方：不是子加载器拒绝委派，而是父加载器反过来请求子加载器。

SPI 的局限：

- 配置文件手写，容易漏
- 缺少条件装配、优先级和依赖注入
- 实现类通常要有无参构造
- 隔离和版本冲突要靠类加载器或模块系统继续处理

面试收束：SPI 是运行时发现实现。讲清 ServiceLoader、META-INF/services，以及 JDBC 为什么要用上下文类加载器。
