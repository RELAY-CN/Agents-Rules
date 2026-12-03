# Git And Delivery Rules

## 适用场景

准备 stage、commit、push、PR、最终汇报、文档维护或项目经验沉淀时读取本文件。

## Git 边界

- 不要擅自提交、推送、改写历史、rebase、merge 或清理 worktree，除非用户明确要求或当前任务已授权。
- 准备提交前先检查 `git status --short`，确认 dirty worktree 中哪些是本次改动、哪些是用户或其他任务改动。
- 使用明确路径 stage 或 commit，避免 unrelated dirty files 混入。
- 不要提交仅包含格式化、机械清理、无实际价值的改动。

## 提交信息

提交信息格式：

```text
<type>(scope): <summary>
```

要求：

- `scope` 可选。
- `summary` 必须使用中文、以动词开头、长度不超过 50 个字、且不加句号。
- 常用 `type` 包括 `feat`、`fix`、`refactor`、`docs`、`test`、`chore`。

## 提交前检查

准备 commit 前至少确认：

- 与本次改动直接相关的验证已运行，或已说明无法运行原因。
- `git diff --check` 无 whitespace/error 问题。
- `git diff --cached --name-only` 只包含本次目标文件。
- 对于 docs-only/KDoc-only 批次，不需要无意义升级到全仓 Gradle 验证，但必须做适配的低成本检查。

## 文档维护

- 计划、目标、约束、关键决策、经验教训、步骤变化、进度变化发生时，应同步更新相关文档。
- design、spec、plan 默认服务于执行；仅在用户明确要求、项目规范要求或确有长期协作价值时落地为独立文档。
- 轻量任务不强制生成独立 spec 或 plan 文件。
- 可复用的经验写入规则库的 `agent-rules/`，项目经验写入 `<项目名>/agent-rules/`。业务仓库的统一入口保持一致。
- 经验沉淀至少包含标题、触发信号、根因或约束、正确做法、验证方式和适用范围。

## 最终交付

实现类任务最终汇报应说明：

- 改动范围。
- 验证结果。
- 剩余风险。
- 未执行项及原因。

分析类任务最终交付应给出明确结论、关键依据、影响判断、风险与建议。

涉及并行协作时，最终交付必须包含整合状态、验证状态与建议合并顺序。
