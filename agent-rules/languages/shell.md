# Shell 代码与注释

- 以 shebang 和实际调用方式确定方言。`sh script.sh` 会以 `sh` 解释脚本，即使文件头指定 Bash。需由 POSIX sh 调用的入口使用 POSIX 语法；Bash 数组、`[[ ... ]]` 等只用于明确以 Bash 启动的脚本。
- 变量和函数使用有意义的英文名。传递路径或原始参数时使用 `"$path"` 和 `"$@"` 保留参数边界。对失败、空结果和清理动作分别定义退出状态，尤其注意管道默认报告末段状态。
- 可复用函数的简体中文注释放在定义前，交代非显然的输入（参数、环境变量或 stdin）、stdout 的数据格式、退出码及文件副作用。机器读取 stdout 时，诊断信息写到 stderr。解释性注释另起一行，保留 shebang 和工具指令的位置。
- 用匹配的 `sh -n 文件` 或 `bash -n 文件` 检查语法。用实际解释器覆盖关键分支；涉及路径或子进程时验证含空格参数及失败退出码。

来源：[POSIX Shell Command Language](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/V3_chap02.html) · [Google Shell Style Guide](https://google.github.io/styleguide/shellguide.html)
