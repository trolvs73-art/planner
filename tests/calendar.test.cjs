const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('script.js', 'utf8');
const data = vm.runInNewContext(source.slice(0, source.indexOf("const KEY=")) + '\n;({events: BUILTIN, hints: HINTS})');

test('встроенный календарь содержит только январские сроки из источника', () => {
  assert.equal(data.events.length, 24);
  assert.deepEqual([...new Set(data.events.map(e => e.date))], ['2027-01-11','2027-01-15','2027-01-20','2027-01-25','2027-01-28']);
  assert.deepEqual(['other','payment','report'].map(t => data.events.filter(e => e.type === t).length), [1,12,11]);
  assert.equal(new Set(data.events.map(e => e.id)).size, data.events.length);
  assert(data.events.every(e => e.title && e.conditions && 'uncertain' in e.conditions));
  assert(data.events.some(e => e.title.startsWith('НДС при импорте')));
  assert(data.events.some(e => e.title.startsWith('Акцизы при импорте')));
});

test('условия и пояснения не подменяются предположениями', () => {
  const get = id => data.events.find(e => e.id === id);
  assert.equal(get('cal27-0001').conditions.regimes[0], 'АУСН');
  assert.equal(get('cal27-0002').conditions.employees, null);
  assert.equal(get('cal27-0002').conditions.uncertain, true);
  assert.equal(get('cal27-0013').conditions.employees, true);
  assert.equal(data.hints.length, 3);
  assert(data.hints.every(h => h.id && h.text && !('date' in h)));
  assert.equal(data.hints.find(h => h.id === 'hint-ausn').conditions.regimes[0], 'АУСН');
});

test('страница подключает локальные файлы без внешних зависимостей', () => {
  const html = fs.readFileSync('index.html','utf8');
  assert.match(html, /href="style\.css"/);
  assert.match(html, /src="script\.js"/);
  assert.doesNotMatch(html, /(?:src|href)=["']https?:/i);
  assert.doesNotMatch(source, /\bfetch\s*\(|XMLHttpRequest/);
});

