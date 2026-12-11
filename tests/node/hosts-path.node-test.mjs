import test from 'node:test';
import assert from 'node:assert/strict';
import { require_ } from './helpers.mjs';
const H = require_('../../src/core/hosts.js');

const ioWith = (files) => ({ exists: (p) => files.includes(p) });

test('Windows PATH 中带引号的目录可以命中', () => {
  const io = ioWith(['C:\\Program Files\\Microsoft VS Code\\bin\\code.cmd']);
  const env = { PATH: 'C:\\Windows;"C:\\Program Files\\Microsoft VS Code\\bin";C:\\Tools' };
  assert.equal(H.whichIn('code', env, 'win32', io), 'C:\\Program Files\\Microsoft VS Code\\bin\\code.cmd');
});
test('Windows PATH 条目首尾空格被忽略；扩展名优先 .exe', () => {
  const io = ioWith(['C:\\Tools\\foo.exe', 'C:\\Tools\\foo.cmd']);
  assert.equal(H.whichIn('foo', { Path: ' C:\\Tools ' }, 'win32', io), 'C:\\Tools\\foo.exe');
});
test('POSIX PATH 不受影响，找不到返回 null', () => {
  const io = ioWith(['/usr/local/bin/code']);
  assert.equal(H.whichIn('code', { PATH: '/bin:/usr/local/bin' }, 'linux', io), '/usr/local/bin/code');
  assert.equal(H.whichIn('nope', { PATH: '/bin' }, 'linux', io), null);
});
test('带路径分隔符的命令直接检查存在性', () => {
  const io = ioWith(['/opt/x/code']);
  assert.equal(H.whichIn('/opt/x/code', {}, 'linux', io), '/opt/x/code');
  assert.equal(H.whichIn('/opt/y/code', {}, 'linux', io), null);
});
