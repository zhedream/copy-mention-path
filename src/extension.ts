import * as vscode from 'vscode';
import * as path from 'path';

interface CopyMentionPathConfig {
    pathSeparator: 'backslash' | 'slash' | 'auto';
    prefix: '@' | '#' | 'empty' | 'custom';
    customPrefix: string;
    basePath: 'workspace' | 'absolute';
}

export function activate(context: vscode.ExtensionContext) {
    // 注册主命令，支持单文件和多文件
    const disposable = vscode.commands.registerCommand(
        'copy-mention-path.copyMentionPath',
        async (uri?: vscode.Uri, uris?: vscode.Uri[]) => {
            try {
                let targetUris: vscode.Uri[] = [];

                // 处理多选的情况
                if (uris && uris.length > 0) {
                    // 资源管理器或标签页多选
                    targetUris = uris;
                } else if (uri) {
                    // 单个文件右键
                    targetUris = [uri];
                } else {
                    // 从编辑器或命令面板调用
                    const activeEditor = vscode.window.activeTextEditor;
                    if (!activeEditor) {
                        vscode.window.showInformationMessage('Copy Mention Path: 没有打开的文件');
                        return;
                    }
                    targetUris = [activeEditor.document.uri];
                }

                // 获取配置
                const config = getConfiguration();

                // 格式化所有路径
                const formattedPaths: string[] = [];
                for (const targetUri of targetUris) {
                    const formattedPath = formatPath(targetUri, config);
                    formattedPaths.push(formattedPath);
                }

                // 用换行符连接多个路径
                const result = formattedPaths.join('\n');

                // 复制到剪贴板
                await vscode.env.clipboard.writeText(result);

                // 显示提示
                if (formattedPaths.length === 1) {
                    vscode.window.showInformationMessage(`📋 已复制提及路径: ${result}`);
                } else {
                    vscode.window.showInformationMessage(`📋 已复制 ${formattedPaths.length} 个提及路径`);
                }
            } catch (error) {
                vscode.window.showErrorMessage(`Copy Mention Path: 复制失败 - ${error}`);
            }
        }
    );

    context.subscriptions.push(disposable);
}

function getConfiguration(): CopyMentionPathConfig {
    const config = vscode.workspace.getConfiguration('copyMentionPath');
    return {
        pathSeparator: config.get<'backslash' | 'slash' | 'auto'>('pathSeparator', 'auto'),
        prefix: config.get<'@' | '#' | 'empty' | 'custom'>('prefix', '@'),
        customPrefix: config.get<string>('customPrefix', '[FILE]'),
        basePath: config.get<'workspace' | 'absolute'>('basePath', 'workspace')
    };
}

function formatPath(uri: vscode.Uri, config: CopyMentionPathConfig): string {
    // 获取文件路径
    let filePath = uri.fsPath;

    // 处理基础路径
    if (config.basePath === 'workspace') {
        const workspaceFolder = vscode.workspace.getWorkspaceFolder(uri);
        if (workspaceFolder) {
            filePath = path.relative(workspaceFolder.uri.fsPath, filePath);
        }
    }

    // 处理路径分隔符
    const separator = getSeparator(config.pathSeparator);
    filePath = filePath.split(path.sep).join(separator);

    // 获取行号信息（只在当前活动编辑器中有效）
    const lineInfo = getLineInfo(uri);

    // 构建最终路径
    let formattedPath = filePath;
    if (lineInfo) {
        formattedPath += lineInfo;
    }

    // 添加前缀
    const prefix = getPrefix(config);
    formattedPath = prefix + formattedPath;

    return formattedPath;
}

function getSeparator(separatorConfig: 'backslash' | 'slash' | 'auto'): string {
    switch (separatorConfig) {
        case 'backslash':
            return '\\';
        case 'slash':
            return '/';
        case 'auto':
        default:
            return process.platform === 'win32' ? '\\' : '/';
    }
}

function getPrefix(config: CopyMentionPathConfig): string {
    switch (config.prefix) {
        case '@':
            return '@';
        case '#':
            return '#';
        case 'empty':
            return '';
        case 'custom':
            return config.customPrefix;
        default:
            return '@';
    }
}

function getLineInfo(uri: vscode.Uri): string {
    const activeEditor = vscode.window.activeTextEditor;

    // 确保是同一个文件
    if (!activeEditor || activeEditor.document.uri.toString() !== uri.toString()) {
        return '';
    }

    const selection = activeEditor.selection;

    // 如果没有选中内容，返回空
    if (selection.isEmpty) {
        return '';
    }

    const startLine = selection.start.line + 1; // VSCode 行号从0开始
    const endLine = selection.end.line + 1;

    // 如果只选中一行（但可能不是整行）
    if (startLine === endLine) {
        return `#L${startLine}`;
    }

    // 多行选中
    return `#L${startLine}-${endLine}`;
}

export function deactivate() {}