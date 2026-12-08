# Banc de travail des plugins

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Banc de travail assisté par des agents pour construire et publier des plugins

**1.3.0** · Un plan de travail pour le développement de greffons : partez de l'intention et du plan jusqu'au code généré et à la publication, des agents aidant à construire des greffons de navigateur, d'éditeur et d'autres.

*Accueil / Home*

*Cartes d'intention / Intent cards*

*Édition de code / Code editor tab*

*Centre de publication / Publish center*

- Flux guidé : invite → intention → plan éditable → exécution de l'agent → onglet code → itérer → livrer.
- Les cibles d'exemple comprennent les extensions de navigateur, VS Code / DingTalk, Excel, les outils d'inventaire et les scripts Blender.
- Assistant d'installation, détection d'environnement, différences de points de contrôle, un assistant IA et un centre de publication.

- JavaScript / Electron (la racine du dépôt)

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
```

- [docs/product-review.md](docs/product-review.md)

Les signalements et les demandes d'intégration sont les bienvenus. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Signalez les vulnérabilités en privé via [SECURITY.md](SECURITY.md). Ce projet suit [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Captures d'écran

![Accueil](screenshots/v1.2/01-home-demo-banner.png)

*Accueil*

![Cartes d'intention](screenshots/v1.2/02-intent-cards.png)

*Cartes d'intention*

![Onglet de l'éditeur de code](screenshots/v1.2/06-code-tab-editor.png)

*Onglet de l'éditeur de code*

![Centre de publication](screenshots/biz-e2e/47-99-publish-center.png)

*Centre de publication*

## Fonctionnalités

- Flux guidé : invite → intention → plan éditable → exécution de l'agent → onglet code → itérer → livrer.
- Les cibles d'exemple comprennent les extensions de navigateur, VS Code / DingTalk, Excel, les outils d'inventaire et les scripts Blender.
- Assistant d'installation, détection d'environnement, différences de points de contrôle, un assistant IA et un centre de publication.

## Prérequis

- JavaScript / Electron (la racine du dépôt)

## Installation

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install

```

## Pile technique

- JavaScript / Electron (la racine du dépôt)

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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

