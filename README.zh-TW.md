# PluginWorkbench

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

PluginWorkbench — 用智能體輔助開發與發布插件

**1.3.0** · 插件研發工作檯：從意圖、計劃、生成程式碼到發布，用智能體輔助開發瀏覽器、編輯器和其他平臺插件。

*首頁 / Home*

*意圖卡片 / Intent cards*

*程式碼編輯 / Code editor tab*

*發布中心 / Publish center*

- 嚮導式流程：提示詞 → 意圖 → 計劃（可編輯）→ 智能體運行 → 程式碼頁 → 迭代 → 發布。
- 覆蓋多種目標形態（例如瀏覽器翻譯擴充、VS Code / 釘釘、Excel、庫存、Blender 腳本等示例流程）。
- 安裝嚮導、環境檢測、檢查點 diff、AI 嚮導與發布說明。

- JavaScript / Electron（倉庫根目錄）

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
```
- [docs/product-review.md](docs/product-review.md)

歡迎通過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下報告。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

## 介面截圖

![首頁](screenshots/v1.2/01-home-demo-banner.png)

*首頁*

![意圖卡片](screenshots/v1.2/02-intent-cards.png)

*意圖卡片*

![程式碼編輯](screenshots/v1.2/06-code-tab-editor.png)

*程式碼編輯*

![發布中心](screenshots/biz-e2e/47-99-publish-center.png)

*發布中心*

## 功能特色

- 嚮導式流程：提示詞 → 意圖 → 計劃（可編輯）→ 智能體運行 → 程式碼頁 → 迭代 → 發布。
- 覆蓋多種目標形態（例如瀏覽器翻譯擴充、VS Code / 釘釘、Excel、庫存、Blender 腳本等示例流程）。
- 安裝嚮導、環境檢測、檢查點 diff、AI 嚮導與發布說明。

## 執行環境

- JavaScript / Electron（倉庫根目錄）

## 安裝

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install

```

## 技術棧

- JavaScript / Electron（the repository root）

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/plugin-workbench/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/plugin-workbench/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/plugin-workbench/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

