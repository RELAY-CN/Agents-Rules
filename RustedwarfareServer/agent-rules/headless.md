# Headless 跨模块修改规则

本文件只维护跨文件约束。字段、算法与状态转移以对应源码 KDoc 为准，不再另写修复流水或验收总结。

## ClassLoader

- 引擎隔离范围由 `HeadlessGameRuntime.isIsolationEntry` 定义；宿主 `GameStartInit.isIsolationEntry`
  增补 `plugin.internal.headless.inject` 与 `dependent.redirections.game.clas`。清单和实际注入使用同一判定。
- `@Overwrite` 复制方法体，留在 `game.impl`；调用型 `@AsmInject`、`@WrapMethod`、`@Redirect`
  若描述符含原生游戏类型，handler 必须与目标一起进入 isolation，或明确内联。
- 宿主 handler 只允许共享类型描述符。宿主单例不能持有 isolation RuntimeLink；同 loader 的字段合法。
- HTTP/线程池操作用显式 module、loadId 或 loader 选房；`moduleForCurrentContext` 只适用于已绑定游戏 loader
  的线程。未注册的新 loader 与已取消 loader 的包过滤语义不同，不能统一回退到宿主 GameEngine。

## 生命周期与终局

- 注册锁序为 bootstrap lifecycleLock → registryLock。关闭先原子认领、取消 loader 并从注册表摘除，
  再在锁外执行 module.close、网络操作和线程等待。重复关闭不能释放他人拥有的模块。
- JLine 补全、模组列表及默认控制台命令沿用默认首房 hps；HTTP 和带 loadId 的命令维持多房语义。
- 生存终局事实链查 `GameMissionRuntimeLink`、`SurvivalDefeatCorrector`、`SurvivalDefeatSnapshotStore`、
  `LinkMissionEngine` 与 `CallManage`。raw defeat 不能替代绑定当前 MissionEngine 的连续可靠 tick 确认。
- 终局读取要求 stable；产生新失败事实要求 reliable。resync 半恢复单位表不得判团灭或覆盖既有确认序列。
- 原生胜利优先于后续清场判负；团队结果与个人失败分开。私有 Rank 消费这些投影，不另扫原生单位表。

## 验证

按改动运行对应 RuntimeLink/生命周期行为测试和 ClassLoader 契约测试。修改协议、波次、resync 时必须补真实
Headless 联机验证，字节码检查只证明结构。编译或旧报告中的测试数字不能替代本轮运行证据。
