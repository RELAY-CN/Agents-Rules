# 共享代理规则

## 检查更新

每次新会话先检查一次远端；长会话距上次检查满 24 小时，在下一个任务阶段再检查。在**规则库根目录**运行以下 Bash 命令。快进后重读本文，再加载相关主题。

```bash
(
  set -eu
  branch=$(git branch --show-current)
  changes=$(git status --porcelain)
  if ! git fetch origin refs/heads/main:refs/remotes/origin/main; then
    echo "远端检查失败，本次使用已有规则" >&2
  elif [ "$branch" != main ] || [ -n "$changes" ]; then
    echo "已检查远端。规则库有本地改动或位于其他分支，保留当前工作区" >&2
  elif git merge-base --is-ancestor HEAD origin/main; then
    git merge --ff-only origin/main
  elif ! git merge-base --is-ancestor origin/main HEAD; then
    echo "本地与远端规则已分叉，保留当前版本并报告差异" >&2
  fi
  if [ "$branch" = main ] && [ -z "$(git status --porcelain -- global/AGENTS.md scripts/sync-global.mjs)" ]; then
    node scripts/sync-global.mjs
  else
    echo "全局基线或同步脚本处于编辑状态，或当前分支不是 main，保留本机全局规则" >&2
  fi
)
```

上述命令将 [全局基线](global/AGENTS.md) 同步到当前 Codex 配置目录，优先采用 `CODEX_HOME`，默认使用 `~/.codex`。首次写入会备份已有文件；个人附加规则和 FastCtx 管理段保留。遇到并发锁时等待当前同步结束再重试。

规则快进后，若已安装的定制技能目录有变化，按 [定制技能的安装与维护](docs/skills.md#定制技能的安装与维护) 将已发布版本同步到本机。第三方更新由规则库所有者主动发起。同次更新若包含 `agents/*.toml`，按[角色配置](docs/agents.md)同步已接入的本机角色。

## 读取顺序

1. 保留发起任务的业务项目根目录。本文中的规则链接以 **Agents-Rules** 为基准；规则正文提到的源码、模块、配置和命令以**业务项目**为基准。
2. 按下表选择共享主题。同时打开匹配的 `<项目名>/agent-rules/README.md`，按其索引加载专属条款。没有专属目录的项目直接使用共享主题。
3. 项目名优先匹配业务仓库 origin 的仓库名（去掉 `.git`），其次匹配业务项目根目录名。历史仓库名 `RW-HPS-Private` 对应 `RustedwarfareServer`。维护规则库自身时使用共享主题。
4. 用户当轮要求优先；业务项目就近的规范和专属条款优先于共享默认值。先检查相关子目录的 `AGENTS.md`、项目规范、README 和设计文档。

已接入项目的索引见 [RustedwarfareServer](RustedwarfareServer/agent-rules/README.md) 和 [IPDataCover](IPDataCover/agent-rules/README.md)。

## 始终遵守

- 全程使用简体中文，代码标识符和技术名词可保留英文。首次回复前加载 `terminal-dialog-style`，按任务选择适用的 Skills 和最短充分流程。
- 可执行的任务直接推进。每个重要阶段确认现有证据能否回答核心请求，达到验收条件就交付。用户要求 `continue nonstop` 时持续推进到验收或真实阻塞。
- 所有接入项目先读[基础约定](agent-rules/basics.md)，其中规定了工具和依赖的查找顺序、项目文档目录以及 README 配图与写作要求。
- 关键结论给出源码、命令或真实输出；声明完成前先验证。有运行态行为或副作用时，调用生产入口并断言可观察结果。
- 保留用户已有改动。高风险操作、跨边界改动、共享契约、根配置、远程写入或历史改写按安全规则确认范围。

## 按任务读取

| 任务 | 共享规则 |
| --- | --- |
| 开始任务、选择 Skills、计划与委派 | [工作流程](agent-rules/workflow.md) |
| 环境初始化、检索和执行命令 | [工具与检索](agent-rules/tooling.md) |
| 编辑、危险操作、并发改动与结构性修复 | [安全与编辑](agent-rules/safety.md) |
| Kotlin 或 Java 源码、命名、资源与并发 | [代码风格](agent-rules/code-style.md) |
| Kotlin 或 Java 的文档注释、行注释与 Deprecated | [KDoc 与 Javadoc](agent-rules/kdoc-deprecated.md) |
| Go（`.go`）及导出 API 的文档注释 | [Go](agent-rules/languages/go.md) |
| Python（`.py`）及 docstring | [Python](agent-rules/languages/python.md) |
| JavaScript（`.js`、`.mjs`、`.cjs`）及 Vue 单文件组件 | [JavaScript 与 Vue](agent-rules/languages/javascript.md) |
| POSIX Shell、Bash（按 shebang 区分） | [Shell](agent-rules/languages/shell.md) |
| PowerShell（`.ps1`、`.psm1`）及命令帮助 | [PowerShell](agent-rules/languages/powershell.md) |
| JVM 性能、结构或文档治理 | [治理规则](agent-rules/governance.md) |
| 判断包装层是否值得保留 | [包装边界](agent-rules/overwrapping.md) |
| 测试、审查、完成前验证 | [质量与测试](agent-rules/quality-testing.md) |
| Git 提交、交付和维护项目经验 | [Git 与交付](agent-rules/git-delivery.md) |

## 接入与维护

将[统一项目入口](templates/AGENTS.md)原样放在业务项目根目录。多个项目通用的条款维护在 `agent-rules/`，仅适用一个项目的条款维护在 `<项目名>/agent-rules/`，并在该目录的 README 中登记读取条件。调整查找流程时，同步模板和已接入项目的入口。

首次使用这台机器，或当前宿主找不到 FastCtx 时，按 [FastCtx 安装与验收](docs/fastctx.md) 检查已有安装、补齐配置并实际读取文件。新机器或新项目按[首次接入提示词](templates/bootstrap.md)和[本机 Skills 清单](docs/skills.md)完成其余接入步骤。用户纠正规则、明确长期偏好，或任务中反复出现可复核的做法时，在本轮收尾执行[规则维护提示词](templates/maintain-rules.md)。
