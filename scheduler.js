(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.HKScheduler = api;
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const DAY = 86400000;
  const MINUTE = 60000;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  function initialCard() {
    return { due: null, interval: 0, ease: 2.5, lapses: 0, streak: 0, lastStudied: null, reps: 0 };
  }
  function review(card, grade, now) {
    const time = typeof now === 'number' ? now : Date.now();
    const previous = Object.assign(initialCard(), card || {});
    const next = Object.assign({}, previous);
    if (!['Again', 'Hard', 'Good', 'Easy'].includes(grade)) throw new Error('Unknown grade');
    next.lastStudied = new Date(time).toISOString();
    next.reps = previous.reps + 1;
    if (grade === 'Again') {
      next.interval = 0;
      next.ease = Math.max(1.3, previous.ease - 0.2);
      next.lapses = previous.lapses + 1;
      next.streak = 0;
      next.due = new Date(time + 10 * MINUTE).toISOString();
      return next;
    }
    next.streak = previous.streak + 1;
    if (grade === 'Hard') {
      next.interval = previous.interval <= 0 ? 1 : Math.max(1, Math.round(previous.interval * 1.2));
      next.ease = Math.max(1.3, previous.ease - 0.15);
    } else if (grade === 'Good') {
      next.interval = previous.interval <= 0 ? 1 : previous.interval === 1 ? 3 : Math.max(1, Math.round(previous.interval * previous.ease));
    } else {
      next.interval = previous.interval <= 0 ? 4 : Math.max(1, Math.round(previous.interval * previous.ease * 1.3));
      next.ease = Math.min(3.2, previous.ease + 0.15);
    }
    next.due = new Date(time + next.interval * DAY).toISOString();
    return next;
  }
  function isDue(card, now) {
    return Boolean(card && card.due && Date.parse(card.due) <= (typeof now === 'number' ? now : Date.now()));
  }
  function buildQueue(cards, states, now, newTarget, newAlready) {
    const time = typeof now === 'number' ? now : Date.now();
    const due = cards.filter(card => isDue(states[card.id], time)).sort((a, b) => Date.parse(states[a.id].due) - Date.parse(states[b.id].due));
    const fresh = cards.filter(card => !states[card.id] || !states[card.id].lastStudied).slice(0, Math.max(0, newTarget - (newAlready || 0)));
    const dueIds = new Set(due.map(card => card.id));
    return due.concat(fresh.filter(card => !dueIds.has(card.id)));
  }
  return { DAY, MINUTE, initialCard, review, isDue, buildQueue, clamp };
}));
