/**
 * GitHub Releases version check + online update helpers (CommonJS).
 * Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）
 */
'use strict';

function normalizeVersion(v) {
  return String(v || '')
    .trim()
    .replace(/^v/i, '')
    .split(/[+\-]/)[0]
    .trim();
}

function compareVersions(a, b) {
  const pa = normalizeVersion(a)
    .split('.')
    .map((x) => parseInt(x, 10) || 0);
  const pb = normalizeVersion(b)
    .split('.')
    .map((x) => parseInt(x, 10) || 0);
  const n = Math.max(pa.length, pb.length);
  for (let i = 0; i < n; i++) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d > 0 ? 1 : -1;
  }
  return 0;
}

const installerTypes = {
  win32: [/[-_. ](?:setup|installer|nsis)\.exe$/i, /\.msi$/i],
  darwin: [/\.dmg$/i, /\.pkg$/i],
  linux: [/\.appimage$/i, /\.deb$/i, /\.rpm$/i],
};
const architectures = {
  x64: 'x64', amd64: 'x64', x86_64: 'x64',
  arm64: 'arm64', aarch64: 'arm64',
  ia32: 'ia32', x86: 'ia32', i386: 'ia32', i686: 'ia32',
  arm: 'arm', armv7l: 'arm', armv7: 'arm', armhf: 'arm',
};
const archInName = /(?:^|[-_. ])(x86_64|x64|amd64|arm64|aarch64|ia32|x86|i386|i686|armv7l|armv7|armhf|arm|universal)(?=$|[-_. ])/i;

function pickAsset(assets, platform = process.platform, arch = process.arch) {
  const types = installerTypes[platform];
  if (!Array.isArray(assets) || !types) return null;

  let best = null;
  let priority = Infinity;
  for (const asset of assets) {
    const name = asset?.name;
    if (typeof name !== 'string' || !/^[a-z0-9][a-z0-9._+ -]*$/i.test(name) || !asset.browser_download_url) continue;
    const format = types.findIndex((type) => type.test(name));
    if (format === -1) continue;

    const marker = archInName.exec(name)?.[1].toLowerCase();
    if (marker !== 'universal' && architectures[marker] !== arch) continue;
    const score = (marker === 'universal' ? types.length : 0) + format;
    if (score < priority) {
      best = asset;
      priority = score;
    }
  }
  return best;
}

async function fetchLatestRelease(owner, repo, fetchImpl = fetch) {
  const url = `https://api.github.com/repos/${owner}/${repo}/releases/latest`;
  let res;
  try {
    res = await fetchImpl(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': `${repo}-update-check`,
        'X-GitHub-Api-Version': '2022-11-28',
      },
      signal: AbortSignal.timeout(20000),
    });
  } catch {
    return { ok: false, message: '无法连接 GitHub 检查更新，请稍后重试。' };
  }
  if (res.status === 404) {
    return { ok: false, message: '尚未发布 GitHub Release' };
  }
  if (!res.ok) {
    return { ok: false, message: `检查更新失败：HTTP ${res.status}` };
  }
  try {
    return { ok: true, data: await res.json() };
  } catch {
    return { ok: false, message: '无法读取 GitHub 发布信息，请稍后重试。' };
  }
}

/**
 * @param {{ owner: string, repo: string, currentVersion: string, fetchImpl?: typeof fetch, platform?: NodeJS.Platform, arch?: string }} opts
 */
async function checkForUpdate(opts) {
  const current = String(opts.currentVersion || '').replace(/^v/i, '');
  const result = await fetchLatestRelease(opts.owner, opts.repo, opts.fetchImpl);
  if (!result.ok) {
    return { ok: false, current, available: false, message: result.message };
  }
  const data = result.data;
  const tag = data?.tag_name;
  if (typeof tag !== 'string' || !/^v?\d+(?:\.\d+){1,2}(?:[-+][\w.+-]+)?$/i.test(tag)) {
    return { ok: false, current, available: false, message: '最新 Release 缺少有效的版本号' };
  }
  const latest = tag.replace(/^v/i, '');
  const available = compareVersions(latest, current) > 0;
  const releasesUrl = `https://github.com/${opts.owner}/${opts.repo}/releases`;
  const assets = Array.isArray(data.assets) ? data.assets.filter((asset) =>
    typeof asset?.browser_download_url === 'string' &&
    asset.browser_download_url.startsWith(`${releasesUrl}/download/`)
  ) : [];
  const asset = available ? pickAsset(assets, opts.platform, opts.arch) : null;
  return {
    ok: true,
    current,
    latest,
    available,
    notes: data.body || '',
    releaseUrl: `${releasesUrl}/tag/${encodeURIComponent(tag)}`,
    assetName: asset ? asset.name : null,
    downloadUrl: asset ? asset.browser_download_url : null,
    message: available
      ? `发现新版本 ${latest}（当前 ${current}）`
      : `已是最新版本（${current}）`,
  };
}

module.exports = {
  compareVersions,
  normalizeVersion,
  pickAsset,
  fetchLatestRelease,
  checkForUpdate,
  COPYRIGHT: 'Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）',
};
