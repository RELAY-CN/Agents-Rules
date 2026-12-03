# Agents-Rules

RELAY-CN 项目的代理规则集中在此审核和维护。业务仓库使用同一份入口，共用条款和项目专属条款分别维护。

![业务项目从同级仓库或临时缓存加载共享规则及项目专属规则](docs/images/rule-discovery.svg)

| 使用场景 | 入口 |
| --- | --- |
| 新机器或项目首次接入 | [首次接入](templates/bootstrap.md) · [Skills 安装清单](docs/skills.md) |
| 在业务仓库定位并加载规则 | [业务项目入口模板](templates/AGENTS.md) · [规则总索引](AGENTS.md) |
| 根据长期偏好修订规则 | [规则维护](templates/maintain-rules.md) |
| 同步 Codex 全局基线、配置本机工具 | [全局规则](global/AGENTS.md) · [FastCtx 安装与验收](docs/fastctx.md) |
| 安装、更新 Codex 子代理 | [角色配置](docs/agents.md) · [派发规则](agent-rules/delegation.md) |
