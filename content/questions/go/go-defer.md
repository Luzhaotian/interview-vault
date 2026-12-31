---
id: go-defer
title: defer 的执行顺序是什么？
category: Go
difficulty: easy
tags:
  - defer
question: 请说明 defer 的执行时机和顺序，以及它和返回值一起出现时要注意什么。
answerFocus: defer 在函数返回前按后进先出执行。它可以用来关文件、解锁、recover。如果修改具名返回值，defer 里的赋值会影响最终返回结果。
followUps:
  - question: defer 里调用的参数什么时候求值？
    answer: defer 注册时就会求值参数，真正执行函数是在外层返回前。所以 defer fmt.Println(i) 打印的是注册那一刻的 i。
  - question: 循环里写 defer 有什么风险？
    answer: defer 要等函数返回才执行，不是每轮循环结束就跑。文件、锁如果堆到函数末尾才释放，可能拖住资源，循环很大时尤其危险。
---

`defer` 会把函数调用推迟到当前函数返回前执行，多个 defer 按栈顺序，后注册的先执行。这让“打开之后立刻登记关闭”写起来很自然。

要注意三点：

- defer 的参数在注册时就求值，不是执行时才求值
- 函数 panic 时，已经注册的 defer 仍会执行，所以适合 recover
- 循环里直接 defer 关闭资源，可能要等到整个函数结束才释放

具名返回值场景里，defer 可以改到返回结果。面试时最好举一个解锁或关闭文件的例子，并说明不要在性能极敏感的热路径上滥用。
