# Banco de trabajo de complementos

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Banco de trabajo asistido por agentes para construir y publicar complementos

**1.3.0** · Un banco de trabajo para el desarrollo de complementos: vaya de la intención y el plan al código generado y a la publicación, con agentes que ayudan a construir complementos de navegador, editor y otros.

*Inicio / Home*

*Tarjetas de intención / Intent cards*

*Edición de código / Code editor tab*

*Centro de publicación / Publish center*

- Flujo guiado: indicación → intención → plan editable → ejecución del agente → pestaña de código → iterar → entregar.
- Los destinos de ejemplo incluyen extensiones de navegador, VS Code / DingTalk, Excel, herramientas de inventario y scripts de Blender.
- Asistente de instalación, detección de entorno, diferencias de puntos de control, un asistente de IA y un centro de publicación.

- JavaScript / Electron (la raíz del repositorio)

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
```

- [docs/product-review.md](docs/product-review.md)

Se agradece informar de incidencias y solicitudes de incorporación. Véase [CONTRIBUTING.md](CONTRIBUTING.md). Informe las vulnerabilidades en privado a través de [SECURITY.md](SECURITY.md). Este proyecto sigue [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Capturas de pantalla

![Inicio](screenshots/v1.2/01-home-demo-banner.png)

*Inicio*

![Tarjetas de intención](screenshots/v1.2/02-intent-cards.png)

*Tarjetas de intención*

![Pestaña del editor de código](screenshots/v1.2/06-code-tab-editor.png)

*Pestaña del editor de código*

![Centro de publicación](screenshots/biz-e2e/47-99-publish-center.png)

*Centro de publicación*

## Funciones

- Flujo guiado: indicación → intención → plan editable → ejecución del agente → pestaña de código → iterar → entregar.
- Los destinos de ejemplo incluyen extensiones de navegador, VS Code / DingTalk, Excel, herramientas de inventario y scripts de Blender.
- Asistente de instalación, detección de entorno, diferencias de puntos de control, un asistente de IA y un centro de publicación.

## Requisitos

- JavaScript / Electron (la raíz del repositorio)

## Instalación

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install

```

## Stack tecnológico

- JavaScript / Electron (la raíz del repositorio)

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

