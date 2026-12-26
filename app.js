(function () {
  'use strict';

  const STORAGE_KEY = 'hk-roadready-v1';
  const app = document.getElementById('app');
  const progress = document.getElementById('study-progress');
  const toast = document.getElementById('toast');
  const cards = Array.isArray(window.HK_CARDS) ? window.HK_CARDS : [];
  const modules = Array.isArray(window.HK_MODULES) ? window.HK_MODULES : [];
  const diagrams = window.HK_DIAGRAMS || {};
  const scheduler = window.HKScheduler;
  const cardById = new Map(cards.map(card => [card.id, card]));
  const moduleById = new Map(modules.map(module => [module.id, module]));
  const grades = ['Again', 'Hard', 'Good', 'Easy'];
  let toastTimer;

  function dayKey(time) {
    const date = new Date(typeof time === 'number' ? time : Date.now());
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }

  function freshDaily() {
    return { date: dayKey(), newStudied: 0, reviewsStudied: 0, completed: 0, grades: { Again: 0, Hard: 0, Good: 0, Easy: 0 } };
  }

  function defaults() {
    return { version: 1, route: 'study', newTarget: 10, cards: {}, daily: freshDaily(), studyDays: [], session: null };
  }

  function load() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (_) { saved = {}; }
    const loaded = Object.assign(defaults(), saved);
    loaded.newTarget = scheduler.clamp(Number(loaded.newTarget) || 0, 0, 30);
    loaded.cards = loaded.cards && typeof loaded.cards === 'object' ? loaded.cards : {};
    loaded.studyDays = Array.isArray(loaded.studyDays) ? loaded.studyDays.filter(day => /^\d{4}-\d{2}-\d{2}$/.test(day)) : [];
    if (!loaded.daily || loaded.daily.date !== dayKey()) loaded.daily = freshDaily();
    loaded.daily = Object.assign(freshDaily(), loaded.daily);
    loaded.daily.grades = Object.assign({ Again: 0, Hard: 0, Good: 0, Easy: 0 }, loaded.daily.grades);
    if (!['study', 'learn', 'map', 'session'].includes(loaded.route)) loaded.route = 'study';
    if (loaded.session) {
      loaded.session.ids = Array.isArray(loaded.session.ids) ? loaded.session.ids.filter(id => cardById.has(id)) : [];
      loaded.session.index = scheduler.clamp(Number(loaded.session.index) || 0, 0, loaded.session.ids.length);
      loaded.session.results = Object.assign({ Again: 0, Hard: 0, Good: 0, Easy: 0 }, loaded.session.results);
      if (!loaded.session.ids.length) loaded.session = null;
    }
    if (loaded.route === 'session' && !loaded.session) loaded.route = 'study';
    return loaded;
  }

  let state = load();

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (_) { showToast('Storage is unavailable. Progress will last for this visit only.'); }
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('visible');
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2800);
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>'"]/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
  }

  function sourceLink(url, label) {
    if (!/^https:\/\/www\.td\.gov\.hk\//.test(url)) return '';
    return `<a class="source-link" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label || 'Transport Department source')} <span aria-hidden="true">↗</span></a>`;
  }

  function isStudied(id) {
    return Boolean(state.cards[id] && state.cards[id].lastStudied);
  }

  function dueCards(pool) {
    return (pool || cards).filter(card => scheduler.isDue(state.cards[card.id], Date.now()));
  }

  function remainingNew() {
    return Math.max(0, state.newTarget - state.daily.newStudied);
  }

  function studyStreak() {
    const days = new Set(state.studyDays);
    if (!days.size) return 0;
    const cursor = new Date();
    if (!days.has(dayKey(cursor.getTime()))) {
      cursor.setDate(cursor.getDate() - 1);
      if (!days.has(dayKey(cursor.getTime()))) return 0;
    }
    let streak = 0;
    while (days.has(dayKey(cursor.getTime()))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  function moduleStats(moduleId) {
    const pool = cards.filter(card => card.module === moduleId);
    const learned = pool.filter(card => isStudied(card.id)).length;
    const mature = pool.filter(card => state.cards[card.id] && state.cards[card.id].interval >= 21).length;
    return { total: pool.length, learned, mature, due: dueCards(pool).length };
  }

  function updateChrome() {
    const learned = cards.filter(card => isStudied(card.id)).length;
    const percent = cards.length ? Math.round(learned / cards.length * 100) : 0;
    progress.innerHTML = `<div class="progress-copy"><span>${learned} of ${cards.length} learned</span><span>${dueCards().length} due</span></div><div class="progress-track" role="progressbar" aria-label="Curriculum learned" aria-valuemin="0" aria-valuemax="${cards.length}" aria-valuenow="${learned}"><span style="width:${percent}%"></span></div>`;
    const activeRoute = state.route === 'session' ? (state.session && state.session.origin === 'learn' ? 'learn' : 'study') : state.route;
    document.querySelectorAll('[data-route]').forEach(button => {
      if (button.dataset.route === activeRoute) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
  }

  function render() {
    updateChrome();
    if (state.route === 'session' && state.session) {
      if (state.session.completed || state.session.index >= state.session.ids.length) renderComplete();
      else renderSession();
    } else if (state.route === 'learn') renderLearn();
    else if (state.route === 'map') renderMap();
    else renderHome();
    window.scrollTo(0, 0);
  }

  function sessionQueue(moduleId) {
    if (moduleId) {
      const pool = cards.filter(card => card.module === moduleId);
      const due = dueCards(pool).sort((a, b) => Date.parse(state.cards[a.id].due) - Date.parse(state.cards[b.id].due));
      const dueIds = new Set(due.map(card => card.id));
      const review = pool.filter(card => isStudied(card.id) && !dueIds.has(card.id));
      const fresh = pool.filter(card => !isStudied(card.id)).slice(0, remainingNew());
      return due.concat(review, fresh);
    }
    return scheduler.buildQueue(cards, state.cards, Date.now(), state.newTarget, state.daily.newStudied);
  }

  function startSession(moduleId) {
    const ids = sessionQueue(moduleId).map(card => card.id);
    if (!ids.length) {
      showToast(remainingNew() ? 'No cards are due in this module yet.' : 'No due cards. Your new-card allowance is used for today.');
      return;
    }
    state.session = {
      ids,
      index: 0,
      revealed: false,
      selected: null,
      moduleId: moduleId || null,
      origin: moduleId ? 'learn' : 'study',
      startedAt: new Date().toISOString(),
      results: { Again: 0, Hard: 0, Good: 0, Easy: 0 },
      completed: false
    };
    state.route = 'session';
    save();
    render();
  }

  function renderHome() {
    const queue = sessionQueue();
    const due = dueCards().length;
    const fresh = queue.filter(card => !isStudied(card.id)).length;
    const dueInQueue = queue.length - fresh;
    const learned = cards.filter(card => isStudied(card.id)).length;
    let action;
    if (state.session) action = `<button class="primary" id="continue-session">${state.session.completed ? 'View session summary' : 'Continue session'}<span aria-hidden="true"> →</span></button>`;
    else if (queue.length) action = `<button class="primary" id="start-session">Start today’s session<span aria-hidden="true"> →</span></button>`;
    else action = `<button class="primary" id="browse-lessons">Browse the curriculum<span aria-hidden="true"> →</span></button>`;

    app.innerHTML = `
      <section aria-labelledby="study-title">
        <p class="eyebrow">Hong Kong driving theory</p>
        <h1 id="study-title">${learned ? 'Keep moving forward.' : 'Ready for the road?'}</h1>
        <p class="lead">Visual lessons and smart reviews, built for Hong Kong’s learner drivers.</p>
        <div class="stat-grid" aria-label="Study summary">
          <div class="stat"><strong>${due}</strong><span>due today</span></div>
          <div class="stat"><strong>${studyStreak()}</strong><span>day streak</span></div>
          <div class="stat"><strong>${remainingNew()}</strong><span>new left today</span></div>
        </div>
        <div class="session-card">
          <div class="session-card-heading"><div><p class="eyebrow">Today’s session</p><h2>${state.session ? `${Math.min(state.session.index + 1, state.session.ids.length)} of ${state.session.ids.length} cards` : queue.length ? `${queue.length} cards ready` : 'All caught up'}</h2></div><span class="session-icon" aria-hidden="true">L</span></div>
          <p class="muted">${state.session ? 'Your place is saved on this device.' : queue.length ? `${dueInQueue} due review${dueInQueue === 1 ? '' : 's'}, then ${fresh} new card${fresh === 1 ? '' : 's'}.` : learned === cards.length && cards.length ? 'Every card has been introduced. Due reviews will appear here.' : 'No reviews are due and today’s new-card goal is complete.'}</p>
          ${action}
        </div>
        <div class="card goal-card">
          <div><label for="new-target"><strong>Daily new-card target</strong></label><p class="muted">Set 0–30 new cards. Due reviews always come first.</p></div>
          <div class="stepper"><button type="button" id="target-down" aria-label="Decrease new-card target">−</button><input id="new-target" aria-label="New cards per day" type="number" inputmode="numeric" min="0" max="30" value="${state.newTarget}"><button type="button" id="target-up" aria-label="Increase new-card target">+</button></div>
        </div>
        <button class="text-button" id="home-curriculum">Explore all ${modules.length} modules <span aria-hidden="true">→</span></button>
      </section>`;

    const start = document.getElementById('start-session');
    if (start) start.addEventListener('click', () => startSession());
    const continueButton = document.getElementById('continue-session');
    if (continueButton) continueButton.addEventListener('click', () => { state.route = 'session'; save(); render(); });
    const browse = document.getElementById('browse-lessons');
    if (browse) browse.addEventListener('click', () => navigate('learn'));
    document.getElementById('home-curriculum').addEventListener('click', () => navigate('learn'));
    document.getElementById('target-down').addEventListener('click', () => changeTarget(state.newTarget - 1));
    document.getElementById('target-up').addEventListener('click', () => changeTarget(state.newTarget + 1));
    document.getElementById('new-target').addEventListener('change', event => changeTarget(Number(event.target.value)));
  }

  function changeTarget(value) {
    const normalized = Number.isFinite(value) ? value : state.newTarget;
    state.newTarget = scheduler.clamp(Math.round(normalized), 0, 30);
    save();
    render();
  }

  function diagram(id) {
    return diagrams[id] ? `<div class="diagram-wrap">${diagrams[id]}</div>` : '';
  }

  function gradeInterval(card, grade) {
    const preview = scheduler.review(state.cards[card.id], grade, Date.now());
    return grade === 'Again' ? '10 min' : `${preview.interval} day${preview.interval === 1 ? '' : 's'}`;
  }

  function renderSession() {
    const session = state.session;
    const card = cardById.get(session.ids[session.index]);
    if (!card) { session.index += 1; save(); render(); return; }
    const module = moduleById.get(card.module);
    const selected = Number.isInteger(session.selected) ? session.selected : null;
    const quiz = card.type === 'quiz';
    const optionHTML = quiz ? `<div class="options" role="group" aria-label="Answer choices">${card.options.map((option, index) => {
      let className = selected === index ? ' selected' : '';
      if (session.revealed && index === card.answer) className += ' correct';
      if (session.revealed && selected === index && index !== card.answer) className += ' incorrect';
      const marker = session.revealed && index === card.answer ? '<span class="option-marker" aria-label="Correct answer">✓</span>' : session.revealed && selected === index && index !== card.answer ? '<span class="option-marker" aria-label="Your answer">×</span>' : `<span class="option-letter" aria-hidden="true">${String.fromCharCode(65 + index)}</span>`;
      return `<button type="button" class="option-button${className}" data-option="${index}" ${session.revealed ? 'disabled' : ''} aria-pressed="${selected === index}">${marker}<span>${escapeHTML(option)}</span></button>`;
    }).join('')}</div>` : '';
    let response = '';
    if (session.revealed) {
      const result = quiz ? `<p class="answer-result ${selected === card.answer ? 'correct-text' : 'incorrect-text'}"><strong>${selected === card.answer ? 'Correct' : `Not quite. Correct answer: ${escapeHTML(card.options[card.answer])}`}</strong></p>` : '';
      response = `<div class="answer-panel" id="answer-panel">${result}<p>${escapeHTML(card.back)}</p>${sourceLink(card.source)}<fieldset class="grading"><legend>How well did you know it?</legend><div class="grade-grid">${grades.map(grade => `<button type="button" class="grade-button grade-${grade.toLowerCase()}" data-grade="${grade}"><strong>${grade}</strong><span>${gradeInterval(card, grade)}</span></button>`).join('')}</div></fieldset></div>`;
    }

    app.innerHTML = `
      <section class="study-screen" aria-labelledby="card-question">
        <div class="session-top"><button type="button" class="text-button" id="save-exit">← Save & exit</button><span>${session.index + 1} / ${session.ids.length}</span></div>
        <div class="session-line" aria-hidden="true"><span style="width:${(session.index + 1) / session.ids.length * 100}%"></span></div>
        <p class="eyebrow">${escapeHTML(module ? module.title : 'Study card')} · ${quiz ? 'Quiz' : 'Flashcard'}</p>
        <article class="card question-card">
          <h1 id="card-question">${escapeHTML(card.front)}</h1>
          ${diagram(card.diagram)}
          ${optionHTML}
          ${!session.revealed ? `<button type="button" class="primary reveal-button" id="reveal" ${quiz && selected === null ? 'disabled' : ''}>${quiz ? 'Check answer' : 'Show answer'}</button>` : response}
        </article>
      </section>`;

    document.getElementById('save-exit').addEventListener('click', () => { state.route = session.origin || 'study'; save(); render(); });
    document.querySelectorAll('[data-option]').forEach(button => button.addEventListener('click', () => {
      session.selected = Number(button.dataset.option);
      save();
      render();
    }));
    const reveal = document.getElementById('reveal');
    if (reveal) reveal.addEventListener('click', () => {
      session.revealed = true;
      save();
      render();
      const panel = document.getElementById('answer-panel');
      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    document.querySelectorAll('[data-grade]').forEach(button => button.addEventListener('click', () => gradeCard(card, button.dataset.grade)));
  }

  function gradeCard(card, grade) {
    const session = state.session;
    const wasNew = !isStudied(card.id);
    state.cards[card.id] = scheduler.review(state.cards[card.id], grade, Date.now());
    if (wasNew) state.daily.newStudied += 1;
    else state.daily.reviewsStudied += 1;
    state.daily.completed += 1;
    state.daily.grades[grade] += 1;
    session.results[grade] += 1;
    const today = dayKey();
    if (!state.studyDays.includes(today)) state.studyDays.push(today);
    session.index += 1;
    session.revealed = false;
    session.selected = null;
    if (session.index >= session.ids.length) session.completed = true;
    save();
    render();
  }

  function renderComplete() {
    const session = state.session;
    const total = session.ids.length;
    const successful = total - session.results.Again;
    const originLearn = session.origin === 'learn';
    app.innerHTML = `
      <section class="completion" aria-labelledby="complete-title">
        <div class="completion-mark" aria-hidden="true">✓</div>
        <p class="eyebrow">Session complete</p>
        <h1 id="complete-title">That’s progress.</h1>
        <p class="lead">You reviewed ${total} card${total === 1 ? '' : 's'}. Your next steps are scheduled.</p>
        <div class="stat-grid"><div class="stat"><strong>${successful}</strong><span>remembered</span></div><div class="stat"><strong>${session.results.Again}</strong><span>to revisit</span></div><div class="stat"><strong>${studyStreak()}</strong><span>day streak</span></div></div>
        <div class="card"><h2>Your grades</h2><div class="result-list">${grades.map(grade => `<div><span>${grade}</span><strong>${session.results[grade]}</strong></div>`).join('')}</div><p class="muted">Again returns in 10 minutes. Other answers schedule future reviews using your recall history.</p></div>
        <button class="primary" id="finish-session">${originLearn ? 'Back to lessons' : 'Back to Study'}<span aria-hidden="true"> →</span></button>
      </section>`;
    document.getElementById('finish-session').addEventListener('click', () => {
      state.session = null;
      state.route = originLearn ? 'learn' : 'study';
      save();
      render();
    });
  }

  function renderLearn() {
    app.innerHTML = `
      <section aria-labelledby="learn-title">
        <p class="eyebrow">Visual lessons</p>
        <h1 id="learn-title">Learn the curriculum</h1>
        <p class="lead">Open a module for a short lesson, then study its cards and quizzes.</p>
        <div class="lesson-list">${modules.map((module, index) => {
          const stats = moduleStats(module.id);
          const percent = stats.total ? Math.round(stats.learned / stats.total * 100) : 0;
          return `<details data-module="${module.id}" ${state.openModule === module.id ? 'open' : ''}><summary><span class="module-number">${String(index + 1).padStart(2, '0')}</span><span class="module-summary-copy"><strong>${escapeHTML(module.title)}</strong><span>${stats.learned}/${stats.total} learned${stats.due ? ` · ${stats.due} due` : ''}</span></span><span class="summary-arrow" aria-hidden="true">›</span></summary><div class="lesson-body"><p class="module-short">${escapeHTML(module.short)}</p>${diagram(module.diagram)}<ul class="lesson-points">${module.lesson.map(point => `<li>${escapeHTML(point)}</li>`).join('')}</ul><div class="progress-track" aria-label="${stats.learned} of ${stats.total} module cards learned"><span style="width:${percent}%"></span></div><p class="module-progress-copy">${stats.learned} of ${stats.total} learned · ${stats.mature} mature</p>${sourceLink(module.source)}<button type="button" class="primary module-study" data-study-module="${module.id}">Study this module<span aria-hidden="true"> →</span></button></div></details>`;
        }).join('')}</div>
        <p class="fine-print">Study aid only. Always follow current Hong Kong legislation and Transport Department guidance. Sources checked 26 December 2026.</p>
      </section>`;
    document.querySelectorAll('details[data-module]').forEach(details => details.addEventListener('toggle', () => {
      if (details.open) {
        state.openModule = details.dataset.module;
        document.querySelectorAll('details[data-module]').forEach(other => { if (other !== details) other.open = false; });
      } else if (state.openModule === details.dataset.module) delete state.openModule;
      save();
    }));
    document.querySelectorAll('[data-study-module]').forEach(button => button.addEventListener('click', () => startSession(button.dataset.studyModule)));
  }

  function renderMap() {
    const learned = cards.filter(card => isStudied(card.id)).length;
    const mature = cards.filter(card => state.cards[card.id] && state.cards[card.id].interval >= 21).length;
    const percent = cards.length ? Math.round(learned / cards.length * 100) : 0;
    app.innerHTML = `
      <section aria-labelledby="map-title">
        <p class="eyebrow">Your journey</p>
        <h1 id="map-title">Curriculum progress</h1>
        <div class="card overall-card"><div class="overall-number"><strong>${percent}%</strong><span>curriculum introduced</span></div><div class="progress-track large"><span style="width:${percent}%"></span></div><div class="overall-stats"><span><strong>${learned}</strong> learned</span><span><strong>${mature}</strong> mature</span><span><strong>${dueCards().length}</strong> due</span></div></div>
        <h2 class="section-heading">Module map</h2>
        <div class="module-map">${modules.map((module, index) => {
          const stats = moduleStats(module.id);
          const modulePercent = stats.total ? stats.learned / stats.total * 100 : 0;
          return `<button type="button" class="map-row" data-open-module="${module.id}"><span class="module-number">${String(index + 1).padStart(2, '0')}</span><span class="map-copy"><strong>${escapeHTML(module.title)}</strong><span class="progress-track"><span style="width:${modulePercent}%"></span></span></span><span class="map-count">${stats.learned}/${stats.total}<span aria-hidden="true"> ›</span></span></button>`;
        }).join('')}</div>
        <div class="card data-card"><h2>Your data</h2><p class="muted">Progress, session state and settings stay in this browser’s localStorage. No account or network is needed.</p><button type="button" class="secondary danger-button" id="reset-data">Reset all progress</button></div>
      </section>`;
    document.querySelectorAll('[data-open-module]').forEach(button => button.addEventListener('click', () => {
      state.openModule = button.dataset.openModule;
      state.route = 'learn';
      save();
      render();
      requestAnimationFrame(() => {
        const details = document.querySelector(`details[data-module="${state.openModule}"]`);
        if (details) details.scrollIntoView({ block: 'start' });
      });
    }));
    document.getElementById('reset-data').addEventListener('click', () => {
      if (!window.confirm('Reset every card, streak and setting on this device? This cannot be undone.')) return;
      state = defaults();
      save();
      showToast('Progress reset.');
      render();
    });
  }

  function navigate(route) {
    state.route = route;
    save();
    render();
  }

  document.querySelectorAll('.bottom-nav [data-route]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.route)));
  document.addEventListener('keydown', event => {
    if (state.route !== 'session' || !state.session || state.session.completed) return;
    const card = cardById.get(state.session.ids[state.session.index]);
    if (!state.session.revealed && card.type === 'quiz' && ['1', '2', '3'].includes(event.key)) {
      state.session.selected = Number(event.key) - 1;
      save();
      render();
    } else if (!state.session.revealed && (event.key === 'Enter' || event.key === ' ') && event.target === document.body) {
      event.preventDefault();
      const reveal = document.getElementById('reveal');
      if (reveal && !reveal.disabled) reveal.click();
    }
  });

  save();
  render();
}());
