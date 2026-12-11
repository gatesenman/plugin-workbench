import test from 'node:test';
import assert from 'node:assert/strict';
import { require_ } from './helpers.mjs';
const H = require_('../../src/core/hosts.js');

test('verFrom：年份型点分版本保留完整（JetBrains 2024.1.3）', () => {
  assert.equal(H.verFrom('IntelliJ IDEA 2024.1.3'), '2024.1.3');
  assert.equal(H.verFrom('C:\\Program Files\\JetBrains\\PyCharm 2023.3.5\\bin'), '2023.3.5');
});
test('verFrom：常规版本与纯年份仍可识别', () => {
  assert.equal(H.verFrom('Google Chrome 120.0.6099.109'), '120.0.6099.109');
  assert.equal(H.verFrom('Blender 4.1'), '4.1');
  assert.equal(H.verFrom('Microsoft Office 2019'), '2019');
  assert.equal(H.verFrom('no version here'), '');
  assert.equal(H.verFrom(undefined), '');
});
