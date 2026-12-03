---
name: todo-list-csv
description: 用户需要具名的临时 CSV 待办清单，或需要继续维护已有的 id,item,status,done_at,notes 格式时使用。
---

# 临时 CSV 待办清单

优先沿用用户给定的文件。新建时，默认在项目根目录使用 `<任务名> TO DO list.csv`。写入前检查同名文件，已有清单先读取再继续。

首行为 `id,item,status,done_at,notes`。用标准 CSV 读写器处理带逗号、引号和换行的字段。保留已有行的编号、顺序和备注，新步骤追加到末尾。

待办项记为 `TODO`，当前项记为 `IN_PROGRESS`，同时最多推进一项。验收后记为 `DONE` 并填入 ISO 8601 完成时间，再开始下一项。以这份 CSV 记录进度即可。

用户要交付的 CSV 和已有清单应保留。仅在所有项完成后清理本次为跟踪进度创建的临时清单；中断时保留以便续做。
