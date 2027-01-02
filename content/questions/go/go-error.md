---
id: go-error
title: Go 里应该怎么处理错误？
category: Go
hot: true
difficulty: medium
tags:
  - error
  - errors.Is
question: 请说明 Go 显式返回 error 的习惯，以及错误包装、errors.Is、errors.As 和 panic 的边界。
answerFocus: Go 把错误当普通返回值处理，调用方必须检查。用 %w 包装错误可以保留原因，上层用 errors.Is 判断错误链上是否有目标错误，用 errors.As 取出特定类型。不要只打印错误却继续往下走，否则调用方会以为操作成功。panic 适合真正不可恢复的程序错误，普通业务失败应返回 error。错误信息要带上下文，但不要泄露密码、token 这类敏感信息。成功时直接返回 nil，不要返回带类型的 nil 错误指针。多个错误可以用 errors.Join 合并。
followUps:
  - question: panic 适合什么场景？
    answer:
      适合真正不可恢复的程序错误，比如初始化失败、明显的不变式被破坏。普通业务失败应返回 error，让调用方决定怎么处理。
      库代码尤其不该轻易 panic，除非遇到不可能的状态。
  - question: 为什么不要只打印错误却继续往下走？
    answer:
      调用方会以为操作成功，后续逻辑基于错误状态继续跑，问题会被放大。错误至少要向上返回，或明确进入降级分支。
      日志不能代替错误处理。
  - question: errors.Is 和 errors.As 有什么区别？
    answer:
      Is 判断错误链上是否存在某个目标错误值，适合哨兵错误。As 把错误链上的某个具体类型取出来，适合带字段的错误。
      比较包装后的错误时，不要只用 ==，否则会漏掉被包过的原因。
---

Go 不靠异常做常规错误处理。函数把 `error` 返回给调用方，调用方决定重试、降级还是继续向上返回。

```go
if err != nil {
    return fmt.Errorf("load question: %w", err)
}
```

`%w` 会把底层错误包进新错误里。

```go
if errors.Is(err, ErrNotFound) {
    // 按不存在处理
}

var pathErr *os.PathError
if errors.As(err, &pathErr) {
    // 取出具体类型
}
```

处理建议：

- 每个错误都要处理或返回
- 包装时带上当前操作上下文
- 用 `Is` / `As` 判断原因，不要靠字符串匹配
- 成功路径 `return nil`
- 不要把内部错误原样暴露给外部用户

`panic` 留给真正不可恢复的情况。业务上的“题目不存在”应该返回 error。

面试收束：显式检查、带上下文包装、Is/As 判断原因。最后把 panic 的边界讲清楚。
