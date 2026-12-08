# Plugin Workbench

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Agent-assisted workbench for building and publishing plugins

**1.3.0** · A plugin development workbench: go from intent and plan through generated code to publish, with agents helping build browser, editor, and other plugins.

*Home*

*Intent cards*

*Code editor tab*

*Publish center*

- Guided flow: prompt → intent → editable plan → agent run → code tab → iterate → ship.
- Example targets include browser extensions, VS Code / DingTalk, Excel, inventory tools, and Blender scripts.
- Install wizard, environment detection, checkpoint diffs, an AI wizard, and a publish center.

- JavaScript / Electron (the repository root)

Source is at the repository root. This repository does not include installers.

```bash
npm install
```

- [docs/product-review.md](docs/product-review.md)

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report vulnerabilities privately via [SECURITY.md](SECURITY.md). This project follows [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Screenshots

![Home](screenshots/v1.2/01-home-demo-banner.png)

*Home*

![Intent cards](screenshots/v1.2/02-intent-cards.png)

*Intent cards*

![Code editor tab](screenshots/v1.2/06-code-tab-editor.png)

*Code editor tab*

![Publish center](screenshots/biz-e2e/47-99-publish-center.png)

*Publish center*

## Features

- Guided flow: prompt → intent → editable plan → agent run → code tab → iterate → ship.
- Example targets include browser extensions, VS Code / DingTalk, Excel, inventory tools, and Blender scripts.
- Install wizard, environment detection, checkpoint diffs, an AI wizard, and a publish center.

## Requirements

- JavaScript / Electron（the repository root）

## Installation

Source is at the repository root. This repository does not include installers.

```bash
npm install

```

## Tech stack

- JavaScript / Electron（the repository root）

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/plugin-workbench/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

