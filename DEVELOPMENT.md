# 开发文档

## 环境要求

- **Node.js**: 20.0.0+
- **VSCode**: 最新版
- **Git**: 用于版本控制

## 快速开始

### 1. 搭建项目

使用 Yeoman 脚手架创建 VSCode 扩展项目：

```bash
# 安装脚手架工具
npm install -g yo generator-code

# 创建项目
yo code

# 选择以下选项：
# ? What type of extension do you want to create? New Extension (TypeScript)
# ? What's the name of your extension? Copy Mention Path
# ? What's the identifier of your extension? copy-mention-path
# ? What's the description of your extension? (你的描述)
# ? Initialize a git repository? Yes
# ? Bundle the source code for production? No
# ? Which package manager to use? npm
```

### 2. 安装依赖

```bash
cd copy-mention-path
npm install
```

### 3. 开发调试

```bash
# 编译 TypeScript
npm run compile

# 监听文件变化自动编译
npm run watch
```

**调试扩展**：
1. 在 VSCode 中打开项目
2. 按 `F5` 启动调试
3. 在新窗口中测试扩展功能

## 项目结构

```
copy-mention-path/
├── src/
│   └── extension.ts      # 扩展主逻辑
├── package.json          # 扩展清单文件
├── tsconfig.json         # TypeScript 配置
├── .vscode/
│   ├── launch.json       # 调试配置
│   └── tasks.json        # 构建任务
└── README.md             # 用户文档
```

## 核心依赖

**开发依赖** (自动安装):
- `@types/vscode`: VSCode API 类型定义
- `@types/node`: Node.js 类型定义
- `typescript`: TypeScript 编译器
- `@typescript-eslint/*`: 代码规范检查
- `@vscode/test-*`: 测试框架

## 打包发布

### 1. 安装打包工具

```bash
npm install -g @vscode/vsce
```

### 2. 打包扩展

```bash
# 生成 .vsix 文件
vsce package

# 打包前会自动执行：
# - npm run compile (编译 TypeScript)
# - 检查 package.json 必填字段
# - 验证 LICENSE 文件
```

### 3. 发布到市场

```bash
# 需要先创建发布者账号和获取 token
vsce publish

# 或指定 token
vsce publish -p <your-token>
```

## 常用命令

```bash
npm run compile    # 编译 TypeScript
npm run watch      # 监听模式
npm run lint       # 代码检查
npm run test       # 运行测试
vsce package       # 打包扩展
vsce publish       # 发布扩展
```

## 开发提示

1. **激活事件**: 在 `package.json` 中配置 `activationEvents`
2. **命令注册**: 在 `extension.ts` 中使用 `vscode.commands.registerCommand`
3. **配置项**: 在 `package.json` 的 `contributes.configuration` 中定义
4. **菜单项**: 在 `contributes.menus` 中配置右键菜单

## 发布前检查

- [ ] 更新版本号 (package.json)
- [ ] 完善 README.md
- [ ] 添加 LICENSE 文件
- [ ] 配置 repository 字段
- [ ] 测试所有功能
- [ ] 运行 `npm run lint`