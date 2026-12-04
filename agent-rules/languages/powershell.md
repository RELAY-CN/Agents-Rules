# PowerShell 代码与注释

- 使用 PowerShell 7（`pwsh`）。对外命令用英文 `Verb-Noun`，动词优先取自 `Get-Verb`；可复用脚本写完整命令和参数名。按字面处理用户路径时使用支持 `-LiteralPath` 的命令。
- 管道输出保留对象。诊断消息使用合适的消息流；调用原生程序且成败影响后续操作时及时检查 `$LASTEXITCODE`。需要捕获非终止性 cmdlet 错误时，在该调用使用 `-ErrorAction Stop`。
- 用户直接调用的脚本或命令使用注释帮助。用 `.SYNOPSIS` 写简体中文摘要，对含义不明显的参数写 `.PARAMETER`，有调用约束时用 `.EXAMPLE` 给出真实用法。实现中的 `#` 注释说明作用域、资源释放或错误处理的原因。
- 用 `pwsh -NoProfile -File 脚本.ps1` 验证支持的实际入口。带副作用的脚本在临时数据上运行；修改帮助时用 `Get-Help <命令或脚本路径> -Full` 核对参数说明和示例。

来源：[PowerShell 批准动词](https://learn.microsoft.com/en-us/powershell/scripting/developer/cmdlet/approved-verbs-for-windows-powershell-commands) · [注释帮助](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_comment_based_help)
