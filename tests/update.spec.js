const { _electron, expect, test } = require('@playwright/test');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');

test('desktop settings and Help menu check for updates', async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'pide-update-test-'));
  let app;
  try {
    const exe = process.env.PLUGIN_IDE_EXE;
    app = await _electron.launch({
      ...(exe ? { executablePath: path.resolve(exe) } : {}),
      args: exe ? ['--no-sandbox'] : ['--no-sandbox', '.'],
      env: {
        ...process.env,
        PLUGIN_IDE_FRAME: '0',
        PLUGIN_IDE_WORKSPACE: path.join(root, 'projects'),
        PLUGIN_IDE_DATA: path.join(root, 'data'),
        PLUGIN_IDE_LLM_PROVIDER: 'mock',
      },
    });
    await app.evaluate(({ dialog, shell }) => {
      globalThis.updateDialogs = [];
      globalThis.openedReleases = [];
      const fetch = globalThis.fetch;
      globalThis.fetch = (url, options) => {
        if (url === 'https://api.github.com/repos/gatesenman/plugin-workbench/releases/latest') {
          if (globalThis.updateDialogs.length === 0) return Promise.reject(new TypeError('offline'));
          return Promise.resolve(Response.json({ tag_name: 'v99.0.0', assets: [] }));
        }
        return fetch(url, options);
      };
      dialog.showMessageBox = async (_window, options) => {
        globalThis.updateDialogs.push(options);
        return { response: 0 };
      };
      shell.openExternal = async (url) => { globalThis.openedReleases.push(url); };
    });
    const page = await app.firstWindow();
    await expect(page.locator('#log')).toContainText('[ready]', { timeout: 60000 });
    await page.locator('#nav [data-view=settings]').click();
    const button = page.getByRole('button', { name: '检查更新' });
    await button.click();
    await expect.poll(() => app.evaluate(() => globalThis.updateDialogs[0]?.message)).toMatch(/无法连接 GitHub/);
    await expect(button).toBeEnabled();
    await button.click();
    await expect.poll(() => app.evaluate(() => globalThis.openedReleases[0]))
      .toBe('https://github.com/gatesenman/plugin-workbench/releases/tag/v99.0.0');
    const choices = await app.evaluate(() => globalThis.updateDialogs[1].buttons);
    expect(choices).toEqual(['打开 Release 页面', '取消']);

    await app.evaluate(({ Menu }) => {
      const help = Menu.getApplicationMenu().items.find((item) => item.label === '帮助');
      help.submenu.items.find((item) => item.label === '检查更新…').click();
    });
    await expect.poll(() => app.evaluate(() => globalThis.openedReleases.length)).toBe(2);
  } finally {
    if (app) await app.close();
    await fs.rm(root, { recursive: true, force: true });
  }
});
