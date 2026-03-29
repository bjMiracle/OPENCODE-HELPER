# opencode-helper

[English](#english) | [中文](#中文)

---

## English

A VS Code extension that copies file context (path + selected code) to clipboard in a formatted structure, optimized for sharing with AI coding assistants.

### Features

- **Quick Context Copy**: Copy file path and selected code with a single keystroke
- **AI-Ready Format**: Output is formatted for easy pasting into AI assistants
- **Smart Relative Path**: Automatically shows path relative to workspace root

### Usage

**Keyboard shortcut:**
1. Select code in any file (optional)
2. Press `Cmd+Shift+O` (macOS) / `Ctrl+Shift+O` (Windows/Linux)
3. Context is copied to clipboard in this format:

**Right-click menu:**
1. Right-click in the editor
2. Select "Copy OpenCode Context"
3. Context is copied to clipboard

**Output format:**

```
[FILE]
path/to/file.ts

[SELECTED CODE]
your selected code here
```

### Commands

| Command | Keybinding | Description |
|---------|------------|-------------|
| `opencode.copyContext` | `Cmd+Shift+O` | Copy file context to clipboard |

### Installation

```bash
# Development
npm install
npm run watch

# Production build
vsce package
```

download the `.vsix` file and install directly:

```bash
code --install-extension opencode-helper-0.0.1.vsix
```

### Requirements

- VS Code 1.110.0+

---

## 中文

一个 VS Code 扩展，可以将文件路径和选中的代码以结构化格式复制到剪贴板，专为与 AI 编程助手协作优化。

### 功能特点

- **快速复制上下文**：一键复制文件路径和选中代码
- **AI 友好格式**：输出格式易于粘贴到 AI 助手
- **智能相对路径**：自动显示相对于工作区的路径

### 使用方法

**快捷键：**
1. 在任意文件中选中代码（可选）
2. 按下 `Cmd+Shift+O`（macOS）或 `Ctrl+Shift+O`（Windows/Linux）
3. 上下文会被复制到剪贴板

**右键菜单：**
1. 在编辑器中右键点击
2. 选择 "Copy OpenCode Context"
3. 上下文会被复制到剪贴板

**输出格式：**

```
[FILE]
path/to/file.ts

[SELECTED CODE]
选中的代码内容
```

### 命令

| 命令 | 快捷键 | 说明 |
|------|--------|------|
| `opencode.copyContext` | `Cmd+Shift+O` | 复制文件上下文到剪贴板 |

### 安装

```bash
# 开发模式
npm install
npm run watch

# 生产构建
vsce package
```

下载 `.vsix` 文件直接安装：

```bash
code --install-extension opencode-helper-0.0.1.vsix
```

### 环境要求

- VS Code 1.110.0+

### License

MIT
