# 基准机 Skills 安装清单

新机器接入时核对 6 个系统技能、12 个独立用户技能、1 套含 19 个技能的论文写作套件和 6 个插件技能，共 43 项。插件和系统项以宿主实际提供的能力为准。

## 系统内置 · 6 项

安装或更新 Codex 后检查系统技能目录。当前会话可用 `imagegen`、`openai-docs`、`skill-creator`、`skill-installer`。另有 `create-statusline`、`review-agent` 安装在基准机的 `.system/`，本次会话未列出。记录各项在目标机器上的实际状态。

## 用户安装 · 12 项

| Skill | 来源与安装方式 |
| --- | --- |
| `agents-progressive-disclosure` | 从 [Caph-dev/agents-progressive-disclosure](https://github.com/Caph-dev/agents-progressive-disclosure) 安装根目录的技能，目标目录名保持不变。 |
| `api-design-reviewer` | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills/tree/main/engineering/skills/api-design-reviewer) 的 `engineering/skills/api-design-reviewer`。 |
| `code-review-expert`、`sigma`、`skill-forge` | [sanyuan0704/sanyuan-skills](https://github.com/sanyuan0704/sanyuan-skills) 的 `skills/<技能名>`。 |
| `security-audit` | 从 [Cloudflare 官方仓库](https://github.com/cloudflare/security-audit-skill/tree/HEAD/skills/security-audit) 安装 `skills/security-audit` 完整目录。 |
| `planning-with-files` | 从 [OthmanAdi/planning-with-files](https://github.com/OthmanAdi/planning-with-files) 安装 `.agents/skills/planning-with-files` 到 `~/.agents/skills/`。生命周期 Hooks 可按上游 Codex 指南单独配置。 |
| `shadcn` | [shadcn-ui/ui](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn) 的 `skills/shadcn`。 |
| `taskmaster`、`todo-list-csv` | [lili-luo/aicoding-cookbook](https://github.com/lili-luo/aicoding-cookbook) 的 `skills/codex/<技能名>`。 |
| `terminal-dialog-style` | 中文版来自 [atticus98/codex-turbo](https://github.com/atticus98/codex-turbo/tree/main/templates/cn/skills/terminal-dialog-style) 的 `templates/cn/skills/terminal-dialog-style`。 |
| `ui-ux-pro-max` | 按 [UI UX Pro Max 安装说明](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) 安装包含数据和脚本的 Codex 版本，CLI 入口为 `uipro init --ai codex`。需要用户级可用时将完整技能目录放入用户技能目录。 |

GitHub 子目录可用内置 `skill-installer` 安装。例如在 Bash 中安装同一仓库里的三个缺失项：

```bash
python "${CODEX_HOME:-$HOME/.codex}/skills/.system/skill-installer/scripts/install-skill-from-github.py" \
  --repo sanyuan0704/sanyuan-skills \
  --path skills/code-review-expert skills/sigma skills/skill-forge
```

默认目标为 `$CODEX_HOME/skills/`（未设置时为 `~/.codex/skills/`）。如需复现同一版本，安装时用 `--ref` 指定已验证的上游提交。

## 论文写作套件 · 19 项

按 [research-writing-skill 的 Codex 安装指南](https://github.com/Norman-bury/research-writing-skill/blob/HEAD/.codex/INSTALL.md) 安装整套技能，由 `using-research-writing` 按任务选择。基准机通过 `~/.agents/skills/research-writing` 引用上游工作区的 `skills/`。

- 规划与撰写：`using-research-writing`、`brainstorming-research`、`paper-orchestration`、`writing-core`、`writing-chapters`。
- 证据与实验：`literature-review`、`evidence-driven-writing`、`experiment-results-planning`、`statistical-analysis`。
- 学科：`writing-humanities`、`writing-law`、`writing-medical`。
- 环境、图表与排版：`environment-setup`、`figures-python`、`figures-diagram`、`latex-output`。
- 润色与核验：`prompts-collection`、`peer-review`、`verification`。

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
