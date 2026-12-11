#!/usr/bin/env bash
# 下载并品牌化内嵌代码编辑器：
#   Linux/macOS → OpenVSCode Server
#   Windows     → code-server（OpenVSCode Server 无官方 Windows 构建）
# 可传 win|linux|all 或设置 PLUGIN_IDE_SETUP_TARGET（默认按本机平台）。
set -euo pipefail
cd "$(dirname "$0")/.."
OVS_VERSION=${OVS_VERSION:-v1.94.2}
CS_VERSION=${CS_VERSION:-4.141.0}
NODE_BIN=${PLUGIN_IDE_SETUP_NODE:-node}
TARGET=${1:-${PLUGIN_IDE_SETUP_TARGET:-}}
if [ -z "$TARGET" ]; then
  case "$(uname -s)" in
    MINGW*|MSYS*|CYGWIN*|Windows_NT) TARGET=win ;;
    *) TARGET=linux ;;
  esac
fi

brand_ovs() {
  "$NODE_BIN" -e "
    const f='vendor/openvscode-server/product.json', fs=require('fs');
    const j=JSON.parse(fs.readFileSync(f,'utf8'));
    Object.assign(j,{nameShort:'PluginWorkbench',nameLong:'插件工坊 · PluginWorkbench',applicationName:'plugin-workbench'});
    fs.writeFileSync(f, JSON.stringify(j,null,1));
  "
  rm -rf vendor/openvscode-server/extensions/plugin-ide-bridge
  cp -r extensions/plugin-ide-bridge vendor/openvscode-server/extensions/
}

setup_linux() {
  if [ -x vendor/openvscode-server/bin/openvscode-server ] && [ -f vendor/openvscode-server/out/server-main.js ] && [ -x vendor/openvscode-server/node ]; then
    echo "[setup] OpenVSCode Server already present (integrity OK)"; brand_ovs; return
  fi
  if [ -d vendor/openvscode-server ]; then
    echo "[setup] OpenVSCode Server incomplete (missing out/server-main.js or node) → re-downloading"
    rm -rf vendor/openvscode-server
  fi
  mkdir -p vendor
  local arch=${OVS_ARCH:-linux-x64}
  echo "[setup] downloading OpenVSCode Server $OVS_VERSION ($arch)…"
  curl -fsSL "https://github.com/gitpod-io/openvscode-server/releases/download/openvscode-server-$OVS_VERSION/openvscode-server-$OVS_VERSION-$arch.tar.gz" \
    | tar xz -C vendor
  rm -rf vendor/openvscode-server
  mv "vendor/openvscode-server-$OVS_VERSION-$arch" vendor/openvscode-server
  if [ ! -f vendor/openvscode-server/out/server-main.js ]; then echo "[setup] ERROR: integrity check failed (out/server-main.js missing)"; exit 2; fi
  brand_ovs
  echo "[setup] OpenVSCode Server ready (integrity OK)"
}

complete_code_server() {
  [ -f "$1/lib/node.exe" ] && [ -f "$1/out/node/entry.js" ] && [ -f "$1/lib/vscode/product.json" ]
}

setup_win() {
  local dest="vendor/code-server"
  if complete_code_server "$dest"; then
    echo "[setup] code-server (Windows) already present"
  else
    local archive="code-server-$CS_VERSION-windows-amd64"
    local tmp="vendor/.cs-win-tmp"
    rm -rf "$tmp"
    mkdir -p "$tmp"
    echo "[setup] downloading code-server $CS_VERSION (windows-amd64)…"
    curl -fsSL "https://github.com/coder/code-server/releases/download/v$CS_VERSION/$archive.tar.gz" \
      | tar xz -C "$tmp"
    if ! complete_code_server "$tmp/$archive"; then
      echo "[setup] ERROR: code-server integrity check failed" >&2
      exit 2
    fi
    rm -rf "$dest"
    mv "$tmp/$archive" "$dest"
    rm -rf "$tmp"
  fi
  mkdir -p "$dest/extensions"
  rm -rf "$dest/extensions/plugin-ide-bridge"
  cp -r extensions/plugin-ide-bridge "$dest/extensions/"
  "$NODE_BIN" -e "
    const f='vendor/code-server/lib/vscode/product.json', fs=require('fs');
    const j=JSON.parse(fs.readFileSync(f,'utf8'));
    Object.assign(j,{nameShort:'PluginWorkbench',nameLong:'插件工坊 · PluginWorkbench',applicationName:'plugin-workbench'});
    fs.writeFileSync(f, JSON.stringify(j,null,1));
  "
  echo "[setup] code-server (Windows) ready"
}

case "$TARGET" in
  linux) setup_linux ;;
  win|windows) setup_win ;;
  all) setup_linux; setup_win ;;
  *) echo "unknown TARGET=$TARGET"; exit 1 ;;
esac
echo "embedded IDE ready (target=$TARGET)"
