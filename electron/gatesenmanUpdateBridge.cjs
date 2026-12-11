'use strict';

// Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）
const fs = require('node:fs');
const { mkdtemp, rm } = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { Readable } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const { checkForUpdate, COPYRIGHT } = require('./githubReleaseUpdate.js');

async function downloadToTemp(url, filename) {
  const response = await fetch(url, {
    headers: { Accept: 'application/octet-stream' },
    signal: AbortSignal.timeout(600000),
  });
  if (!response.ok || !response.body) throw new Error(`下载失败（HTTP ${response.status}）`);

  const dir = await mkdtemp(path.join(os.tmpdir(), 'plugin-workbench-update-'));
  const dest = path.join(dir, path.win32.basename(filename));
  try {
    await pipeline(Readable.fromWeb(response.body), fs.createWriteStream(dest, { flags: 'wx' }));
    return dest;
  } catch (error) {
    await rm(dir, { recursive: true, force: true });
    throw error;
  }
}

function createUpdateActions({ app, dialog, shell, owner, repo, productName }) {
  const releasesUrl = `https://github.com/${owner}/${repo}/releases`;
  let activeCheck;

  async function runCheck(window) {
    const title = `${productName} — 检查更新`;
    try {
      const info = await checkForUpdate({ owner, repo, currentVersion: app.getVersion() });
      if (!info.ok || !info.available) {
        await dialog.showMessageBox(window, {
          type: info.ok ? 'info' : 'warning',
          title,
          message: info.message,
        });
        return;
      }

      const releaseUrl = info.releaseUrl || releasesUrl;
      const buttons = ['打开 Release 页面', '取消'];
      if (info.downloadUrl) buttons.unshift('下载并打开安装包');
      const { response } = await dialog.showMessageBox(window, {
        type: 'info',
        title,
        message: info.message,
        detail: info.assetName || '当前系统没有匹配的安装包，可前往发布页查看。',
        buttons,
        cancelId: buttons.length - 1,
      });
      if (response === buttons.length - 2) {
        await shell.openExternal(releaseUrl);
      } else if (info.downloadUrl && response === 0) {
        try {
          const file = await downloadToTemp(info.downloadUrl, info.assetName);
          const error = await shell.openPath(file);
          if (error) throw new Error(error);
        } catch (error) {
          const fallback = await dialog.showMessageBox(window, {
            type: 'error',
            title,
            message: '无法下载或打开安装包。',
            detail: error.message,
            buttons: ['打开 Release 页面', '关闭'],
            cancelId: 1,
          });
          if (fallback.response === 0) await shell.openExternal(releaseUrl);
        }
      }
    } catch {
      if (!window.isDestroyed()) {
        await dialog.showMessageBox(window, {
          type: 'error',
          title,
          message: '更新操作失败，请稍后重试。',
        });
      }
    }
  }

  return {
    check(window) {
      activeCheck ??= runCheck(window).finally(() => { activeCheck = undefined; });
      return activeCheck;
    },
    about(window) {
      return dialog.showMessageBox(window, {
        type: 'info',
        title: `关于 ${productName}`,
        message: `${productName} v${app.getVersion()}`,
        detail: `${COPYRIGHT}\n仓库：https://github.com/${owner}/${repo}\n发布：${releasesUrl}`,
      });
    },
    openReleases() {
      return shell.openExternal(releasesUrl);
    },
  };
}

module.exports = { createUpdateActions };
