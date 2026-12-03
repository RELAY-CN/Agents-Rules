# 基准机 Skills 安装清单

基准机盘点于 2026-12-03。磁盘有 24 个 Skill，当前会话公开 22 个。新机器接入时逐项核对。插件和系统项以宿主实际提供的能力为准。

## 系统内置 · 6 项

安装或更新 Codex 后检查系统技能目录。当前会话可用 `imagegen`、`openai-docs`、`skill-creator`、`skill-installer`。另有 `create-statusline`、`review-agent` 安装在基准机的 `.system/`，本次会话未列出。记录各项在目标机器上的实际状态。

## 用户安装 · 12 项

| Skill | 来源与安装方式 |
| --- | --- |
| `agents-progressive-disclosure` | 从 [Caph-dev/agents-progressive-disclosure](https://github.com/Caph-dev/agents-progressive-disclosure) 安装根目录的技能，目标目录名保持不变。 |
| `api-design-reviewer` | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills/tree/main/engineering/skills/api-design-reviewer) 的 `engineering/skills/api-design-reviewer`。 |
| `code-review-expert`、`sigma`、`skill-forge` | [sanyuan0704/sanyuan-skills](https://github.com/sanyuan0704/sanyuan-skills) 的 `skills/<技能名>`。 |
| `security-audit` | 基准机 `~/.codex/skills/security-audit/` 的完整目录。公开上游尚未确认，从基准机取得同一份包后安装，保留配套文档与脚本。 |
| `shadcn` | [shadcn-ui/ui](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn) 的 `skills/shadcn`。 |
| `taskmaster`、`todo-list-csv` | [lili-luo/aicoding-cookbook](https://github.com/lili-luo/aicoding-cookbook) 的 `skills/codex/<技能名>`。 |
| `terminal-dialog-style` | 中文版来自 [atticus98/codex-turbo](https://github.com/atticus98/codex-turbo/tree/main/templates/cn/skills/terminal-dialog-style) 的 `templates/cn/skills/terminal-dialog-style`。 |
| `ui-ux-pro-max` | 按 [UI UX Pro Max 安装说明](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) 安装包含数据和脚本的 Codex 版本，CLI 入口为 `uipro init --ai codex`。需要用户级可用时将完整技能目录放入用户技能目录。 |
| `grok-build` | 从 [grok-bridge-rs Releases](https://github.com/luodaoyi/grok-bridge-rs/releases) 获取发布包，按其说明解压到 `~/.agents/skills/grok-build/`。另需已登录的 Grok CLI；用对应平台的 `grok-bridge doctor` 检查，并执行 `hooks install`。 |

GitHub 子目录可用内置 `skill-installer` 安装。例如在 Bash 中安装同一仓库里的三个缺失项：

```bash
python "${CODEX_HOME:-$HOME/.codex}/skills/.system/skill-installer/scripts/install-skill-from-github.py" \
  --repo sanyuan0704/sanyuan-skills \
  --path skills/code-review-expert skills/sigma skills/skill-forge
```

默认目标为 `$CODEX_HOME/skills/`（未设置时为 `~/.codex/skills/`）。需要与基准机逐文件一致时，用其完整技能目录安装；上游最新版可能已有变化。`security-audit/SKILL.md` 按 UTF-8、LF 计算的基准 SHA-256 为 `928503b4eb74321199fe2f8a8a38ea0f52b7902f49fe6bdfed118fa7a7cada1d`。

## 宿主插件 · 6 项

在目标机器的 Codex 插件管理中安装或启用对应插件。基准机来源为 `openai-primary-runtime`。插件的工具、连接器和技能一起由宿主管理。

| 插件 | 会话中的 Skill |
| --- | --- |
| documents | `documents:documents` |
| pdf | `pdf:pdf` |
| presentations | `presentations:Presentations` |
| spreadsheets | `spreadsheets:Spreadsheets`、`spreadsheets:excel-live-control` |
| template-creator | `template-creator:template-creator` |

## 验收

检查每个用户技能目录的 `SKILL.md` 及其引用资源；在新会话核对可用技能列表。插件未开放、账户待授权、技能只在磁盘存在时，分别记录状态。工作流文档中提到的其他技能名不代表基准机已安装。
