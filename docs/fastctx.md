# FastCtx 安装与验收

FastCtx 为 Codex 提供本地文件读取、检索及命令执行工具。新机器先检查现有程序和当前 Codex 配置。以下命令适用于已安装 Node.js 和 npm 的终端。

```sh
fastctx --version
codex mcp get fastctx
```

1. 如果找不到可执行文件，先检查已有 FastCtx 注册中的绝对路径；仍缺失时执行 `npm install --global fastctx`，再核对版本。使用上游 npm 包和本机路径。[官方安装说明](https://github.com/yc-duan/fastctx)
2. 执行 `fastctx status` 检查配置、安装回执、MCP 契约、全局指引和 fastshell。已有安装检查通过时直接做下方的读取验收。
3. 缺少集成时运行 `fastctx apply` 查看变更预览。非交互运行会在预览后退出，确认改动属于本次接入范围后执行 `fastctx apply --yes`。已有配置时先核对预览里的共享输出限制，保留用户已选档位。使用自定义配置目录时，给 `apply` 和 `status` 传入同一个 `--codex-home <目录>`。
4. 使用 `codex mcp get fastctx` 核对条目已启用、传输为 stdio，启动参数为 `serve --enable-shell`。仅需注册 MCP 或当前宿主采用独立管理的输出设置时，AI 可直接运行 `codex mcp add fastctx -- fastctx serve --enable-shell`；如果 GUI 宿主无法继承 PATH，把第二个 `fastctx` 替换为已验证的本机可执行文件绝对路径。直接注册模式下，`status` 可能提示没有 Apply 回执，以实际注册和读取测试核验 MCP。
5. 再运行 `fastctx status`。在已加载该 MCP 的 Codex 会话调用 `inspect_local_file`，以规则库 `README.md` 的绝对路径为参数，确认返回标题 `# Agents-Rules`。新注册的工具尚未出现时，在新会话执行这项验收。

全局规则同步脚本保留 FastCtx 的托管段；后续升级 FastCtx 时仍由其集成命令更新该段。
