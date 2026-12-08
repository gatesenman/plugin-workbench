# プラグイン作業台

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

プラグインの構築と公開向けのエージェント支援作業台

**1.3.0** · プラグイン開発の作業台：意図と計画から生成コード、公開まで進めます。エージェントがブラウザ、編集器、その他のプラグインの構築を助けます。

*ホーム / Home*

*意図カード / Intent cards*

*コード編集 / Code editor tab*

*公開センター / Publish center*

- 案内付きの流れ：プロンプト → 意図 → 編集可能な計画 → エージェント実行 → コードタブ → 反復 → 出荷。
- 対象の例には、ブラウザ拡張、VS Code / DingTalk、Excel、在庫ツール、Blender スクリプトがあります。
- インストールウィザード、環境検出、チェックポイント差分、AI ウィザード、公開センター。

- JavaScript / Electron（リポジトリのルート）

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
```

- [docs/product-review.md](docs/product-review.md)

Issue とプルリクエストを歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。脆弱性は [SECURITY.md](SECURITY.md) 経由で非公開に報告してください。本プロジェクトは [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) に従います。

## スクリーンショット

![ホーム](screenshots/v1.2/01-home-demo-banner.png)

*ホーム*

![意図カード](screenshots/v1.2/02-intent-cards.png)

*意図カード*

![コード編集タブ](screenshots/v1.2/06-code-tab-editor.png)

*コード編集タブ*

![公開センター](screenshots/biz-e2e/47-99-publish-center.png)

*公開センター*

## 機能

- 案内付きの流れ：プロンプト → 意図 → 編集可能な計画 → エージェント実行 → コードタブ → 反復 → 出荷。
- 対象の例には、ブラウザ拡張、VS Code / DingTalk、Excel、在庫ツール、Blender スクリプトがあります。
- インストールウィザード、環境検出、チェックポイント差分、AI ウィザード、公開センター。

## 動作環境

- JavaScript / Electron（リポジトリのルート）

## インストール

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install

```

## 技術スタック

- JavaScript / Electron（リポジトリのルート）

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

