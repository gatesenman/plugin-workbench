# Рабочая среда плагинов

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Рабочая среда с помощью агентов для создания и публикации плагинов

**1.3.0** · Рабочий стол разработки расширений: от намерения и плана через сгенерированный код к публикации, агенты помогают собирать расширения браузера, редактора и другие.

*Главная / Home*

*Карточки намерения / Intent cards*

*Правка кода / Code editor tab*

*Центр публикации / Publish center*

- Ведомый поток: подсказка → намерение → редактируемый план → запуск агента → вкладка кода → итерация → выпуск.
- Примеры целей включают расширения браузера, VS Code / DingTalk, Excel, инструменты учёта запасов и скрипты Blender.
- Мастер установки, обнаружение среды, различия контрольных точек, мастер ИИ и центр публикации.

- JavaScript / Electron (корень репозитория)

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install
```

- [docs/product-review.md](docs/product-review.md)

Сообщения о проблемах и запросы на включение приветствуются. См. [CONTRIBUTING.md](CONTRIBUTING.md). Сообщайте об уязвимостях конфиденциально через [SECURITY.md](SECURITY.md). Этот проект следует [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Снимки экрана

![Главная](screenshots/v1.2/01-home-demo-banner.png)

*Главная*

![Карточки намерений](screenshots/v1.2/02-intent-cards.png)

*Карточки намерений*

![Вкладка редактора кода](screenshots/v1.2/06-code-tab-editor.png)

*Вкладка редактора кода*

![Центр публикации](screenshots/biz-e2e/47-99-publish-center.png)

*Центр публикации*

## Возможности

- Ведомый поток: подсказка → намерение → редактируемый план → запуск агента → вкладка кода → итерация → выпуск.
- Примеры целей включают расширения браузера, VS Code / DingTalk, Excel, инструменты учёта запасов и скрипты Blender.
- Мастер установки, обнаружение среды, различия контрольных точек, мастер ИИ и центр публикации.

## Требования

- JavaScript / Electron (корень репозитория)

## Установка

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install

```

## Технологии

- JavaScript / Electron (корень репозитория)

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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

