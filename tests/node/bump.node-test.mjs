import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { require_, tmpWorkspace } from './helpers.mjs';

const ws = tmpWorkspace();
const L = require_('../../src/core/lifecycle.js');
const mk = (name) => { L.create({ vendorId: 'visual-studio-code', name }); return name; };
const pkg = (name) => JSON.parse(fs.readFileSync(path.join(ws, name, 'package.json'), 'utf8'));

test('patch bump 更新 package.json 与 meta 版本', () => {
  const n = mk('bump-a');
  L.bump(n, 'patch');
  assert.equal(pkg(n).version, '0.0.2');
  assert.equal(L.meta(n).version, '0.0.2');
});
test('1.0.1 → 不会误改同文件中的 1.0.10（边界）', () => {
  const n = mk('bump-b');
  const p = path.join(ws, n, 'package.json');
  const j = pkg(n); j.version = '1.0.1'; j.config = { version: '1.0.10' };
  fs.writeFileSync(p, JSON.stringify(j, null, 2));
  const m = L.meta(n); m.version = '1.0.1'; L.saveMeta(n, m);
  L.bump(n, 'patch');
  const after = pkg(n);
  assert.equal(after.version, '1.0.2');
  assert.equal(after.config.version, '1.0.10');
});
test('预发布版本号（0.0.1-beta）不再产生 NaN', () => {
  const n = mk('bump-c');
  const p = path.join(ws, n, 'package.json');
  const j = pkg(n); j.version = '0.0.1-beta'; fs.writeFileSync(p, JSON.stringify(j, null, 2));
  const m = L.meta(n); m.version = '0.0.1-beta'; L.saveMeta(n, m);
  L.bump(n, 'minor');
  assert.equal(L.meta(n).version, '0.1.0');
  assert.equal(pkg(n).version, '0.1.0');
  assert.ok(!/NaN/.test(fs.readFileSync(p, 'utf8')));
});
test('major / minor 规则', () => {
  const n = mk('bump-d');
  L.bump(n, 'major'); assert.equal(L.meta(n).version, '1.0.0');
  L.bump(n, 'minor'); assert.equal(L.meta(n).version, '1.1.0');
});
