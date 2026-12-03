# 定制记录

参考来源为 [lili-luo/aicoding-cookbook 的 todo-list-csv](https://github.com/lili-luo/aicoding-cookbook/tree/beb82701534bc4043fc0f136a3622cbc24547409/skills/codex/todo-list-csv)。首次比对提交为 `beb82701534bc4043fc0f136a3622cbc24547409`。仓库版独立编写，沿用旧清单的数据格式。

| 项目 | 仓库版约定 |
| --- | --- |
| 触发条件 | 收窄为具名的临时 CSV 或已有兼容清单。普通项目改动由工作流规则选择跟踪方式。 |
| 进度记录 | 保留旧表头、三种状态和完成时间；移除计划工具的双向同步和固定步骤数量。 |
| 分发内容 | 用标准 CSV 读写器即可。上游 Python CLI 未随仓库版分发。 |
| 收尾 | 仅清理本次创建且已全部完成的临时清单，保留用户指定的交付文件和既有清单。 |
