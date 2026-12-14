const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { createUpdateActions } = require('../electron/gatesenmanUpdateBridge.cjs');
const { checkForUpdate, pickAsset } = require('../electron/githubReleaseUpdate');

const repo = 'plugin-workbench';
const owner = 'gatesenman';
const releases = `https://github.com/${owner}/${repo}/releases`;
const makeAsset = (name) => ({ name, browser_download_url: `${releases}/download/v1.4.0/${name}` });
const win = makeAsset('PluginWorkbench-1.4.0-win-x64-setup.exe');
const winArm = makeAsset('PluginWorkbench-1.4.0-win-arm64-setup.exe');
const mac = makeAsset('PluginWorkbench-1.4.0-mac-arm64.dmg');
const linux = makeAsset('PluginWorkbench-1.4.0-linux-x86_64.AppImage');

test('selects platform installers regardless of asset order', () => {
  const assets = [null, winArm, mac, win, makeAsset('PluginWorkbench-1.4.0-linux-amd64.deb'), linux];
  assert.equal(pickAsset(assets, 'win32', 'x64'), win);
  assert.equal(pickAsset(assets, 'win32', 'arm64'), winArm);
  assert.equal(pickAsset(assets, 'darwin', 'arm64'), mac);
  assert.equal(pickAsset(assets, 'linux', 'x64'), linux);
  assert.equal(pickAsset(assets, 'linux', 'arm64'), null);
});

test('offers a universal build when needed and ignores non-installers', () => {
  const universal = makeAsset('PluginWorkbench-1.4.0-mac-universal.dmg');
  assert.equal(pickAsset([universal, mac], 'darwin', 'arm64'), mac);
  assert.equal(pickAsset([mac, universal], 'darwin', 'x64'), universal);
  assert.equal(pickAsset([
    winArm, mac, makeAsset('PluginWorkbench-1.4.0-win-x64.zip'),
    makeAsset('PluginWorkbench-1.4.0-win-setup.exe'),
    makeAsset('PluginWorkbench-1.4.0-win-x64.exe'),
    { name: 'PluginWorkbench-win-x64-setup.exe' },
  ], 'win32', 'x64'), null);
});

const check = (fetchImpl, currentVersion = '1.3.0') =>
  checkForUpdate({ fetchImpl, currentVersion, repo, owner, platform: 'win32', arch: 'x64' });

test('returns the release page when no compatible asset is available', async () => {
  const result = await check(async (url) => {
    assert.equal(url, `https://api.github.com/repos/${owner}/${repo}/releases/latest`);
    return Response.json({
      tag_name: 'v1.4.0',
      assets: [mac, { ...win, browser_download_url: 'https://example.com/installer.exe' }],
    });
  });
  assert.equal(result.ok, true);
  assert.equal(result.available, true);
  assert.equal(result.releaseUrl, `${releases}/tag/v1.4.0`);
  assert.equal(result.downloadUrl, null);
});

test('distinguishes newer releases from an up-to-date installation', async () => {
  const fetchRelease = async () => Response.json({ tag_name: 'v1.10.0', assets: [win] });
  const available = await check(fetchRelease, '1.9.0');
  assert.equal(available.available, true);
  assert.equal(available.downloadUrl, win.browser_download_url);
  assert.equal((await check(fetchRelease, '1.10.0')).available, false);
  assert.equal((await check(fetchRelease, '2.0.0')).available, false);
});

test('reports network failures, missing releases and invalid metadata', async () => {
  const cases = [
    [async () => { throw new TypeError('fetch failed'); }, /无法连接 GitHub/],
    [async () => new Response(null, { status: 404 }), /尚未发布/],
    [async () => new Response(null, { status: 403 }), /HTTP 403/],
    [async () => new Response('not JSON'), /无法读取/],
    [async () => Response.json({ tag_name: 'stable' }), /缺少有效的版本号/],
  ];
  for (const [fetchRelease, message] of cases) {
    const result = await check(fetchRelease);
    assert.equal(result.ok, false);
    assert.equal(result.available, false);
    assert.match(result.message, message);
  }
});

test('downloads the selected installer after confirmation and opens the complete file', async (t) => {
  const names = {
    win32: `PluginWorkbench-win-${process.arch}-setup.exe`,
    darwin: `PluginWorkbench-mac-${process.arch}.dmg`,
    linux: `PluginWorkbench-linux-${process.arch}.AppImage`,
  };
  if (!names[process.platform]) return t.skip('No installer format for this platform');
  const asset = makeAsset(names[process.platform]);
  const installerContent = 'simulated installer download';
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'pide-updater-unit-'));
  t.after(() => fs.rm(tmp, { recursive: true, force: true }));
  t.mock.method(os, 'tmpdir', () => tmp);
  const fetchMock = t.mock.method(globalThis, 'fetch', async (url) => {
    if (url === asset.browser_download_url) return new Response(installerContent);
    return Response.json({ tag_name: 'v1.4.0', assets: [asset] });
  });

  const shell = {
    openPath: t.mock.fn(async (file) => {
      assert.equal(path.basename(file), asset.name);
      assert.equal(await fs.readFile(file, 'utf8'), installerContent);
      return '';
    }),
  };
  const dialog = { showMessageBox: t.mock.fn(async () => ({ response: 0 })) };
  const updater = createUpdateActions({
    app: { getVersion: () => '1.3.0' }, shell, dialog, productName: 'PluginWorkbench', owner, repo,
  });
  const window = { isDestroyed: () => false };
  await Promise.all([updater.check(window), updater.check(window)]);
  assert.equal(dialog.showMessageBox.mock.callCount(), 1);
  assert.equal(dialog.showMessageBox.mock.calls[0].arguments[1].buttons[0], '下载并打开安装包');
  assert.equal(shell.openPath.mock.callCount(), 1);
  assert.equal(fetchMock.mock.callCount(), 2);
});
