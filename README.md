# Copy Mention Path - AI Agent Helper

专为 AI Agent 优化的 VSCode 代码引用扩展，让 AI 助手精准定位你的代码位置。

## 为什么需要这个扩展？

当你与 AI 编程助手（如 Claude Code、GitHub Copilot、Cursor、Windsurf）协作时，经常需要引用特定的代码位置。这个扩展让你能够：

- 🎯 **精准定位**：快速复制文件路径和行号，让 AI 准确理解你在讨论哪段代码
- 🤖 **AI 友好**：采用 `@mention` 格式，被主流 AI 工具广泛支持
- ⚡ **提高效率**：一键复制，减少手动输入路径的时间

## 适用场景

### 与 AI 对话时
```
我: "请帮我优化 @src/utils/api.js#L25-30 这段代码"
AI: "我看到这是一个 API 请求函数，建议..."
```

### Code Review
```
"@components/Button.tsx#L15 这行可能有性能问题"
```

### 文档编写
```
"具体实现请参考 @src/core/engine.js#L100-120"
```

## 核心功能

### 智能格式化输出
- `@readme.md#L3-7` - 选中第 3-7 行
- `@src/index.js#L10` - 定位到第 10 行
- `@src/index.js` - 仅文件路径（未选中文本时）

### 多文件批量复制
支持同时选择多个文件进行批量复制，每个路径占一行：
```
@src/components/Button.tsx
@src/components/Input.tsx
@src/utils/api.js#L25-30
```

### 多种触发方式
- **编辑器右键菜单**：在代码中右键 → "Copy Mention Path"
- **资源管理器右键**：在文件上右键（支持多选） → "Copy Mention Path"
- **标签页右键菜单**：在标签页上右键（支持多选） → "Copy Mention Path"
- **命令面板**：`Ctrl+Shift+P` → 输入 "Copy Mention Path"

## 安装使用

### 安装方法
1. 打开 VSCode
2. 进入扩展市场（`Ctrl+Shift+X`）
3. 搜索 "Copy Mention Path" 或 "AI Agent"
4. 点击安装

### 快速使用
1. 打开代码文件
2. 选中要引用的代码行
3. 右键 → "Copy Mention Path"
4. 粘贴到 AI 对话中

## 配置选项

### 路径分隔符 (`copyMentionPath.pathSeparator`)
- `auto`（默认）：根据操作系统自动选择
- `slash`：使用 `/`（Unix 风格）
- `backslash`：使用 `\`（Windows 风格）

### 前缀字符 (`copyMentionPath.prefix`)
- `@`（默认）：AI Agent 推荐格式
- `#`：Markdown 风格
- `empty`：无前缀
- `custom`：自定义前缀

### 自定义前缀 (`copyMentionPath.customPrefix`)
当选择 `custom` 时的自定义前缀文本，默认 `[FILE]`

### 路径类型 (`copyMentionPath.basePath`)
- `workspace`（默认）：工作区相对路径
- `absolute`：绝对路径

## 设置快捷键

### 通过命令面板设置
1. 打开命令面板：`Ctrl+Shift+P`
2. 搜索："Preferences: Open Keyboard Shortcuts" 或 "键盘快捷方式"
3. 搜索："Copy Mention Path"
4. 点击左侧 `+` 号添加快捷键
5. 推荐快捷键：`Ctrl+Shift+C`

### 通过 keybindings.json 配置
```json
{
  "key": "ctrl+shift+c",
  "command": "copy-mention-path.copyMentionPath",
  "when": "editorTextFocus || explorerViewletFocus || !inputFocus"
}
```

### When 表达式说明
- `editorTextFocus`：编辑器有焦点时
- `explorerViewletFocus`：资源管理器有焦点时
- `!inputFocus`：非输入框焦点时（避免与输入框复制冲突）
- 可组合使用：`editorTextFocus && editorHasSelection`（选中文本时）

## 支持的 AI 工具

- **Claude Code** - Anthropic 的 AI 编程助手
- **GitHub Copilot** - GitHub 的 AI 代码补全
- **Cursor** - AI 优先的代码编辑器
- **Windsurf** - AI 驱动的 IDE
- **ChatGPT** - OpenAI 的对话 AI
- **Codex** - OpenAI 的代码生成模型
- 以及其他支持 @mention 格式的 AI 工具

## 最佳实践

### 1. 与 AI 协作时
- 选中关键代码段，而不是整个文件
- 使用行号范围（如 `#L10-20`）来提供上下文
- 在提问前先复制路径，让 AI 了解讨论范围

### 2. 代码审查
- 复制具体问题行的路径
- 在评论中使用统一的引用格式

### 3. 文档编写
- 引用示例代码位置
- 创建可追踪的代码参考

## 开发者

- **Publisher**: zhedream
- **Repository**: [GitHub](https://github.com/zhedream/copy-mention-path)
- **Issues**: [Report Bug](https://github.com/zhedream/copy-mention-path/issues)

## 更新日志

### 0.0.1 - 初始版本
- ✨ 支持复制文件路径和行号
- ✨ 支持 @mention 格式，专为 AI Agent 优化
- ✨ **多文件批量复制**：支持同时选择多个文件
- ✨ **标签页右键菜单**：可在编辑器标签上快速复制
- ✨ **命令面板搜索优化**：支持 "Copy Mention Path" 关键词搜索
- ✨ 多种配置选项（路径分隔符、前缀、路径类型）
- ✨ 支持工作区相对路径和绝对路径

## 许可证

MIT

---

**提升你的 AI 编程体验，从精准的代码引用开始！**