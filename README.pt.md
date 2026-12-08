# Bancada de plugins

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Bancada assistida por agentes para construir e publicar plugins

**1.3.0** · Uma bancada para o desenvolvimento de extensões: avance da intenção e do plano até ao código gerado e à publicação, com agentes a ajudar a construir extensões de navegador, editor e outras.

*Início / Home*

*Cartões de intenção / Intent cards*

*Edição de código / Code editor tab*

*Centro de publicação / Publish center*

- Fluxo guiado: pedido → intenção → plano editável → execução do agente → separador de código → iterar → entregar.
- Os destinos de exemplo incluem extensões de navegador, VS Code / DingTalk, Excel, ferramentas de inventário e scripts do Blender.
- Assistente de instalação, deteção de ambiente, diferenças de pontos de verificação, um assistente de IA e um centro de publicação.

- JavaScript / Electron (a raiz do repositório)

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
```

- [docs/product-review.md](docs/product-review.md)

Problemas e pedidos de incorporação são bem-vindos. Ver [CONTRIBUTING.md](CONTRIBUTING.md). Reporte vulnerabilidades em privado através de [SECURITY.md](SECURITY.md). Este projeto segue [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Capturas de ecrã

![Início](screenshots/v1.2/01-home-demo-banner.png)

*Início*

![Cartões de intenção](screenshots/v1.2/02-intent-cards.png)

*Cartões de intenção*

![Separador do editor de código](screenshots/v1.2/06-code-tab-editor.png)

*Separador do editor de código*

![Centro de publicação](screenshots/biz-e2e/47-99-publish-center.png)

*Centro de publicação*

## Funcionalidades

- Fluxo guiado: pedido → intenção → plano editável → execução do agente → separador de código → iterar → entregar.
- Os destinos de exemplo incluem extensões de navegador, VS Code / DingTalk, Excel, ferramentas de inventário e scripts do Blender.
- Assistente de instalação, deteção de ambiente, diferenças de pontos de verificação, um assistente de IA e um centro de publicação.

## Requisitos

- JavaScript / Electron (a raiz do repositório)

## Instalação

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install

```

## Stack tecnológica

- JavaScript / Electron (a raiz do repositório)

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

