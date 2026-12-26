const { chromium } = require('../.tools/node_modules/playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const cards = JSON.parse(fs.readFileSync(path.join(root, 'content/cards.json'), 'utf8'));
const cardById = new Map(cards.map(card => [card.id, card]));
const evidence = path.join(root, 'evidence');
const base = 'http://127.0.0.1:8765';

async function visibleTargetAudit(page, label) {
  const small = await page.locator('button, input, summary, a.source-link').evaluateAll(elements => elements.filter(element => {
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    return style.visibility !== 'hidden' && style.display !== 'none' && rect.width > 0 && rect.height > 0 && (rect.width < 48 || rect.height < 48);
  }).map(element => ({ tag: element.tagName, id: element.id, text: element.textContent.trim().slice(0, 40), width: element.getBoundingClientRect().width, height: element.getBoundingClientRect().height })));
  assert.deepEqual(small, [], `${label}: all visible tap targets >=48px`);
  const overflow = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
  assert.ok(overflow.scroll <= overflow.client, `${label}: no horizontal overflow (${overflow.scroll}/${overflow.client})`);
}

async function answerCurrent(page, grade = 'Good') {
  const data = await page.evaluate(() => JSON.parse(localStorage.getItem('hk-roadready-v1')));
  const id = data.session.ids[data.session.index];
  const card = cardById.get(id);
  assert.ok(card, `known current card ${id}`);
  if (card.type === 'quiz') await page.locator(`[data-option="${card.answer}"]`).click();
  await page.locator('#reveal').click();
  assert.ok(await page.locator('#answer-panel').isVisible());
  await page.locator(`[data-grade="${grade}"]`).click();
  return id;
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  const external = [];
  const badResponses = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('request', request => {
    if (!request.url().startsWith(base) && !request.url().startsWith('file:') && !request.url().startsWith('data:')) external.push(request.url());
  });
  page.on('response', response => { if (response.url().startsWith(base) && response.status() >= 400) badResponses.push(`${response.status()} ${response.url()}`); });

  await page.goto(base, { waitUntil: 'networkidle' });
  assert.match(await page.locator('h1').innerText(), /Ready for the road/);
  assert.equal(await page.locator('#new-target').inputValue(), '10');
  assert.match(await page.locator('#study-progress').innerText(), /0 of 126 learned/);
  const cardsResponse = await context.request.get(`${base}/content/cards.json`);
  assert.equal(cardsResponse.status(), 200);
  assert.equal((await cardsResponse.json()).length, 126);
  await visibleTargetAudit(page, 'mobile home');
  await page.screenshot({ path: path.join(evidence, 'final-home-mobile.png'), fullPage: true });

  await page.locator('.bottom-nav [data-route="learn"]').click();
  assert.equal(await page.locator('details[data-module]').count(), 18);
  await page.locator('summary').first().click();
  assert.equal(await page.locator('details').first().getAttribute('open'), '');
  assert.equal(await page.locator('details').first().locator('.lesson-points li').count(), 4);
  assert.equal(await page.locator('details').first().locator('svg.diagram').count(), 1);
  await visibleTargetAudit(page, 'expanded lesson');
  await page.screenshot({ path: path.join(evidence, 'final-lesson-mobile.png'), fullPage: true });

  await page.locator('.bottom-nav [data-route="study"]').click();
  await page.locator('#start-session').click();
  let stored = await page.evaluate(() => JSON.parse(localStorage.getItem('hk-roadready-v1')));
  assert.equal(stored.session.ids.length, 10);
  assert.equal(new Set(stored.session.ids).size, 10);
  assert.equal(stored.session.index, 0);
  assert.equal(stored.session.ids[0], 'road-rules-01');
  await page.locator('[data-option="2"]').click();
  assert.equal(await page.locator('#reveal').isEnabled(), true);
  await page.locator('#reveal').click();
  assert.match(await page.locator('.answer-result').innerText(), /Correct/);
  await visibleTargetAudit(page, 'revealed quiz');
  await page.screenshot({ path: path.join(evidence, 'final-quiz-mobile.png'), fullPage: true });
  await page.locator('[data-grade="Good"]').click();
  stored = await page.evaluate(() => JSON.parse(localStorage.getItem('hk-roadready-v1')));
  assert.equal(stored.cards['road-rules-01'].interval, 1);
  assert.ok(Date.parse(stored.cards['road-rules-01'].due) > Date.now());
  assert.equal(stored.daily.newStudied, 1);

  assert.equal(stored.session.ids[stored.session.index], 'road-rules-02');
  await page.locator('#reveal').click();
  await page.locator('[data-grade="Again"]').click();
  stored = await page.evaluate(() => JSON.parse(localStorage.getItem('hk-roadready-v1')));
  const againDelay = Date.parse(stored.cards['road-rules-02'].due) - Date.now();
  assert.ok(againDelay > 8 * 60 * 1000 && againDelay <= 10 * 60 * 1000, `Again due soon (${againDelay}ms)`);
  assert.equal(stored.cards['road-rules-02'].lapses, 1);

  await page.locator('#save-exit').click();
  await page.reload({ waitUntil: 'networkidle' });
  assert.match(await page.locator('#continue-session').innerText(), /Continue session/);
  await page.locator('#continue-session').click();
  stored = await page.evaluate(() => JSON.parse(localStorage.getItem('hk-roadready-v1')));
  assert.equal(stored.session.index, 2);
  while (!stored.session.completed) {
    await answerCurrent(page, 'Good');
    stored = await page.evaluate(() => JSON.parse(localStorage.getItem('hk-roadready-v1')));
  }
  assert.match(await page.locator('h1').innerText(), /That’s progress/);
  assert.equal(stored.daily.newStudied, 10);
  assert.equal(stored.daily.completed, 10);
  await page.screenshot({ path: path.join(evidence, 'final-complete-mobile.png'), fullPage: true });
  await page.locator('#finish-session').click();
  assert.match(await page.locator('#study-progress').innerText(), /10 of 126 learned/);
  assert.match(await page.locator('.stat-grid').innerText(), /0\s*new left today/);

  await page.locator('#new-target').fill('7');
  await page.locator('#new-target').dispatchEvent('change');
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await page.locator('#new-target').inputValue(), '7');
  stored = await page.evaluate(() => JSON.parse(localStorage.getItem('hk-roadready-v1')));
  assert.equal(stored.newTarget, 7);

  await page.locator('.bottom-nav [data-route="map"]').click();
  assert.equal(await page.locator('.map-row').count(), 18);
  assert.match(await page.locator('[data-open-module="road-rules"]').innerText(), /7\/7/);
  await visibleTargetAudit(page, 'progress map');
  await page.screenshot({ path: path.join(evidence, 'final-progress-mobile.png'), fullPage: true });

  await page.evaluate(() => {
    const key = 'hk-roadready-v1';
    const data = JSON.parse(localStorage.getItem(key));
    data.route = 'study';
    data.session = null;
    data.newTarget = 3;
    data.daily = { date: data.daily.date, newStudied: 0, reviewsStudied: 0, completed: 0, grades: { Again: 0, Hard: 0, Good: 0, Easy: 0 } };
    data.cards['licensing-documents-01'] = { due: new Date(Date.now() - 60000).toISOString(), interval: 1, ease: 2.5, lapses: 0, streak: 1, lastStudied: new Date(Date.now() - 86400000).toISOString(), reps: 1 };
    localStorage.setItem(key, JSON.stringify(data));
  });
  await page.reload({ waitUntil: 'networkidle' });
  await page.locator('#start-session').click();
  stored = await page.evaluate(() => JSON.parse(localStorage.getItem('hk-roadready-v1')));
  assert.equal(stored.session.ids[0], 'licensing-documents-01', 'overdue review must lead the queue');
  assert.equal(stored.session.ids.length, 4, 'one due review followed by three new cards');
  assert.ok(stored.session.ids.slice(1).every(id => !stored.cards[id] || !stored.cards[id].lastStudied));

  await page.setViewportSize({ width: 320, height: 700 });
  await answerCurrent(page, 'Good');
  await visibleTargetAudit(page, '320px study card');

  const localContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const localPage = await localContext.newPage();
  localPage.on('pageerror', error => errors.push(error.message));
  localPage.on('request', request => {
    if (!request.url().startsWith('file:') && !request.url().startsWith('data:')) external.push(request.url());
  });
  await localPage.goto(`file://${path.join(root, 'index.html')}`, { waitUntil: 'load' });
  assert.match(await localPage.locator('#study-progress').innerText(), /0 of 126 learned/);
  await localPage.locator('#start-session').click();
  await localPage.locator('[data-option="2"]').click();
  await localPage.locator('#reveal').click();
  assert.ok(await localPage.locator('#answer-panel').isVisible());
  await localPage.locator('[data-grade="Easy"]').click();
  const localStored = await localPage.evaluate(() => JSON.parse(localStorage.getItem('hk-roadready-v1')));
  assert.equal(localStored.cards['road-rules-01'].interval, 4);
  await localPage.reload({ waitUntil: 'load' });
  assert.match(await localPage.locator('#study-progress').innerText(), /1 of 126 learned/);
  await localPage.screenshot({ path: path.join(evidence, 'final-local-file.png'), fullPage: true });
  await visibleTargetAudit(localPage, 'local file');

  assert.deepEqual(external, [], 'no external network requests');
  assert.deepEqual(badResponses, [], 'no HTTP errors');
  assert.deepEqual(errors, [], 'no browser errors');
  console.log('Browser quality gates passed: HTTP index/cards.json; 10-card session completed; due-first ordering; new-card bound; quiz answer/reveal; Good/Again/Easy scheduling; reload/localStorage; 18 lessons/map; local file; 320/390px targets; no overflow, external requests, HTTP errors or JS errors.');
  console.log('Screenshots: final-home-mobile.png, final-lesson-mobile.png, final-quiz-mobile.png, final-complete-mobile.png, final-progress-mobile.png, final-local-file.png');
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
