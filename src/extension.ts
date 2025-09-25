import * as vscode from 'vscode';
import * as path from 'path';

interface CopyMentionPathConfig {
    pathSeparator: 'backslash' | 'slash' | 'auto';
    prefix: '@' | '#' | 'empty' | 'custom';
    customPrefix: string;
    basePath: 'workspace' | 'absolute';
}

export function activate(context: vscode.ExtensionContext) {
    const disposable = vscode.commands.registerCommand('copy-mention-path.copyMentionPath', async (uri?: vscode.Uri) => {

        try {
            let targetUri: vscode.Uri | undefined = uri;

            // 如果没有提供 URI，使用当前活动编辑器的文件
            if (!targetUri) {
                const activeEditor = vscode.window.activeTextEditor;
                if (!activeEditor) {
                    vscode.window.showInformationMessage('Copy Mention Path: 没有打开的文件');
                    return;
                }
                targetUri = activeEditor.document.uri;
            }

            // 获取配置
            const config = getConfiguration();

            // 格式化路径为 mention 格式
            const formattedPath = formatPath(targetUri, config);

            // 复制到剪贴板
            await vscode.env.clipboard.writeText(formattedPath);

            // 显示提示，突出 mention 格式
            vscode.window.showInformationMessage(`📋 已复制提及路径: ${formattedPath}`);
        } catch (error) {
            vscode.window.showErrorMessage(`Copy Mention Path: 复制失败 - ${error}`);
        }
    });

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

    // 获取行号信息（如果在编辑器中有选中）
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

    // 如果只选中一行
    if (startLine === endLine) {
        return `#L${startLine}`;
    }

    // 多行选中
    return `#L${startLine}-${endLine}`;
}

export function deactivate() {}