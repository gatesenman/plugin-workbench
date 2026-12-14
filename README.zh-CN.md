# PluginWorkbench

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

PluginWorkbench — 用智能体辅助开发与发布插件

**1.3.0** · 插件研发工作台：从意图、计划、生成代码到发布，用智能体辅助开发浏览器、编辑器和其他平台插件。

*首页 / Home*

*意图卡片 / Intent cards*

*代码编辑 / Code editor tab*

*发布中心 / Publish center*

- 向导式流程：提示词 → 意图 → 计划（可编辑）→ 智能体运行 → 代码页 → 迭代 → 发布。
- 覆盖多种目标形态（例如浏览器翻译扩展、VS Code / 钉钉、Excel、库存、Blender 脚本等示例流程）。
- 安装向导、环境检测、检查点 diff、AI 向导与发布说明。

- JavaScript / Electron（仓库根目录）

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
```
- [docs/product-review.md](docs/product-review.md)

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 界面截图

![首页](screenshots/v1.2/01-home-demo-banner.png)

*首页*

![意图卡片](screenshots/v1.2/02-intent-cards.png)

*意图卡片*

![代码编辑](screenshots/v1.2/06-code-tab-editor.png)

*代码编辑*

![发布中心](screenshots/biz-e2e/47-99-publish-center.png)

*发布中心*

## 功能特性

- 向导式流程：提示词 → 意图 → 计划（可编辑）→ 智能体运行 → 代码页 → 迭代 → 发布。
- 覆盖多种目标形态（例如浏览器翻译扩展、VS Code / 钉钉、Excel、库存、Blender 脚本等示例流程）。
- 安装向导、环境检测、检查点 diff、AI 向导与发布说明。

## 运行环境

- JavaScript / Electron（仓库根目录）

## 安装

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install

```

### Windows x64 发布验证

提交到 `main` 或向它发起 PR 时，GitHub Actions 会运行 Windows 单元测试和源码版 Electron 回归。试用打包后的应用时，可按下文验证安装包和内嵌编辑器。

在安装了 Node.js、Git for Windows 和 Python 3（`python` 可从 PATH 执行）的 Windows x64 环境中运行以下命令。构建和 IDE 下载需要联网。

```powershell
npm ci
npm run setup:win
npm run test:unit
npm run dist:win
npm run test:packaged
```

`dist-app` 中包含 `PluginWorkbench-<版本>-win-x64-setup.exe` 安装包和 `win-unpacked` 目录。打包版测试会启动目录中的应用，验证核心流程和内嵌代码编辑器。也可将 `PLUGIN_IDE_EXE` 设为安装后的 `PluginWorkbench.exe` 路径，再运行同一套测试。

## 技术栈

- JavaScript / Electron（the repository root）

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/plugin-workbench/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/plugin-workbench/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/plugin-workbench/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```
