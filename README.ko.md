# 플러그인 작업대

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

플러그인 구축과 게시를 위한 에이전트 지원 작업대

**1.3.0** · 플러그인 개발 작업대: 의도와 계획에서 생성된 코드, 게시까지 진행하며, 에이전트가 브라우저, 편집기, 기타 플러그인 구축을 돕습니다.

*홈 / Home*

*의도 카드 / Intent cards*

*코드 편집 / Code editor tab*

*게시 센터 / Publish center*

- 안내 흐름: 프롬프트 → 의도 → 편집 가능한 계획 → 에이전트 실행 → 코드 탭 → 반복 → 출시.
- 대상 예에는 브라우저 확장, VS Code / DingTalk, Excel, 재고 도구, Blender 스크립트가 있습니다.
- 설치 마법사, 환경 감지, 검사점 차이, AI 마법사, 게시 센터.

- JavaScript / Electron(저장소 루트)

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
```

- [docs/product-review.md](docs/product-review.md)

이슈와 풀 요청을 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)를 보세요. 취약점은 [SECURITY.md](SECURITY.md)를 통해 비공개로 보고하세요. 이 프로젝트는 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 따릅니다.

## 스크린샷

![홈](screenshots/v1.2/01-home-demo-banner.png)

*홈*

![의도 카드](screenshots/v1.2/02-intent-cards.png)

*의도 카드*

![코드 편집기 탭](screenshots/v1.2/06-code-tab-editor.png)

*코드 편집기 탭*

![게시 센터](screenshots/biz-e2e/47-99-publish-center.png)

*게시 센터*

## 기능

- 안내 흐름: 프롬프트 → 의도 → 편집 가능한 계획 → 에이전트 실행 → 코드 탭 → 반복 → 출시.
- 대상 예에는 브라우저 확장, VS Code / DingTalk, Excel, 재고 도구, Blender 스크립트가 있습니다.
- 설치 마법사, 환경 감지, 검사점 차이, AI 마법사, 게시 센터.

## 요구 사항

- JavaScript / Electron(저장소 루트)

## 설치

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install

```

## 기술 스택

- JavaScript / Electron（저장소 루트）

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

