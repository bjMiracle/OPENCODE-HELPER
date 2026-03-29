import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {

    const disposable = vscode.commands.registerCommand('opencode.copyContext', async () => {

        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            vscode.window.showErrorMessage('No active editor');
            return;
        }

        const doc = editor.document;
        const selection = editor.selection;

        const workspaceFolder = vscode.workspace.getWorkspaceFolder(doc.uri);
        const rootPath = workspaceFolder?.uri.fsPath || '';
        const relativePath = rootPath ? doc.fileName.replace(rootPath + '/', '') : doc.fileName;
        const selectedText = doc.getText(selection).trim();

        const text = `[FILE]
${relativePath}
${selectedText ? `
[SELECTED CODE]
${selectedText}
` : ''}
`;

        await vscode.env.clipboard.writeText(text);

        vscode.window.showInformationMessage('✅ Context Copied!');
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}