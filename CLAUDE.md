# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

VS Code extension (`gitops-vs-toolpack`) that provides UI integration for the [GitOps CLI](https://github.com/mxcd/gitops-cli). It adds:
- A right-click context menu command on `*.gitops.secret.enc.yml` files to apply secrets via `gitops s -d <path> a k8s`
- A sidebar tree view ("GitOps Editor") showing uncommitted secret files from git diff
- A status bar refresh button for the tree view

## Commands

```bash
pnpm install          # Install dependencies
pnpm run lint         # ESLint
pnpm run test         # Run tests (uses @vscode/test-cli)
```

**Debug:** Press F5 in VS Code to launch the Extension Development Host (configured in `.vscode/launch.json`).

## Architecture

Plain JavaScript (CommonJS), no TypeScript compilation step. Entry point is `src/extension.js`.

| File | Purpose |
|------|---------|
| `src/extension.js` | Extension entry point; registers tree view and apply-secrets command |
| `src/applySecretsFileExplorer.js` | Registers `applySecrets` command; runs `gitops` CLI in a terminal |
| `src/treeDataProvider.js` | Sidebar tree view showing modified files via VS Code's built-in git extension API |
| `src/utils.js` | Helpers: workspace paths, terminal factory, gitops/git command builders, message display |

All commands use the `gitops-vs-toolpack.` prefix. The extension activates automatically (empty `activationEvents`). The `applySecrets` context menu only appears on files matching `*.gitops.secret.enc.yml` (excluding `values.gitops.secret.enc.yml`).

## Key Dependencies

- Requires the built-in `vscode.git` extension for repository diff data
- Requires `gitops` CLI to be installed on the user's system
- VS Code engine `^1.85.0`
