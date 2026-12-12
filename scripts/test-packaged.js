const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const packaged = {
  win32: 'dist-app/win-unpacked/PluginWorkbench.exe',
  linux: 'dist-app/linux-unpacked/plugin-workbench',
  darwin: 'dist-app/mac/PluginWorkbench.app/Contents/MacOS/PluginWorkbench',
};
const executable = process.env.PLUGIN_IDE_EXE || packaged[process.platform];
if (!executable || !fs.existsSync(path.resolve(root, executable))) {
  console.error('找不到打包后的应用。请先打包，或设置 PLUGIN_IDE_EXE 指向应用可执行文件。');
  process.exit(1);
}
const result = spawnSync(process.execPath, [
  require.resolve('@playwright/test/cli'), 'test', ...process.argv.slice(2),
], { cwd: root, env: { ...process.env, PLUGIN_IDE_EXE: path.resolve(root, executable) }, stdio: 'inherit' });
if (result.error) console.error(result.error);
process.exitCode = result.status ?? 1;
