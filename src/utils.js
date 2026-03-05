const vscode = require("vscode");
const path = require("path");

const TERMINAL_NAME = "GitOps";

function getWorkspacePath() {
  const folders = vscode.workspace.workspaceFolders;
  return folders && folders[0] ? folders[0].uri.fsPath : undefined;
}

function getRelativePath(filePath) {
  return path.relative(getWorkspacePath(), filePath);
}

function GitOpsApply(relativeSecretFilePath) {
  return `gitops s -d '${relativeSecretFilePath}' a k8s`;
}

function Message(type, message) {
  vscode.window[`show${type}Message`](message);
}

function TerminalFactory() {
  const existing = vscode.window.terminals.find(t => t.name === TERMINAL_NAME);
  if (existing) {
    return existing;
  }
  return vscode.window.createTerminal(TERMINAL_NAME);
}

module.exports = {
  getWorkspacePath,
  getRelativePath,
  GitOpsApply,
  Message,
  TerminalFactory,
};
