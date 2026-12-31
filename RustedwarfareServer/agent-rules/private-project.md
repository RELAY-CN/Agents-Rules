# 私有项目与公开发布边界

## 唯一说明入口

本文件集中维护私有项目、API 和数据的事实索引，由[项目规则索引](README.md)引用。
不要在 API 根目录或其他目录另外创建同类说明。内部开发报告放 `private/docs/`，内部工具放 `private/tools/`。
私有启动和更新脚本位于 `private/start.sh`、`private/update.sh`，不纳入公开源码或历史。

## 模块与依赖

- `private/DrXPlugin/`：私有运营定制、节点控制面、第三方服务及凭证接入。目录存在时 Gradle 才纳入构建。
- `private/Rank/`：排位、私有管理 API、排位数据契约与相关测试。目录存在时 Gradle 才纳入构建。
- 两个目录分别是独立私有 Git 仓库：DrXPlugin 使用 `git@github.com:RELAY-CN/IronCore-Plugin_DrXPlugin.git`，
  Rank 使用 `git@github.com:RELAY-CN/IronCore-Plugin_RankPlugin.git`。按需克隆到上述目录；不得将模块源码或 Git 数据加入公开主仓库。
- 公共核心不得直接依赖上述模块的实现类；私有模块依赖公共核心。
- DrXPlugin 和 Rank 独立纳入构建。两者直接调用 Server-Core 的 `Cz88IpLocationQuery` 查询 CZ88 原始地域文本，不经 `OptionalServerModules` 转发，也不建立私有模块间的构建依赖。
  Server-Core 的 `Cz88IpLocationLookup` 继续服务异步 `IPCountry` 查询，语义不同，不替换为同步原文查询。
- `startrelaydiversion` 命令由 DrXPlugin 注册；公开核心仅提供通用网络监听入口。
- 私有模块按当前核心版本一起编译，显式使用 Kotlin friendPaths 访问既有 internal 扩展契约；不承诺跨版本二进制兼容，不为搬模块批量开放宿主内部状态。
- 启动时仅加载实际存在的可选模块。模块缺失属于合法公开部署；存在但损坏、初始化失败必须暴露真实错误。
- 不得通过捕获任意异常、伪造成功响应或复制一份私有实现来实现“可选”。

## 私有 API 与数据

- 私有 PHP API 位于业务项目同级的 `Spring/API/node/`；先读该目录现有 `README.md`，配置模板为
  `libs/DataConfig.example.php`，真实配置为 `libs/DataConfig.php`。本仓库不再保留重复的 `API/` 迁移说明。
- Spring 后端位于同级 `Spring/` 项目；节点配置、遥测和排位数据库契约以对应控制器、DTO 与测试为准。
  不把外部项目的数据库字段说明复制成本仓库的第二份规范。
- 必要的私有部署操作保留在 `private/docs/rank-operations.md`；局部算法、线程和状态约束写在所属代码 KDoc。
- 节点 API 涉及节点配置、控制面分配和遥测；排位 API 涉及玩家、赛季、结算、在线锁和入口限制。
- 私有后端数据库、玩家资料、回放、配置快照、日志、密钥与令牌不得纳入公开 Git 树或历史。
- 凭证使用私有模块的本地配置或环境变量；禁止把真实密钥硬编码到可发布源码。
- DrXPlugin 的配置优先读取 `DRX_<大写键名，点改下划线>` 环境变量，其次读取模块资源 `URL.ini`。
  包含此资源的私有构建产物同样不得公开。Rank 单独安装时仍需在其运行配置中提供实际后端连接设置。
- RELAY 地图采集只在 DrXPlugin 启用：`file.upload.maps.enabled=true`（环境变量
  `DRX_FILE_UPLOAD_MAPS_ENABLED`），上传端点为 `file.upload.maps.upload`。旧 `relayConfig.isToImage`
  不再生效；Pro 节点仍跳过采集。公共协议只发布 `RelayMapReceivedEvent`，不保留上传队列或私有 API。
- 查看配置和扫描结果时只输出字段名、文件位置、类别或不可逆指纹，不输出真实值。
- 节点地域延迟统计整体属于 DrXPlugin：`telemetry.enabled` 默认关闭，连接使用
  `telemetry.base.url`、`telemetry.token`、`telemetry.connect.timeout.millis` 与 `telemetry.read.timeout.millis`。
  旧公共 `enableNodeTelemetry` 不再生效，也不再复用公共 RemoteConfig 凭证。核心只通知连接和心跳观察者。
- 旧 OpenSourceMain / DistributeMain 设备授权已删除，禁止恢复设备验证、联网保活或授权失败退出路径。
- 用户确认保留 Utils 的 DPTS 根证书与当前 TLS 信任配置。证书包只含证书和信任库，不能把公开根证书误当私钥删除；后续替换仍须核对信任边界。

## 公开发布验收

- `/private/` 必须被 Git 忽略。忽略规则不会清除已跟踪文件或旧提交。
- 验证两个模块同时存在、单独存在、同时缺失的构建边界；公共启动不得要求私有服务在线。
- 清理历史须覆盖待发布分支/标签，检查 backup、stash、旧 worktree 和远端引用是否仍指向旧对象。
- 含秘密的功能提交优先过滤秘密或私有路径；仅在过滤后为空或明确重复时丢弃提交，保留有效代码和原作者。
- 改写会使受影响的提交签名失效；新历史需重新签名并验证，不能把签名者冒充为原作者。
- 业务项目可以公开统一入口。内部细则由私有规则库集中维护，公开导出应排除内部规则和它们的历史路径。
- 公开前必须提供真实扫描、构建、签名验证结果以及未验证边界，不得仅凭路径移动声称已脱敏。
