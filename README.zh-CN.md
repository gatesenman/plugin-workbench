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
- **检查最新版**：在桌面应用中使用 **设置 → 检查更新**，或从原生菜单选择 **帮助 → 检查更新…**。也可以打开 [GitHub Releases](https://github.com/gatesenman/plugin-workbench/releases/latest)。
- **在线更新**：匹配当前系统和架构的安装包可下载并打开安装。没有匹配的安装包时，可前往 Release 页面查看发布内容。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/plugin-workbench/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```
