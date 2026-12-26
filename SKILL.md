---
name: agents-rules
description: 使用 RELAY-CN Agents-Rules 规则库处理 Codex 代理规则、项目接入、全局同步、子代理配置和规则维护任务。每次使用前检查 GitHub 仓库并在可安全快进时更新。默认只读，只有用户明确要求修改本 skill 时才允许改动，并且修改后必须 commit 和 push。
---

# Agents-Rules

## 核心约束

使用本 skill 前，先把安装目录当作 Git 仓库检查远端状态。远端有可快进提交时执行 `pull --ff-only`，本地有未提交改动或仓库分叉时停止更新并把问题告诉用户。

本 skill 默认只读。不要因为发现问题、提出建议或执行其他项目任务而修改本 skill 的任何文件。只有用户明确要求修改 `agents-rules` skill 或这份规则库时才可以编辑。得到该明确要求后，修改必须在验证后创建符合仓库规范的 commit，并 push 到 `origin/main`，完成 push 前不要声称修改已交付。

本 skill 兼容 Magpie。宿主提供 `magpie-memory` 时，用它保存和检索跨会话记忆；用 `magpie-mailbox` 进行代理间消息和等待；用 `magpie-sessions` 搜索和读取历史会话。它们只替代各自的记忆、协作和会话检索场景，需要项目内可审阅的计划、证据或逐项验收时仍按需使用 `planning-with-files` 或 `taskmaster`。

使用 Goal 时读取[Goal 使用](agent-rules/workflow.md#goal-使用)，核对创建条件、额度参数和状态更新方式。

## 使用流程

1. 确认当前加载的 skill 根目录。Magpie Library 中的安装副本可能不含 `.git`，不要直接对这种副本运行 Git 命令或更新脚本。优先定位其记录的源仓库工作树；没有可用工作树时，在系统临时目录克隆 `https://github.com/RELAY-CN/Agents-Rules.git`，检查 `origin/main` 后再继续。
2. 仅在真实 Git 工作树中运行更新脚本。Windows 使用 PowerShell 7：

   ```powershell
   pwsh -NoLogo -NoProfile -File <skill-root>/scripts/update-skill.ps1
   ```

   脚本在仓库已是最新或成功快进后都会运行 `scripts/sync-global.mjs`，把发布版 `global/AGENTS.md` 同步到当前 Codex 配置目录，并保留 Magpie 的外层标记和标记外个人规则。

   其他环境可先执行等价的 `git fetch origin main`，只有工作树干净且 `HEAD` 落后于 `origin/main` 时才使用 `git pull --ff-only origin main`。

3. 更新成功或确认已是最新后，按任务需要读取 `AGENTS.md`、`agent-rules/`、`global/AGENTS.md`、项目专属规则和相关 `README`。只读取与当前任务相关的文件。
4. 发现规则有问题时，先报告文件、行号、影响和建议。等待用户明确要求修改后再编辑规则库。
5. 用户明确要求修改本 skill 时，先检查调用方和受影响文档，再做最小改动。完成定向验证、扫描 diff、创建中文提交信息的 commit，并执行 `git push origin main`。修改在 Magpie Library 中安装的 skill 时，推送成功后运行 `magpie library skill update agents-rules` 和 `magpie library sync` 发布到本机；push 失败时如实报告失败原因和本地提交状态。

## 更新脚本的停止条件

- 工作树有未提交改动，脚本退出并报告路径，禁止覆盖或清理这些改动。
- 本地提交领先远端，脚本退出并报告需要用户决定如何处理。
- 本地与远端分叉，脚本退出并报告分叉状态，禁止自动合并或重写历史。
- fetch 失败，脚本退出并保留当前版本，同时报告网络或权限错误。

## 交付检查

- 本次任务没有用户明确授权时，确认 `git diff` 中没有本 skill 的修改。
- 用户明确授权修改时，确认定向验证已运行，commit 已创建，`git push origin main` 已成功。
- 任何更新、修改、提交或推送失败都必须报告真实命令和输出，不使用静默回退。
