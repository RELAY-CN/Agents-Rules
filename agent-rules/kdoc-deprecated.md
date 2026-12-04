# KDoc And Deprecated Rules

## 适用场景

补充或修正 KDoc/Javadoc、关键 `//` 注释、文档治理、`@Deprecated` 迁移或删除时读取本文件。

## 执行模式

KDoc-only 批次：

- 只补 KDoc 和必要 `//` 注释，保持行为、签名、命名、生命周期、异常语义和线程语义不变。
- 若发现结构或行为问题，本轮只修正文档并在最终汇报中说明未处理原因。
- 按“先分析当前文件或模块 -> 先修正文档格式 -> 再补正文档内容 -> 最小验证”推进。
- 必要的执行记录放在项目约定的文档目录；局部契约直接写在所属符号的 KDoc，不另建说明文档。

KDoc + 代码规范 + Deprecated 批次：

- 先分析职责、边界、调用链、已有 KDoc、已有 `@Deprecated` 和测试。
- 先做结构与规范收口，再补 KDoc 与必要注释，最后处理 `@Deprecated` 删除或迁移。
- 若替代实现可能改变异常、返回值、协议、序列化、反射、线程、性能或外部兼容性，标记高风险，不机械迁移。

## KDoc/Javadoc 基本规则

- Java 代码使用标准 Javadoc，Kotlin 代码使用 KDoc。
- KDoc 和代码注释统一使用简体中文。
- 类、接口、对象、枚举、注解、属性、方法的 API 注释必须使用文档注释，不得使用普通块注释或单行注释承载。
- 所有抽象方法必须有 Javadoc/KDoc。
- KDoc 首段必须是摘要；摘要后空一行再写详细说明。
- 文档必须忠实反映当前实现，不写主观上“应该怎样”。
- 若签名或职责明显不稳定，先收口结构，再补 KDoc；不要把文档写在将要删改的错误结构上。

## 正文结构与标签顺序

- 分节标题、列表、补充说明、`## 示例`、Markdown 代码块等正文内容必须位于块标签之前。
- 块标签必须独立起行，并统一放在正文末尾。
- 标签默认顺序：
  `@receiver`、`@property`、`@constructor`、`@param`、`@return`、`@throws`
  -> `@see`、`@sample` -> `@author`、`@date`、`@since`、`@suppress`。
- 只要签名中存在对应语义，就必须补齐 `@param`、`@return`、`@throws`；正文说明不能替代标签。
- `@sample` 后必须引用示例函数的全限定名或可解析符号，不要在 `@sample` 标签下直接内嵌 Markdown 代码块。
- 优先使用 KDoc 内部链接，例如 `[EventChannel.subscribe]`、`[CoroutineContext]`、`[Flow.collect]`。
- Java 用 `{@link Type#method()}`（含重载时列出参数类型）链接成员，用 `{@code ...}` 标记代码。KDoc 的 `@receiver`、`@property` 和 `@sample` 只用于 Kotlin；Java 自定义标签需有项目文档工具支持。 [KDoc 语法](https://kotlinlang.org/docs/kotlin-doc.html) · [Javadoc 规范](https://docs.oracle.com/en/java/javase/21/docs/specs/javadoc/doc-comment-spec.html)

## 作者与日期

- KDoc 默认需要包含并保留真实的 `@author`、`@date`。
- 至少覆盖类、接口、对象、枚举、注解，以及独立承载职责的 `public/protected/internal` 方法。
- 若历史作者或日期是占位、错误或过时内容，应改为真实信息。
- 若无法从当前仓库上下文确认真实作者或日期，不要编造；保留已有真实值，或在最终汇报中说明缺口。

## 内容深度

复杂公共 API 的 KDoc 至少说明：

- 什么时候用。
- 如何使用。
- 边界条件。
- 副作用。
- 异常语义。
- 线程/协程语义。

优先补齐对象：

- 核心公共 API。
- 抽象类、接口、抽象方法。
- 关键 `public/protected/internal` 方法。
- 存在副作用或线程语义的实现。
- 性能敏感或协议敏感的实现。
- 当前 KDoc 明显失真、过时或会误导调用方的对象。

## 关键 `//` 注释

- 只对复杂逻辑、协议偏移、状态流转、性能技巧、异常分支、资源释放、线程切换或同步意图添加注释。
- 注释必须简体中文、简洁、准确、可维护。
- 不要给显而易见的赋值、调用、判空、循环条件补翻译式注释。
- 说明性 `//` 注释必须单独起行，不要紧贴左大括号，也不要与代码写在同一行。

```kotlin
fun publishSnapshot() {
    // 快照发布后仍有读者持有旧列表，因此每次发布都需要复制。
    publishedSnapshot = pendingItems.toList()
}
```

## Deprecated 规则

- 需要标记废弃能力时，使用 `@Deprecated` 注解；不要使用 KDoc 的 `@deprecated` 标签重复表达同一语义。
- Java 废弃 API 同时使用 `@Deprecated` 注解和 Javadoc 的 `@deprecated` 标签。标签用简体中文说明弃用原因和迁移方式，有替代成员时用 `{@link ...}` 指向它。
- 除兼容迁移、外部契约或分阶段淘汰确有必要外，不要轻易把代码标记为 `@Deprecated`。
- 新增代码默认不要继续依赖已 `@Deprecated` 的 API；兼容适配必须说明原因、替代方案与后续迁移计划。
- 处理 `@Deprecated` 时，先迁移仓库内调用点到新实现，再评估是否删除旧入口。
- 旧入口只剩兼容中转、仓库内已无实际调用且没有明确外部兼容证据时，优先删除，而不是长期保留。
- 删除或迁移后，必须同步更新 KDoc、注释、测试与调用示例。
- 治理方案设计类任务若要求“不要新增 `@Deprecated`”，按该任务边界执行；这不否定一般代码规范中对既有废弃能力的迁移/删除规则。

## 示例

```kotlin
/**
 * 根据用户 ID 获取用户信息。
 *
 * 当 [userId] 为空白时抛出 [IllegalArgumentException]。
 * 当用户不存在时返回 `null`。
 *
 * ## 示例
 *
 * ```kotlin
 * val user = userService.getUserById("demo")
 * ```
 *
 * @param userId 用户 ID
 * @return 用户信息；若不存在则返回 `null`
 * @throws IllegalArgumentException 当 `userId` 为空白时抛出
 * @author 作者名
 * @date 2025-12-31
 */
fun getUserById(userId: String): User? {
    // 实现代码
}
```

## 验证与输出

- 至少运行与改动直接相关的最小编译、测试、文档检查或等价低成本验证。
- 若仅修改 KDoc，优先运行受影响模块的最小 compile、文档检查或 `git diff --check`。
- 不要在没有验证证据时声称“已完成”“已通过”。
- 最终汇报至少说明修改文件、KDoc 格式修正、KDoc 内容补齐、关键 `//` 注释位置与意图、暂缓对象及原因、验证命令与结果。
