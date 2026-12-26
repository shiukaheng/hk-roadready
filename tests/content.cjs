const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const cards = JSON.parse(fs.readFileSync(path.join(root, 'content/cards.json'), 'utf8'));
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const file of ['content/cards.js', 'content/modules.js', 'diagrams.js']) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), sandbox, { filename: file });
const modules = sandbox.window.HK_MODULES;
const diagrams = sandbox.window.HK_DIAGRAMS;
assert.equal(cards.length, 126);
assert.equal(modules.length, 18);
assert.deepEqual(JSON.parse(JSON.stringify(sandbox.window.HK_CARDS)), cards, 'file:// card data must exactly match cards.json');
assert.equal(new Set(cards.map(card => card.id)).size, cards.length);
assert.equal(new Set(modules.map(module => module.id)).size, modules.length);
for (const module of modules) {
  const moduleCards = cards.filter(card => card.module === module.id);
  assert.equal(moduleCards.length, 7, `${module.id} card count`);
  assert.ok(moduleCards.some(card => card.type === 'quiz'));
  assert.ok(moduleCards.some(card => card.type === 'flashcard'));
  assert.equal(module.lesson.length, 4);
  assert.ok(diagrams[module.diagram], `${module.id} lesson diagram`);
  assert.match(module.source, /^https:\/\/www\.td\.gov\.hk\//);
}
for (const card of cards) {
  for (const field of ['id', 'module', 'front', 'back', 'type', 'diagram', 'source']) assert.ok(card[field], `${card.id || 'unknown'} ${field}`);
  assert.ok(modules.some(module => module.id === card.module), `${card.id} module`);
  assert.ok(diagrams[card.diagram], `${card.id} diagram`);
  assert.match(card.source, /^https:\/\/www\.td\.gov\.hk\//);
  if (card.type === 'quiz') {
    assert.equal(card.options.length, 3);
    assert.equal(new Set(card.options).size, 3);
    assert.ok(Number.isInteger(card.answer) && card.answer >= 0 && card.answer < 3);
  } else {
    assert.equal(card.type, 'flashcard');
    assert.equal(card.options, undefined);
    assert.equal(card.answer, undefined);
  }
}
for (const [id, svg] of Object.entries(diagrams)) {
  assert.match(svg, /<svg class="diagram" viewBox="0 0 360 220" role="img" aria-label="[^"]+"/, id);
  assert.ok(!/<script|onload=|onclick=|href=|https?:\/\//i.test(svg), `${id} self-contained SVG`);
}
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert.ok(!/<(?:script|link)[^>]+(?:src|href)=["']https?:\/\//i.test(html), 'no remote scripts/styles/fonts');
const runtime = ['app.js', 'scheduler.js', 'diagrams.js', 'styles.css'].map(file => fs.readFileSync(path.join(root, file), 'utf8')).join('\n');
assert.ok(!/\bfetch\s*\(|XMLHttpRequest|WebSocket\s*\(|@import|url\s*\(\s*["']?https?:/i.test(runtime), 'no runtime network loader');
console.log(`Content/static checks passed: ${cards.length} cards, ${modules.length} modules, ${Object.keys(diagrams).length} SVGs, JSON/JS parity, no runtime external loaders.`);
console.log(JSON.stringify(Object.fromEntries(modules.map(module => [module.title, cards.filter(card => card.module === module.id).length])), null, 2));
