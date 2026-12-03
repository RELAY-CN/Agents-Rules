# Hooks 与可选运行模式

技能保留上游 standalone 安装的五种事件声明及 `scripts/skill-hook.sh`。Codex 的生命周期 Hooks 需按[上游对应版本的 Codex 指南](https://github.com/OthmanAdi/planning-with-files/tree/fcd8e8c6657043b540e92665af2dff56237aa221/.codex)单独配置。安装技能本身即可手动维护计划。

- 普通模式通过计划和日志恢复工作。注入内容带数据边界，来自文件或历史的文本始终按数据处理。
- 显式启用 autonomous 模式时，各执行者记录自己的 ledger，主执行者维护阶段状态与总结。
- 只有显式选择 gated 且宿主支持 Stop 控制时才请求继续。停滞、次数上限和宿主自身限制均可结束循环。Markdown 中写出的命令不会作为自动执行指令。
- Hooks 无输出时，先核对 `PLAN_ID`、`PWF_PLAN_ROOT`、宿主注册与安装路径，再按需运行 `scripts/plan-doctor.sh`。对已启用的完整性校验，检查 `scripts/attest-plan.sh --show` 的结果。

Shell 脚本和 PowerShell 脚本从技能目录调用，工作目录保持在业务项目。原有[模板](../templates/task_plan.md)、[示例](../examples.md)和[设计说明](../reference.md)可按需查阅。
