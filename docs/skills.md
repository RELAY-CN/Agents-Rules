# 基准机 Skills 安装清单

新机器接入时核对 6 个系统技能、11 个独立用户技能、1 套含 19 个技能的论文写作套件和 12 个插件技能，共 48 项。插件和系统项以宿主实际提供的能力为准。

各技能的适用场景见[全局技能使用规则](../global/AGENTS.md#技能使用规则)。增减基准技能时，同步核对对应的触发场景和会话中的调用名。

## 系统内置 · 6 项

安装或更新 Codex 后核对 `imagegen`、`openai-docs`、`skill-creator`、`skill-installer`、`create-statusline` 和 `review-agent`。系统目录可包含当前会话未开放的技能，分别记录安装状态和会话可用性。

## 用户安装 · 12 项

| Skill | 来源与安装方式 |
| --- | --- |
| `agents-progressive-disclosure` | 从 [Caph-dev/agents-progressive-disclosure](https://github.com/Caph-dev/agents-progressive-disclosure) 安装根目录的技能，目标目录名保持不变。 |
| `api-design-reviewer` | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills/tree/main/engineering/skills/api-design-reviewer) 的 `engineering/skills/api-design-reviewer`。 |
| `code-review-expert`、`sigma` | [sanyuan0704/sanyuan-skills](https://github.com/sanyuan0704/sanyuan-skills) 的 `skills/<技能名>`。 |
| `skill-forge` | Claude Code 技能制作，取本库 [skills/skill-forge](../skills/skill-forge/SKILL.md)。 |
| `security-audit` | 从 [Cloudflare 官方仓库](https://github.com/cloudflare/security-audit-skill/tree/HEAD/skills/security-audit) 安装 `skills/security-audit` 完整目录。 |
| `planning-with-files` | 由 Magpie Library 管理并安装到 Codex。本库不再复制该技能目录，避免与 `C:\Users\Dr\.codex\skills\planning-with-files` 的 canonical 安装重复。 |
| `shadcn` | [shadcn-ui/ui](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn) 的 `skills/shadcn`。 |
| `taskmaster` | 取本库 [skills/taskmaster](../skills/taskmaster/SKILL.md)。上游基线及差异见[定制记录](../skills/taskmaster/CHANGES.md)。 |
| `todo-list-csv` | 只安装本库的 [skills/todo-list-csv](../skills/todo-list-csv/SKILL.md)。上游基线和精简内容见[定制记录](../skills/todo-list-csv/CHANGES.md)。 |
| `terminal-dialog-style` | 取本库 [skills/terminal-dialog-style](../skills/terminal-dialog-style/SKILL.md)。上游基线及差异见[定制记录](../skills/terminal-dialog-style/CHANGES.md)。 |
| `ui-ux-pro-max` | 在临时目录运行 `npx --yes --package ui-ux-pro-max-cli@2.15.0 -- uipro init --ai codex`。该版生成七个技能目录，复现本清单时取其中完整的 `.agents/skills/ui-ux-pro-max/` 放入用户技能目录，包含 `data/` 和 `scripts/`。[上游安装说明](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |

GitHub 子目录可用内置 `skill-installer` 安装。例如在 Bash 中安装同一仓库里的两个缺失项：

```bash
python "${CODEX_HOME:-$HOME/.codex}/skills/.system/skill-installer/scripts/install-skill-from-github.py" \
  --repo sanyuan0704/sanyuan-skills \
  --path skills/code-review-expert skills/sigma
```

默认目标为 `$CODEX_HOME/skills/`（未设置时为 `~/.codex/skills/`）。如需复现同一版本，安装时用 `--ref` 指定已验证的上游提交。

## 定制技能的安装与维护

本库存在 `skills/<技能名>/SKILL.md` 时，这个目录就是该技能的完整安装来源。使用者只从 Agents-Rules 的已发布版本取该目录，安装和同步都是单向的。例：首次单独安装本库发布的临时清单技能，在 Bash 中运行：

```bash
python "${CODEX_HOME:-$HOME/.codex}/skills/.system/skill-installer/scripts/install-skill-from-github.py" \
  --repo RELAY-CN/Agents-Rules --path skills/todo-list-csv --method git
```

已接入规则库的机器可以直接从已发布提交取同一个目录。保留安装时的规则库提交号，更新时比较两个提交的 `skills/<技能名>/`。目录有变化才同步。目标已存在时，核对本机与上次安装的完整目录；首次迁移或发现本地改动时，先将旧目录完整备份到技能发现路径之外。整目录替换并核对文件清单和内容，确保精简时删掉的脚本不会残留。发现路径内同名技能只保留一份。

只有规则库所有者主动要求时，才修改定制版、引入第三方更新或发布新版本。维护时在单独的上游工作区拉取更新，对照上次记录的提交审阅相关目录，选择需要的改动。在 `skills/<技能名>/CHANGES.md` 写明上游链接、比对提交、保留或裁掉的内容及兼容性变化，保留适用的许可证和署名。消费者的更新目标仅限本机安装目录。日常拉取规则、首次接入和根据使用习惯维护规则均不触发重新打包。

## 论文写作套件 · 19 项

按 [research-writing-skill 的 Codex 安装指南](https://github.com/Norman-bury/research-writing-skill/blob/HEAD/.codex/INSTALL.md) 安装整套技能，由 `using-research-writing` 按任务选择。基准机通过 `~/.agents/skills/research-writing` 引用上游工作区的 `skills/`。

- 规划与撰写：`using-research-writing`、`brainstorming-research`、`paper-orchestration`、`writing-core`、`writing-chapters`。
- 证据与实验：`literature-review`、`evidence-driven-writing`、`experiment-results-planning`、`statistical-analysis`。
- 学科：`writing-humanities`、`writing-law`、`writing-medical`。
- 环境、图表与排版：`environment-setup`、`figures-python`、`figures-diagram`、`latex-output`。
- 润色与核验：`prompts-collection`、`peer-review`、`verification`。

## 宿主插件 · 12 项技能

以下五个插件来自 `openai-primary-runtime`，共提供六个技能。在目标机器的 Codex 插件管理中安装或启用，工具、连接器和技能一起由宿主管理。

| 插件 | 会话中的 Skill |
| --- | --- |
| documents | `documents:documents` |
| pdf | `pdf:pdf` |
| presentations | `presentations:Presentations` |
| spreadsheets | `spreadsheets:Spreadsheets`、`spreadsheets:excel-live-control` |
| template-creator | `template-creator:template-creator` |

### Ponytail

Ponytail 来自作者维护的独立插件市场。按[上游 Codex 安装说明](https://github.com/DietrichGebert/ponytail/blob/main/INSTALL.md#codex)注册市场、安装插件并查看状态：

```bash
codex plugin marketplace add DietrichGebert/ponytail
codex plugin add ponytail@ponytail
codex plugin list --marketplace ponytail --json
```

确认 `ponytail@ponytail` 的 `installed` 和 `enabled` 都为 `true`。在新会话中输入 `$ponytail:ponytail-help` 可查看用法。同一命名空间下还有 `ponytail`、`ponytail-review`、`ponytail-audit`、`ponytail-debt` 和 `ponytail-gain`。

## Magpie MCP 与技能边界

启用 Magpie 后，三个 MCP 的覆盖范围如下。

| MCP | 可覆盖的场景 | 仍需保留的技能能力 |
| --- | --- | --- |
| `magpie-memory` | 跨会话记忆、用户偏好和项目事实的检索与保存 | 需要项目内 `task_plan.md`、`findings.md`、`progress.md` 的文件化计划时使用 `planning-with-files` |
| `magpie-mailbox` | 代理间消息、频道读取和等待 | `taskmaster` 的逐项验收、依赖关系和批次状态 |
| `magpie-sessions` | 搜索和读取本机代理历史会话 | 文件化证据、计划和验收记录仍按任务使用对应技能 |

因此，Magpie MCP 不会替代 `terminal-dialog-style`、`todo-list-csv`、`skill-forge` 或 `agents-progressive-disclosure`。`planning-with-files` 的 canonical 安装由 Magpie 管理，规则库只保留使用边界，不再维护第二份目录。

自动加载和模式跟踪需要 Node.js。在 Codex 的 `/hooks` 中查看插件声明的事件，按需审阅并信任后开启新会话。5.3.3 版声明了 `SessionStart`、`UserPromptSubmit` 和 `SubagentStart`。桌面应用安装插件后需重启。

## 验收

检查每个用户技能目录的 `SKILL.md` 及其引用资源；在新会话核对可用技能列表。插件未开放、账户待授权、技能只在磁盘存在时，分别记录状态。工作流文档中提到的其他技能名不代表基准机已安装。
