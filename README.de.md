# Plugin-Werkbank

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Agentengestützte Werkbank zum Bauen und Veröffentlichen von Plugins

**1.3.0** · Eine Werkbank für die Entwicklung von Erweiterungen: vom Vorsatz und Plan über erzeugten Code bis zur Veröffentlichung, wobei Agenten beim Bau von Browser-, Editor- und anderen Erweiterungen helfen.

*Startseite / Home*

*Vorsatzkarten / Intent cards*

*Codebearbeitung / Code editor tab*

*Veröffentlichungszentrum / Publish center*

- Geführter Ablauf: Eingabeaufforderung → Absicht → bearbeitbarer Plan → Agentenlauf → Code-Register → iterieren → ausliefern.
- Beispielziele sind Browsererweiterungen, VS Code / DingTalk, Excel, Bestandswerkzeuge und Blender-Skripte.
- Installationsassistent, Umgebungserkennung, Prüfpunktunterschiede, ein KI-Assistent und ein Veröffentlichungszentrum.

- JavaScript / Electron (das Wurzelverzeichnis des Repositories)

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
```

- [docs/product-review.md](docs/product-review.md)

Hinweise und Pull-Anfragen sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Melden Sie Schwachstellen privat über [SECURITY.md](SECURITY.md). Dieses Projekt folgt [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Screenshots

![Start](screenshots/v1.2/01-home-demo-banner.png)

*Start*

![Absichtskarten](screenshots/v1.2/02-intent-cards.png)

*Absichtskarten*

![Code-Editor-Tab](screenshots/v1.2/06-code-tab-editor.png)

*Code-Editor-Tab*

![Veröffentlichungszentrum](screenshots/biz-e2e/47-99-publish-center.png)

*Veröffentlichungszentrum*

## Funktionen

- Geführter Ablauf: Eingabeaufforderung → Absicht → bearbeitbarer Plan → Agentenlauf → Code-Register → iterieren → ausliefern.
- Beispielziele sind Browsererweiterungen, VS Code / DingTalk, Excel, Bestandswerkzeuge und Blender-Skripte.
- Installationsassistent, Umgebungserkennung, Prüfpunktunterschiede, ein KI-Assistent und ein Veröffentlichungszentrum.

## Voraussetzungen

- JavaScript / Electron (das Wurzelverzeichnis des Repositories)

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install

```

## Technik

- JavaScript / Electron (das Wurzelverzeichnis des Repositories)

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：在桌面应用中使用 **设置 → 检查更新**，或从原生菜单选择 **帮助 → 检查更新…**。也可以打开 [GitHub Releases](https://github.com/gatesenman/plugin-workbench/releases/latest)。
- **在线更新**：匹配当前系统和架构的安装包可下载并打开安装。没有匹配的安装包时，可前往 Release 页面查看发布内容。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/plugin-workbench/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```
