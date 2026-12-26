const assert = require('node:assert/strict');
const scheduler = require('../scheduler.js');

const now = Date.parse('2026-12-26T09:00:00.000Z');
const initial = scheduler.initialCard();
assert.deepEqual(initial, { due: null, interval: 0, ease: 2.5, lapses: 0, streak: 0, lastStudied: null, reps: 0 });

const good = scheduler.review(null, 'Good', now);
assert.equal(good.interval, 1);
assert.equal(good.due, new Date(now + scheduler.DAY).toISOString());
assert.ok(Date.parse(good.due) > now, 'new card -> Good must be due in the future');
assert.equal(good.streak, 1);
assert.equal(good.lapses, 0);
assert.equal(good.lastStudied, new Date(now).toISOString());

const again = scheduler.review(good, 'Again', now + scheduler.DAY);
assert.equal(again.interval, 0);
assert.equal(again.due, new Date(now + scheduler.DAY + 10 * scheduler.MINUTE).toISOString());
assert.ok(Date.parse(again.due) > now + scheduler.DAY, 'Again must be due soon, not immediately');
assert.ok(Date.parse(again.due) <= now + scheduler.DAY + 11 * scheduler.MINUTE);
assert.equal(again.lapses, 1);
assert.equal(again.streak, 0);
assert.equal(again.ease, 2.3);

const hard = scheduler.review(null, 'Hard', now);
assert.equal(hard.interval, 1);
assert.equal(hard.ease, 2.35);
const easy = scheduler.review(null, 'Easy', now);
assert.equal(easy.interval, 4);
assert.equal(easy.ease, 2.65);
const goodSecond = scheduler.review(good, 'Good', now + scheduler.DAY);
assert.equal(goodSecond.interval, 3);
const goodThird = scheduler.review(goodSecond, 'Good', now + 4 * scheduler.DAY);
assert.equal(goodThird.interval, 8);
assert.equal(goodThird.streak, 3);
assert.equal(goodThird.reps, 3);
assert.ok(scheduler.review({ ease: 1.3 }, 'Again', now).ease >= 1.3, 'ease floor');
assert.throws(() => scheduler.review(null, 'Perfect', now), /Unknown grade/);

const cards = [{ id: 'new-a' }, { id: 'due-late' }, { id: 'new-b' }, { id: 'due-early' }, { id: 'not-due' }, { id: 'new-c' }];
const states = {
  'due-late': { due: new Date(now - 1000).toISOString(), lastStudied: new Date(now - scheduler.DAY).toISOString() },
  'due-early': { due: new Date(now - 5000).toISOString(), lastStudied: new Date(now - scheduler.DAY).toISOString() },
  'not-due': { due: new Date(now + scheduler.DAY).toISOString(), lastStudied: new Date(now).toISOString() }
};
const queue = scheduler.buildQueue(cards, states, now, 2, 0);
assert.deepEqual(queue.map(card => card.id), ['due-early', 'due-late', 'new-a', 'new-b'], 'due reviews sorted first, then bounded new cards');
assert.deepEqual(scheduler.buildQueue(cards, states, now, 2, 1).map(card => card.id), ['due-early', 'due-late', 'new-a']);
assert.deepEqual(scheduler.buildQueue(cards, states, now, 2, 2).map(card => card.id), ['due-early', 'due-late']);
assert.equal(scheduler.isDue(states['not-due'], now), false);
assert.equal(scheduler.isDue(states['due-early'], now), true);

const restored = JSON.parse(JSON.stringify(goodThird));
for (const field of ['due', 'interval', 'ease', 'lapses', 'streak', 'lastStudied', 'reps']) assert.deepEqual(restored[field], goodThird[field]);
console.log('Scheduler tests passed: Good future due, Again 10-minute due, Hard/Easy, ease/lapses/streak/reps, ordered bounded queue, persistence fields.');
