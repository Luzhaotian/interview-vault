---
id: go-error
title: Go 里应该怎么处理错误？
category: Go
difficulty: medium
tags:
  - error
question: 请说明 Go 显式返回 error 的习惯，以及 errors.Is、errors.As 和错误包装的用法。
answerFocus: Go 把错误当普通返回值处理，调用方必须检查。用 %w 包装错误可以保留原因，errors.Is 判断错误链上的目标错误，errors.As 取出特定类型。
followUps:
  - panic 适合什么场景？
  - 为什么不要只打印错误却继续往下走？
---

Go 不靠异常做常规错误处理。函数把 `error` 返回给调用方，调用方决定重试、降级还是继续向上返回。

常见写法：

```go
if err != nil {
    return fmt.Errorf("load question: %w", err)
}
```

`%w` 会把底层错误包进新错误里。上层用 `errors.Is(err, ErrNotFound)` 判断原因，用 `errors.As` 取出带字段的错误类型。

`panic` 留给真正不可恢复的情况，比如程序启动时关键配置缺失。业务上的“题目不存在”应该返回 error，而不是 panic。面试时强调：错误要带上下文，但不要泄露敏感信息。
