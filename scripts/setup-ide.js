const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

let bash = 'bash';
if (process.platform === 'win32') {
  const git = spawnSync('git', ['--exec-path'], { encoding: 'utf8', windowsHide: true });
  if (git.status === 0) {
    bash = path.resolve(git.stdout.trim(), '../../../bin/bash.exe');
  }
  if (bash === 'bash' || !fs.existsSync(bash)) {
    console.error('请安装 Git for Windows，并将 git 加入 PATH。');
    process.exit(1);
  }
}

const result = spawnSync(bash, ['scripts/setup-ide.sh', ...process.argv.slice(2)], {
  cwd: path.resolve(__dirname, '..'),
  env: { ...process.env, PLUGIN_IDE_SETUP_NODE: process.execPath.replace(/\\/g, '/') },
  stdio: 'inherit',
});
if (result.error) console.error(result.error);
process.exitCode = result.status ?? 1;
