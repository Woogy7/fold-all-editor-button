import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('foldAllButton.run', async () => {
    // Run the built-in Fold All command
    await vscode.commands.executeCommand('editor.foldAll');
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}
