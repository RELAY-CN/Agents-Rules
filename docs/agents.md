# Codex 角色配置

规则库的 [agents/](../agents/) 提供六个用户级角色。目标是 `$CODEX_HOME/agents/`，默认是 `~/.codex/agents/`。文件名与 TOML 的 `name` 对应。当前项目的派发策略只选 `default`，其他角色定义可供明确指定它们的工作流使用。[派发规则](../agent-rules/delegation.md)

从干净且已更新的规则库根目录首次接入，在 Bash 中运行：

```bash
(
  set -eu
  target="${CODEX_HOME:-$HOME/.codex}/agents"
  mkdir -p "$target"
  for source in agents/*.toml; do
    dest="$target/${source##*/}"
    if [ -L "$dest" ]; then
      echo "请核对角色链接：$dest" >&2
    elif [ ! -e "$dest" ]; then
      cp -- "$source" "$dest"
    elif ! git diff --no-index --quiet --ignore-cr-at-eol -- "$source" "$dest"; then
      echo "已有不同版本，请核对差异：$dest" >&2
    fi
  done
)
```

更新时比较上次安装与本次规则库提交中的 `agents/`。只同步本库管理的文件。遇到已有不同版本，先核对差异，把原件备份到角色目录之外，再应用已确认版本。记录安装提交号，保留本机其他角色。在新 Codex 会话核对角色名、职责和模型。

角色 TOML 只分发职责、模型和推理强度。Codex CLI 0.172.0 的子代理继承父会话沙箱和审批策略。配置中的“只读”是角色行为约定，强制文件系统隔离需由宿主提供。模型是否实际可调用还取决于目标机器的提供商。[官方文档](https://developers.openai.com/codex/subagents#custom-agents) · [对应版本实现](https://github.com/openai/codex/blob/rust-v0.172.0/codex-rs/core/src/agent/role.rs#L29-L101)
