// 事件の形がそろっていることと、ふりがなの抜けがないことを確認する
const fs = require('fs'), path = require('path'), assert = require('assert');
const A = path.join(__dirname, '../app/src/main/assets');
const { CASES, CALM } = require(path.join(A, 'cases.js'));
const scenes = fs.readFileSync(path.join(A, 'scenes.js'), 'utf8');
const KANJI = /[一-龠々]/;
const ruby = (s, at) => {
  assert(!KANJI.test(s.replace(/\{[^|{}]+\|[ぁ-んー]+\}/g, '')), `ふりがなの抜け: ${at}: ${s}`);
  assert(!/[{}|]/.test(s.replace(/\{[^|{}]+\|[ぁ-んー]+\}/g, '')), `ふりがなの書き方: ${at}: ${s}`);
};
const walk = (v, at) => {
  if (typeof v === 'string') { if (!/\.(id|group|k|clue)$/.test(at)) ruby(v, at); }
  else if (v && typeof v === 'object') for (const k in v) walk(v[k], `${at}.${k}`);
};
walk(CASES, 'CASES'); walk(CALM, 'CALM');
assert.strictEqual(CASES.length, 12);
assert.strictEqual(new Set(CASES.map(c => c.id)).size, 12);
for (const c of CASES) {
  const hard = c.group === 'hard', use = c.clues.filter(x => !x.off), ids = use.map(x => x.id);
  assert.strictEqual(use.length, 3, c.id);
  assert.strictEqual(c.clues.length, hard ? 5 : 3, c.id);
  assert(scenes.includes(`${c.id}(`), `${c.id} の絵がない`);
  const right = c.cause.filter(x => !x.no).length;
  assert(c.cause.length - right === 2 && (right === 1 || hard && right === 2 && c.learn), `${c.id}: 原因の数`);
  assert(c.cause.every(x => !x.no || ids.includes(x.clue)), `${c.id}: 原因を消す手がかり`);
  assert(c.words.some(w => w.k === 'good') && ['bad', 'silent'].every(k => c.words.filter(w => w.k === k).length === 1), `${c.id}: 一言`);
  assert(c.words.every(w => w.after) && c.still && c.talk && (c.group !== 'heart' || c.learn), c.id);
  assert(!c.ahead[0].no && c.ahead[1].no, `${c.id}: 先に言う`);
  if (!hard) assert.strictEqual(c.clues.filter(x => x.mind).length, c.group === 'heart' ? 2 : 0, `${c.id}: 頭の中`);
  // 「まあいっか」だけが正解にならない
  assert(c.words.some(w => w.k === 'good' && !w.maa), `${c.id}: まあいっか`);
}
console.log('cases OK');
