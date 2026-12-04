# JavaScript 与 Vue 代码及注释

- 遵循当前包的 ESM 或 CommonJS 约定、缩进与格式化配置。函数和变量用英文 `camelCase`，类用 `PascalCase`。绑定无需重新赋值时用 `const`，重新赋值时用 `let`。
- Promise 的调用方应能观察到操作完成或失败。返回或等待需要上层处理的 Promise；事件回调启动的异步操作应有明确的错误处理方。
- 公共函数需要交代的调用契约用紧邻声明的 JSDoc 写成简体中文，按需使用 `@param`、`@returns`、`@throws`。区分同步抛错与 Promise 拒绝，说明空值、异步完成条件或副作用。实现注释放在相应分支前。
- Vue 单文件组件沿用同模块的 API 风格。子组件通过 props 接收输入，通过事件表达修改意图。组件公开的事件和 payload 有约束时，在声明处说明。
- 使用当前包声明的测试或构建命令；只改独立 Node.js 脚本时也可用 `node --check 文件.mjs` 检查语法，行为变更仍需执行对应入口。

来源：[MDN JavaScript 代码风格](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Code_style_guide/JavaScript) · [JSDoc 返回值](https://jsdoc.app/tags-returns) · [Vue Props](https://vuejs.org/guide/components/props.html)
