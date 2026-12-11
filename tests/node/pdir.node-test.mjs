import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import { require_, tmpWorkspace } from './helpers.mjs';

const ws = tmpWorkspace();
const L = require_('../../src/core/lifecycle.js');

test('正常项目名解析到工作区内', () => {
  assert.equal(L.pdir('my-plugin'), path.join(ws, 'my-plugin'));
});
test('前缀相同的兄弟目录（../<ws>-evil）被拒绝', () => {
  const evil = '../' + path.basename(ws) + '-evil';
  assert.throws(() => L.pdir(evil), /bad path/);
});
test('空名字、"."、绝对路径、.. 均被拒绝', () => {
  for (const n of ['', '.', '..', '/etc', 'a/../..']) assert.throws(() => L.pdir(n), /bad path/, JSON.stringify(n));
});
test('嵌套相对路径仍在工作区内时允许', () => {
  assert.equal(L.pdir('a/../b'), path.join(ws, 'b'));
});
test('safe(): 项目内文件写入限制在项目目录', () => {
  fs.mkdirSync(path.join(ws, 'p1'));
  assert.equal(L.writeFile('p1', 'src/a.txt', 'x'), true);
  assert.throws(() => L.writeFile('p1', '../outside.txt', 'x'), /bad path/);
});
