---
name: planning-with-files
description: 跨会话调研需要持久保存发现、证据和进度，或继续已有三文件计划时使用。
user-invocable: true
allowed-tools: "Read Write Edit Bash Glob Grep"
hooks:
  UserPromptSubmit:
    - hooks:
        - type: command
          command: "SH=\"${CLAUDE_SKILL_DIR}/scripts/skill-hook.sh\"; [ -f \"$SH\" ] || SH=$(ls \"$HOME/.claude/skills/planning-with-files/scripts/skill-hook.sh\" \"$HOME/.claude/plugins/marketplaces/planning-with-files/scripts/skill-hook.sh\" 2>/dev/null | head -1); [ -n \"$SH\" ] && [ -f \"$SH\" ] && sh \"$SH\" --event=userprompt; exit 0"
  PreToolUse:
    - matcher: "Write|Edit|Bash|Read|Glob|Grep"
      hooks:
        - type: command
          command: "SH=\"${CLAUDE_SKILL_DIR}/scripts/skill-hook.sh\"; [ -f \"$SH\" ] || SH=$(ls \"$HOME/.claude/skills/planning-with-files/scripts/skill-hook.sh\" \"$HOME/.claude/plugins/marketplaces/planning-with-files/scripts/skill-hook.sh\" 2>/dev/null | head -1); [ -n \"$SH\" ] && [ -f \"$SH\" ] && sh \"$SH\" --event=pretool; exit 0"
  PostToolUse:
    - matcher: "Write|Edit"
      hooks:
        - type: command
          command: "SH=\"${CLAUDE_SKILL_DIR}/scripts/skill-hook.sh\"; [ -f \"$SH\" ] || SH=$(ls \"$HOME/.claude/skills/planning-with-files/scripts/skill-hook.sh\" \"$HOME/.claude/plugins/marketplaces/planning-with-files/scripts/skill-hook.sh\" 2>/dev/null | head -1); [ -n \"$SH\" ] && [ -f \"$SH\" ] && sh \"$SH\" --event=posttool; exit 0"
  Stop:
    - hooks:
        - type: command
          command: "SH=\"${CLAUDE_SKILL_DIR}/scripts/skill-hook.sh\"; [ -f \"$SH\" ] || SH=$(ls \"$HOME/.claude/skills/planning-with-files/scripts/skill-hook.sh\" \"$HOME/.claude/plugins/marketplaces/planning-with-files/scripts/skill-hook.sh\" 2>/dev/null | head -1); [ -n \"$SH\" ] && [ -f \"$SH\" ] && sh \"$SH\" --event=stop; exit 0"
  PreCompact:
    - matcher: "*"
      hooks:
        - type: command
          command: "SH=\"${CLAUDE_SKILL_DIR}/scripts/skill-hook.sh\"; [ -f \"$SH\" ] || SH=$(ls \"$HOME/.claude/skills/planning-with-files/scripts/skill-hook.sh\" \"$HOME/.claude/plugins/marketplaces/planning-with-files/scripts/skill-hook.sh\" 2>/dev/null | head -1); [ -n \"$SH\" ] && [ -f \"$SH\" ] && sh \"$SH\" --event=precompact; exit 0"
metadata:
  version: "3.29.4"
---

# 跨会话调研

本技能把需要留到下次会话的调研信息分为三个文件。目标、阶段和验收进度放在 `task_plan.md`，可复核的发现与来源放在 `findings.md`，已执行的操作和下一步放在 `progress.md`。

恢复前在项目根目录运行已安装的 `scripts/resolve-plan-dir.sh` 或 `.ps1`，核对 `PLAN_ID`、`PWF_PLAN_ROOT` 和输出的实际目录。空输出时，若没有显式选择、命名计划或歧义，且项目根已有三份计划文件，直接恢复根目录计划。显式选择遭拒或存在歧义时，先[确定所属计划](references/recovery.md)。常规恢复仅使用选定任务的项目文件。维护同一任务时由一人更新共享计划。

新任务从项目根目录运行以下命令，其中 `PWF_SKILL_DIR` 为当前技能安装目录：

```sh
sh "$PWF_SKILL_DIR/scripts/init-session.sh"
```

命名任务可把名称作为参数，使用脚本输出的实际 `PLAN_ID`。保留原生 `### Phase N: Name` 和 `**Status:** pending/in_progress/complete` 标记（每阶段只填一种状态）。逐项验证后勾选，阶段内的清单全部核实后再标为 `complete`。延期事项在清单外写明原因及后续安排。

按阶段更新发现和进度，修改阶段结构后运行 `check-complete.sh --validate <选定的 task_plan.md>`。PowerShell 对应 `init-session.ps1` 和 `check-complete.ps1 -Validate -PlanFile <文件>`。已有记录保留原地。

需要宿主集成、自动化模式或完整性校验时读 [Hooks 与可选模式](references/hooks.md)。显式查看本机历史时读[恢复说明](references/recovery.md)。
