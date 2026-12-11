import test from 'node:test';
import assert from 'node:assert/strict';
import { require_ } from './helpers.mjs';
const { htmlToText } = require_('../../src/core/extras.js');

test('数字实体（十进制/十六进制）被还原', () => {
  assert.equal(htmlToText('<p>It&#8217;s &#x2014; ok &#169;</p>'), 'It’s — ok ©');
});
test('单次解码：&amp;lt; 只还原一层', () => {
  assert.equal(htmlToText('<p>&amp;lt;b&amp;gt;</p>'), '&lt;b&gt;');
  assert.equal(htmlToText('<p>a &lt; b &amp; c &gt; d</p>'), 'a < b & c > d');
});
test('非法/越界数字实体保持原样，不抛错', () => {
  assert.equal(htmlToText('<p>&#0; &#xD800; &#99999999;</p>'), '&#0; &#xD800; &#99999999;');
});
test('script/style 被移除，块级标签换行', () => {
  const t = htmlToText('<style>a{}</style><div>one</div><script>alert(1)</script><p>two<br>three</p>');
  assert.equal(t.split('\n').map((x) => x.trim()).join('\n'), 'one\ntwo\nthree');
});
test('<pre> / <track> 之类不会被当成 p / tr 块标签误换行', () => {
  assert.equal(htmlToText('x<pre>y</pre>z'), 'x y z');
});
