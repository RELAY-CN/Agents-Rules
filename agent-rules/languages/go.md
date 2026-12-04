# Go 代码与注释

- 改动的 Go 文件使用 `gofmt`。按模块惯例用空行划分导入组，交给工具整理组内顺序和制表符缩进。包名小写，标识符用英文，按导出性选择 `MixedCaps` 或 `mixedCaps`，沿用 `ID`、`HTTP` 等惯用缩写。
- 错误在能处理的层级处理；上层需要用 `errors.Is` 或 `errors.As` 判断底层错误时，用 `%w` 补充操作上下文。启动 goroutine 的一方应明确它何时退出、由谁取消或等待。
- 包文档紧邻 `package` 声明，首句以 `Package <包名>` 开头。导出声明的文档注释紧邻声明，以声明名开头，用简体中文写成完整句子。按实际契约说明零值、错误、并发安全或资源所有权。编译指令和构建标签按工具要求保留位置与拼写。
- 从受影响的 Go 模块运行 `gofmt -l <文件>` 和相应的 `go test ./包路径`。修改导出说明时用 `go doc <符号>` 查看调用方能读到的内容。

来源：[Effective Go](https://go.dev/doc/effective_go) · [Go Doc Comments](https://go.dev/doc/comment)
