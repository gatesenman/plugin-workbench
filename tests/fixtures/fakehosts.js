const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

module.exports = function makeFakeHosts(root = fs.mkdtempSync(path.join(os.tmpdir(), 'fakehosts-'))) {
  const windows = process.platform === 'win32';
  const bin = path.join(root, 'bin');
  const log = path.join(root, 'calls.log');
  const slowCode = path.join(root, 'code-slow');
  const home = path.join(root, 'home');
  const vault = path.join(root, 'MyVault');
  const config = path.join(home, windows ? 'AppData' : '.config');
  fs.mkdirSync(bin, { recursive: true });
  fs.mkdirSync(path.join(config, 'obsidian'), { recursive: true });
  fs.mkdirSync(path.join(vault, '.obsidian'), { recursive: true });
  fs.writeFileSync(path.join(config, 'obsidian', 'obsidian.json'),
    JSON.stringify({ vaults: { a1: { path: vault, ts: Date.now(), open: true } } }));

  const driver = path.join(root, 'host.cjs');
  fs.writeFileSync(driver, `
    const fs = require('node:fs');
    const [name, version, ...args] = process.argv.slice(2);
    if (args[0] === '--version') {
      console.log(version);
    } else {
      fs.appendFileSync(${JSON.stringify(log)}, name + ' ' + args.join(' ') + '\\n');
      if (name === 'code') {
        if (fs.existsSync(${JSON.stringify(slowCode)})) setTimeout(() => {}, 1500);
        console.log('Extension installed');
      }
    }
  `);

  const hosts = [
    ['code', '1.105.1', 'Microsoft Visual Studio Code'],
    ['blender', '4.5.3', 'Blender'],
    ['obsidian', '1.9.10', 'Obsidian'],
    ['maya', '2026', 'Autodesk Maya 2026'],
  ];
  for (const [name, version] of hosts) {
    const args = `"${process.execPath}" "${driver}" ${name} ${version}`;
    const script = windows ? `@echo off\r\n${args} %*\r\n` : `#!/bin/sh\nexec ${args} "$@"\n`;
    fs.writeFileSync(path.join(bin, name + (windows ? '.cmd' : '')), script, { mode: 0o755 });
  }
  const env = {
    PATH: [bin, process.env.PATH].join(path.delimiter),
    PLUGIN_IDE_FAKE_HOSTS: '1',
    PLUGIN_IDE_HOST_PLATFORM: windows ? 'win32' : 'linux',
    PLUGIN_IDE_HOME: home,
    XDG_CONFIG_HOME: config,
  };
  if (windows) {
    const regDump = path.join(root, 'registry.txt');
    // Maya and Obsidian launch without captured output. Use a harmless executable
    // with no application data instead of invoking the real installed programs.
    fs.writeFileSync(regDump, hosts.map(([cmd, version, name]) =>
      `HKEY_CURRENT_USER\\Software\\MockHosts\\${cmd}\n` +
      `    DisplayName    REG_SZ    ${name}\n    DisplayVersion    REG_SZ    ${version}\n` +
      (cmd === 'maya' || cmd === 'obsidian' ? `    DisplayIcon    REG_SZ    ${process.execPath}\n` : '')
    ).join('\n'));
    Object.assign(env, {
      APPDATA: config,
      LOCALAPPDATA: path.join(home, 'Local'),
      ProgramFiles: path.join(home, 'Programs'),
      'ProgramFiles(x86)': path.join(home, 'Programs-x86'),
      PLUGIN_IDE_REG_DUMP: regDump,
    });
  }
  return {
    root, bin, log, slowCode, vault, env,
    calls: () => fs.existsSync(log) ? fs.readFileSync(log, 'utf8') : '',
  };
};
