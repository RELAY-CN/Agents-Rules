# RustedwarfareServer 项目规则

| 场景 | 必读规则 |
| --- | --- |
| 配置读写、协议或玩家统计、集合选择 | [配置、协议与集合](code-style.md) |
| Mixin、RuntimeLink、ClassLoader、混淆字段、快照、resync、GameOver 或 Rank | [高风险运行态 KDoc](kdoc-runtime.md) |
| Headless 隔离、生命周期、多房间或终局消费 | [Headless 跨模块约束](headless.md) |
| 私有模块、API、数据或准备公开发布 | [私有项目与公开发布边界](private-project.md) |

修改高风险运行态代码前先读领域事实文档。验证 KDoc 时从 Mixin 或 RuntimeLink 追到实际消费方，核对线程、ClassLoader、状态所有权、门禁、副作用与 Rank/GameOver 优先级。

内部执行记录与治理文档放在业务项目的 `private/docs/`。包装治理的历史示例是 `GameStartSootOptimizationBridge`，其生产路径固定调用 `loadSootLibraries()` 和 `JarOptimizer.optimizeJarFile(...)`。

沿用旧版固定模型工具时，显式选择 `gpt-5.4`（默认）或 `gpt-5.3-codex`，推理等级为 `high` 或 `xhigh`，复杂度不清楚时用 `xhigh`。实际工具可用性与会话指令优先。
