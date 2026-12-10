'use strict';
/* ===== Écrans de l'application ===== */

const Views = {};
const daysToDeparture = () => keyToIndex(Store.settings.departure) - dayIndex();

/* ---------- Plan : 8 étapes réparties jusqu'au départ, puis 6 mois à Barcelone ---------- */
const MONTH = 30.44;   // jours
const NEW_PER_DAY = [5, 10, 15, 20, 30];   // choix du réglage « nouveaux mots par jour »
const Plan = {
  dep() { return keyToIndex(Store.settings.departure); },
  /** Premier jour de chacune des 8 étapes, puis le jour du départ. Les étapes se partagent le temps entre le début
      de la préparation et le départ : plus il est proche, plus elles sont courtes (au moins un jour chacune). */
  steps() {
    const dep = this.dep(), start = Math.min(keyToIndex(Store.planStart()), dep - PLAN.length);
    return Array.from({ length: PLAN.length + 1 }, (_, i) => start + Math.round(i * (dep - start) / PLAN.length));
  },
  /** Étape en cours : celle du calendrier (une étape avant le départ, puis un mois sur place).
      Quand elle est terminée, on passe à la suivante, même en avance (ahead) — jusqu'au plan sur place. */
  current() {
    const today = dayIndex(), dep = this.dep(), blocks = [...PLAN, ...PLAN2];
    let k;
    if (today < dep) {
      const steps = this.steps();
      k = 0;
      while (k < PLAN.length - 1 && steps[k + 1] <= today) k++;
    } else k = PLAN.length + Math.min(PLAN2.length - 1, Math.floor((today - dep) / MONTH));
    const onDate = k;
    while (k < blocks.length - 1 && this.items(blocks[k]).every(it => it.done)) k++;
    const phase = k < PLAN.length ? 1 : 2;
    return { phase, i: phase === 1 ? k : k - PLAN.length, block: blocks[k], ahead: k > onDate };
  },
  monthStart(i) { return this.dep() + Math.round(i * MONTH); },
  /** Rythme pour découvrir avant le départ tous les mots du plan d'avant le départ (null une fois parti). */
  pace() {
    const days = daysToDeparture();
    if (days <= 0) return null;
    const left = PLAN.flatMap(w => w.vocab).reduce((n, id) => { const s = Vocab.stats(Vocab.theme(id)); return n + s.total - s.seen; }, 0);
    return { days, left, perDay: Math.ceil(left / days) };
  },
  /** Éléments d'une étape, avec leur état « terminé » calculé une seule fois. */
  items(w) {
    return [
      ...w.vocab.map(id => ({ type: 'vocab', id })),
      ...w.grammar.map(id => ({ type: 'grammar', id })),
      ...w.dialogues.map(id => ({ type: 'dialogue', id })),
      ...(w.readings || []).map(id => ({ type: 'reading', id })),
    ].map(it => ({ ...it, done: this.isDone(it) }));
  },
  isDone(it) {
    if (it.type === 'vocab') return Vocab.stats(Vocab.theme(it.id)).done;
    if (it.type === 'grammar') return Store.lessonPassed(it.id);
    if (it.type === 'reading') return !!Store.state.readings[it.id];
    return !!Store.state.dialogues[it.id];
  },
  progress(items) { return items.length ? items.filter(i => i.done).length / items.length : 1; },
};

function planItemRow(it) {
  let icon, label, kind, href, extra = '';
  if (it.type === 'vocab') {
    const t = Vocab.theme(it.id), s = Vocab.stats(t);
    [icon, label, kind, href, extra] = [t.icon, t.title, 'Vocabulaire', `#/vocab/${t.id}`, `${s.seen}/${s.total} vus`];
  } else if (it.type === 'grammar') {
    const g = GRAMMAR_BY_ID.get(it.id), sc = Store.state.lessons[g.id];
    [icon, label, kind, href, extra] = [g.icon, g.title, 'Grammaire', `#/grammar/${g.id}`, sc != null ? `${sc} %` : ''];
  } else if (it.type === 'reading') {
    const r = READING_BY_ID.get(it.id);
    [icon, label, kind, href] = [r.icon, r.title, 'Lecture', `#/lectures/${r.id}`];
  } else {
    const d = DIALOGUE_BY_ID.get(it.id);
    [icon, label, kind, href] = [d.icon, d.title, 'Dialogue', `#/dialogues/${d.id}`];
  }
  return `<a class="todo ${it.done ? 'done' : ''}" href="${href}">
    <span class="todo-check">${it.done ? '✓' : ''}</span><span class="todo-icon">${icon}</span>
    <span class="todo-main"><span class="todo-kind">${it.late ? 'À finir · ' : ''}${kind}</span><span>${esc(label)}</span></span>
    <span class="muted small nowrap">${extra}</span></a>`;
}

/* ---------- Morceaux réutilisables ---------- */
function exampleHtml(w, cls = 'word-ex') {
  if (!w.ex) return '';
  return `<div class="${cls}">${esc(w.ex)} ${sayBtn(w.ex, w.lang, 'say-sm')}<div class="muted">${esc(w.exFr || '')}</div></div>`;
}
/** Ligne de mot. dot : pastille d'état de révision ; theme : lien vers le thème (résultats de recherche) ;
    actions : boutons en plus (modifier, supprimer). */
function wordRow(w, { dot = true, theme = false, actions = '' } = {}) {
  const st = dot ? SRS.status(w.id) : null;
  const t = theme ? Vocab.theme(w.theme) : null;
  return `<div class="word-row">
    ${st ? `<span class="dot dot-${st}" title="${STATUS_LABEL[st]}"></span>` : ''}
    <div class="word-main">
      <div class="word-es">${esc(w.es)} ${genderBadge(w)}</div>
      <div class="word-fr">${esc(w.fr)}</div>
      ${exampleHtml(w)}
      ${t ? `<a class="muted small" href="${t.href || `#/vocab/${t.id}`}">${t.icon} ${esc(t.title)}</a>` : ''}
    </div>
    ${actions}${sayBtn(w.es, w.lang)}
  </div>`;
}
/** Carte cliquable des grilles (thèmes, dialogues). */
function cardLink({ href, icon, title, level, meta, done = false, progress = null, extra = '' }) {
  return `<a class="theme-card ${done ? 'done' : ''}" href="${href}">
    <div class="theme-icon">${icon}</div>
    <div class="theme-body">
      <div class="theme-title">${esc(title)}</div>
      <div class="theme-meta">${levelBadge(level)}<span class="muted small">${meta}</span></div>
      ${progress != null ? progressBar(progress) : ''}${extra}
    </div></a>`;
}
/** Barres compréhension (reconnaître, en bleu) et expression (restituer, en violet) d'un thème. */
function skillBars(s) {
  const row = (icon, label, n, cls) => `<span title="${label}">${icon}</span>${progressBar(n / s.total, `bar-xs ${cls}`)}<small title="${label}">${n}</small>`;
  return `<div class="skill-bars">${row('👁️', 'Compréhension : mots reconnus', s.r, 'bar-r')}${row('🗣️', 'Expression : mots restitués', s.p, 'bar-p')}</div>`;
}
/* Filtre par niveau des grilles (vocabulaire, dialogues) : le choix est gardé pendant la visite */
const levelPick = {};
function levelChips(key, items) {
  const levels = [...new Set(items.map(x => x.level))].sort();
  return `<div class="chip-row level-chips" data-key="${key}">${[['', 'Tous'], ...levels.map(l => [l, l])].map(([l, label]) => {
    const n = l ? items.filter(x => x.level === l).length : items.length;
    return `<button class="chip" type="button" data-level="${l}">${label} <small>${n}</small></button>`;
  }).join('')}</div>`;
}
/** Les cartes de la grille doivent être dans le même ordre que `items`. */
function bindLevelChips(el, key, items, grid) {
  const apply = () => {
    const cur = levelPick[key] || '';
    [...grid.children].forEach((card, i) => { card.hidden = !!cur && items[i].level !== cur; });
    $$(`.level-chips[data-key="${key}"] .chip`, el).forEach(c => c.classList.toggle('on', c.dataset.level === cur));
  };
  $(`.level-chips[data-key="${key}"]`, el).addEventListener('click', e => {
    const c = e.target.closest('.chip');
    if (!c) return;
    levelPick[key] = c.dataset.level;
    apply();
  });
  apply();
}

function statTile(icon, value, label, ratio, href) {
  const tag = href ? `a href="${href}"` : 'div';
  return `<${tag} class="stat"><span class="stat-icon">${icon}</span><div><div class="stat-value">${value}</div><div class="stat-label">${label}</div>${ratio != null ? progressBar(ratio, 'bar-xs') : ''}</div></${href ? 'a' : 'div'}>`;
}
function pageHead(icon, title, sub, badge = '') {
  return `<header class="page-head">${icon ? `<div class="page-icon">${icon}</div>` : ''}<div>${badge}<h1>${title}</h1>${sub ? `<p class="muted">${sub}</p>` : ''}</div></header>`;
}
/** Écran centré de fin (séance terminée, rien à réviser, page introuvable). */
function endScreen(emoji, title, body, buttons) {
  return `<div class="session-end"><div class="big-emoji">${emoji}</div><h1>${title}</h1>${body}<div class="row center gap-s wrap">${buttons}</div></div>`;
}
/** Bouton « tout écouter » : lit dans l'ordre en surlignant l'élément lu ; un 2ᵉ clic arrête. */
function playButton(btn, idleLabel, getSteps, { block = 'nearest', gap } = {}) {
  let run = 0, nodes = [];
  const idle = () => {
    btn.dataset.playing = '';
    btn.textContent = idleLabel;
    nodes.forEach(n => n.classList.remove('speaking'));
  };
  btn.onclick = async () => {
    if (btn.dataset.playing) { run++; Speech.stop(); idle(); return; }
    const my = ++run;
    const steps = getSteps();
    nodes = steps.nodes;
    btn.dataset.playing = '1';
    btn.textContent = '■ Arrêter';
    await Speech.sequence(steps.items, {
      gap,
      onStep: (i, on) => {
        if (my !== run) return;   // une lecture plus récente a pris la main
        nodes[i].classList.toggle('speaking', on);
        if (on) nodes[i].scrollIntoView({ block, behavior: 'smooth' });
      },
    });
    if (my === run) idle();
  };
}
const HERO_ART = `<svg viewBox="0 0 120 120" aria-hidden="true">
  <circle cx="78" cy="40" r="22" fill="#f5a524"/>
  <path d="M0 74 Q15 66 30 74 T60 74 T90 74 T120 74 V120 H0Z" fill="#1f6fb2" opacity=".9"/>
  <path d="M0 86 Q15 78 30 86 T60 86 T90 86 T120 86 V120 H0Z" fill="#2b86cf"/>
  <path d="M36 70 L50 70 L46 76 L40 76 Z" fill="#fff"/><path d="M43 46 L43 70 L54 66 Z" fill="#fff"/><path d="M42 52 L42 69 L33 67 Z" fill="#fde6df"/>
</svg>`;

/* ================= ACCUEIL ================= */
Views.home = el => {
  const s = Store.settings;
  const days = daysToDeparture();
  const due = Vocab.dueIds().length;
  const sum = Vocab.summary();
  const today = Store.todayXp();
  const streak = Store.streak();
  const cur = Plan.current(), week = cur.block;
  const items = Plan.items(week);
  // Ce qui reste des étapes précédentes passe en premier (un thème laissé à 30/37, par exemple)
  // (au plus 2 s'il y a de quoi faire dans l'étape en cours, pour qu'elle reste visible)
  const now = items.filter(i => !i.done);
  const late = (cur.phase === 1 ? PLAN : PLAN2).slice(0, cur.i)
    .flatMap(w => Plan.items(w)).filter(i => !i.done).map(i => ({ ...i, late: true }));
  const pending = [...late.slice(0, Math.max(2, 4 - now.length)), ...now].slice(0, 4);
  const [pEs, pFr] = dailyPick(PHRASES);
  const tip = dailyPick(TIPS, 3);
  const h = new Date().getHours();
  const hello = h < 13 ? '¡Buenos días' : h < 21 ? '¡Buenas tardes' : '¡Buenas noches';
  const nextTheme = [...PLAN, ...PLAN2].flatMap(w => w.vocab).find(id => !Vocab.stats(Vocab.theme(id)).done) || 'bases';
  // Sur place : une mission par jour, tirée parmi celles qui restent
  const todo = MISSION_LIST.filter(m => !Store.state.missions[m.id]);
  const mission = days <= 0 && todo.length ? dailyPick(todo, 5) : null;
  const errs = Vocab.errors().length;
  const review = [
    ...(sum.seen >= 8 ? ['<a class="chip" href="#/study/qcm/review">✅ Quiz mélangé</a>', '<a class="chip" href="#/study/write/review">✍️ Écriture</a>', '<a class="chip" href="#/study/listen/review">🎧 Dictée</a>'] : []),
    ...(sum.seen >= 8 && Speech.canListen ? ['<a class="chip" href="#/study/speak/review">🎤 Prononciation</a>'] : []),
    ...(errs ? [`<a class="chip" href="#/erreurs">❌ Mes erreurs <small>${errs}</small></a>`] : []),
    '<a class="chip" href="#/chiffres">🔢 Chiffres à l’oreille</a>',
  ];
  // Test de niveau : proposé tant qu'il n'a jamais été fait, puis tous les deux mois
  const test = lastTest();
  const testDue = !test || dayIndex() - keyToIndex(test.day) >= 60;

  let title, sub;
  if (days > 1) { title = `J-${days} avant Barcelone`; sub = days > 14 ? `Encore ${spanLabel(days)} pour te préparer. ¡Vamos!` : 'Dernière ligne droite, tu vas y arriver !'; }
  else if (days === 1) { title = 'Départ demain ! 🎒'; sub = 'Une dernière révision avant de faire ta valise ?'; }
  else if (days === 0) { title = '¡Hoy es el gran día! ✈️'; sub = 'Bon voyage, et profite de chaque instant.'; }
  else { title = `Día ${1 - days} en Barcelona ☀️`; sub = 'Continue à pratiquer : chaque jour sur place compte double !'; }

  el.innerHTML = `
  <section class="hero">
    <div class="hero-text">
      <p class="hero-kicker">${hello}${s.name ? ', ' + esc(s.name) : ''}!</p>
      <h1>${title}</h1>
      <p>${sub}</p>
    </div>
    <div class="hero-art">${HERO_ART}</div>
  </section>

  <section class="stat-grid">
    ${statTile('🔥', streak, streak > 1 ? 'jours de suite' : 'jour de suite', null, '#/progress')}
    ${statTile('⭐', `${today}<small> / ${s.goal}</small>`, 'XP aujourd’hui', today / s.goal, '#/progress')}
    ${statTile('📚', sum.seen, 'mots vus', null, '#/progress')}
    ${statTile('🏆', sum.mastered, 'mots maîtrisés', null, '#/progress')}
  </section>

  <section class="card card-accent">
    <div class="row-between wrap gap-s">
      <div>
        <h2>🃏 Révisions du jour</h2>
        <p class="muted">${due ? `${due} carte${due > 1 ? 's' : ''} à revoir aujourd’hui. Quelques minutes suffisent !` : sum.seen ? 'Rien à réviser pour l’instant : apprends de nouveaux mots !' : 'Commence par apprendre tes premiers mots.'}</p>
      </div>
      ${due ? `<a class="btn btn-primary btn-lg" href="#/study/flash/review">Réviser</a>` : `<a class="btn btn-primary btn-lg" href="#/vocab/${nextTheme}">Apprendre</a>`}
    </div>
    <div class="chip-row">${review.join('')}</div>
  </section>

  ${mission ? `<section class="card mission-card">
    <div class="row-between wrap gap-s"><h2>🎯 Mission du jour</h2><a href="#/missions" class="link">Toutes les missions →</a></div>
    <p class="mission-text">${mission.icon} ${esc(mission.text)}</p>
    ${mission.phrase ? `<p class="phrase-es">${esc(mission.phrase)} ${sayBtn(mission.phrase)}</p>` : ''}
    <button class="btn btn-success" id="mission-done" type="button">C’est fait ! +10 XP</button>
  </section>` : ''}

  <section class="card">
    <div class="row-between wrap gap-s"><h2>${cur.phase === 1 ? `🗓️ Étape ${cur.i + 1}/${PLAN.length}` : `☀️ Mois ${cur.i + 1} à Barcelone`} · ${esc(week.title)}</h2><a href="#/plan" class="link">Tout le plan →</a></div>
    <p class="muted">${cur.ahead ? '<span class="badge badge-ahead">🚀 en avance</span> ' : ''}${week.goal}</p>
    ${progressBar(Plan.progress(items))}
    <div class="todo-list">${pending.length ? pending.map(planItemRow).join('')
      : `<p class="center">✅ ${cur.phase === 1 ? 'Étape terminée' : 'Mois terminé'}, bravo ! Avance dans le plan, révise ou relève une mission.</p>`}</div>
  </section>

  ${testDue ? `<section class="card">
    <div class="row-between wrap gap-s">
      <div><h2>🎓 Test de niveau</h2>
        <p class="muted">${test ? `Ton dernier test date du ${formatDay(keyToIndex(test.day))} (${test.level || 'débutant'}) : refais-le pour mesurer tes progrès.` : 'Où en es-tu, de A1 à B2 ? Une dizaine de minutes pour le savoir, et à refaire en juin.'}</p></div>
      <a class="btn btn-ghost" href="#/test">Faire le test</a>
    </div>
  </section>` : ''}

  <div class="grid-2">
    <section class="card">
      <h3>💬 Phrase du jour</h3>
      <p class="phrase-es">${esc(pEs)} ${sayBtn(pEs)}</p>
      <p class="muted">${esc(pFr)}</p>
    </section>
    <section class="card">
      <div class="row-between gap-s"><h3>☀️ Le savais-tu ?</h3><a href="#/culture" class="link">Culture →</a></div>
      <p>${tip}</p>
    </section>
  </div>

  <section class="tiles">
    <a class="tile" href="#/vocab"><span>📚</span>Vocabulaire<small>${ALL_WORDS.length} mots</small></a>
    <a class="tile" href="#/grammar"><span>📖</span>Grammaire<small>${GRAMMAR.length} leçons</small></a>
    <a class="tile" href="#/conj"><span>🔁</span>Conjugaison<small>${VERBS.length} verbes</small></a>
    <a class="tile" href="#/dialogues"><span>💬</span>Dialogues<small>${DIALOGUES.length} situations</small></a>
    <a class="tile" href="#/lectures"><span>📰</span>Lectures<small>${READINGS.length} textes</small></a>
    <a class="tile" href="#/culture"><span>🎭</span>Culture<small>espagnole</small></a>
    <a class="tile" href="#/culture/barcelone"><span>🏙️</span>Sorties<small>à Barcelone</small></a>
    <a class="tile" href="#/missions"><span>🎯</span>Missions<small>${MISSION_LIST.length} défis</small></a>
    <a class="tile" href="#/vocab/catalan"><span>🟨</span>Catalan<small>de survie</small></a>
    <a class="tile" href="#/plan"><span>🗓️</span>Mon plan<small>avant & sur place</small></a>
    <a class="tile" href="#/progress"><span>📈</span>Progrès<small>tes stats</small></a>
    <a class="tile" href="#/carnet"><span>📓</span>Mon carnet<small>mots, fiche, journal</small></a>
  </section>`;

  const md = $('#mission-done', el);
  if (md) md.onclick = () => { completeMission(mission.id); route(); };
};
function completeMission(id) {
  Store.state.missions[id] = true;
  Store.save();
  Store.addXp(10);
  toast('¡Misión cumplida! +10 XP', 'ok');
}

/* ================= VOCABULAIRE ================= */
let searchIndex = null;   // [mot, texte replié espagnol + français], construit à la première recherche

Views.vocab = el => {
  searchIndex = null;   // « Mes mots » ont pu changer depuis la dernière visite
  const mine = Vocab.mineWords().length, errs = Vocab.errors().length;
  el.innerHTML = `
  ${pageHead('', '📚 Vocabulaire', `${ALL_WORDS.length} mots et expressions classés par situations de ta vie à Barcelone.`)}
  <div class="search"><input id="q" type="search" placeholder="🔎 Chercher un mot en français ou en espagnol…" autocomplete="off"></div>
  <div id="results"></div>
  <div id="browse">
  <div class="chip-row tool-row">
    <a class="chip" href="#/carnet">📝 Mes mots <small>${mine}</small></a>
    <a class="chip" href="#/erreurs">❌ Mes erreurs <small>${errs}</small></a>
    <a class="chip" href="#/chiffres">🔢 Chiffres à l’oreille</a>
  </div>
  ${levelChips('vocab', VOCAB)}
  <div class="legend muted small"><span><i class="bar-key"></i> vus en cartes mémoire</span><span><i class="bar-key bar-r"></i> 👁️ compréhension (reconnaître)</span><span><i class="bar-key bar-p"></i> 🗣️ expression (restituer)</span></div>
  <div class="theme-grid" id="grid">${VOCAB.map(t => {
    const s = Vocab.stats(t);
    return cardLink({ href: `#/vocab/${t.id}`, icon: t.icon, title: t.title, level: t.level, done: s.done,
      meta: `${s.seen}/${s.total} vus`, progress: s.seen / s.total, extra: skillBars(s) });
  }).join('')}</div></div>`;
  const q = $('#q', el), res = $('#results', el), grid = $('#browse', el);
  bindLevelChips(el, 'vocab', VOCAB, $('#grid', el));
  q.addEventListener('input', () => {
    const v = fold(q.value);
    if (v.length < 2) { res.innerHTML = ''; grid.hidden = false; return; }
    searchIndex ||= Vocab.allWords().map(w => [w, fold(w.es) + '\n' + fold(w.fr)]);
    const hits = [];
    for (const [w, text] of searchIndex) {
      if (text.includes(v) && hits.push(w) === 60) break;
    }
    grid.hidden = true;
    res.innerHTML = hits.length ? `<div class="card word-list">${hits.map(w => wordRow(w, { theme: true })).join('')}</div>` : '<p class="muted center">Aucun résultat.</p>';
  });
};

/* Un thème se travaille en deux parties : les mots (et courtes expressions), puis les phrases complètes.
   Le choix est gardé pendant la visite. */
let themePart = 'mots';
const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;
/** Clé du meilleur score de dictée d'un thème : ses mots, ou ses phrases. */
const dicteeKey = (t, phrases) => (phrases ? `${t.id}:phrases` : t.id);

/** Le cœur d'une page de thème (aussi « Mes mots ») : cartes mémoire, mots ou phrases, exercices, liste.
    row : affichage d'un mot de la liste ; rerender : réaffiche la page (changement mots / phrases). */
function themeStudy(t, { row = w => wordRow(w), rerender }) {
  const s = Vocab.stats(t);
  const due = Vocab.dueIds(t.id).length;
  const lang = t.words[0].lang;
  const nWords = Vocab.part(t.words, 'mots').length, nPhrases = t.words.length - nWords;
  // Partie affichée : celle choisie, sauf si le thème n'en a pas (que des phrases, ou aucune)
  const part = !nPhrases ? 'mots' : !nWords ? 'phrases' : themePart, isPh = part === 'phrases';
  const words = Vocab.part(t.words, part), ps = Vocab.count(words);
  const the = isPh ? 'la phrase' : 'le mot';
  const dict = Store.state.dictee[dicteeKey(t, isPh)];
  const mode = (m, icon, title, sub, cls = '') => `<a class="mode-card ${cls}" href="#/study/${m}/${t.id}${m !== 'flash' && isPh ? '?phrases' : ''}"><span class="mode-icon">${icon}</span><span><b>${title}</b><br><span class="muted small">${sub}</span></span></a>`;
  const newCount = Math.min(Vocab.newWords(t).length, Store.newQuota());
  const skill = (icon, title, sub, n, modes, cls) => `<section class="card skill-card">
      <div class="row-between gap-s"><h2>${icon} ${title}</h2><span class="skill-count">${n}<small> / ${ps.total}</small></span></div>
      ${progressBar(n / ps.total, `bar-xs ${cls}`)}
      <p class="muted small">${sub}</p>
      <div class="mode-grid">${modes.join('')}</div>
    </section>`;
  const partChip = (p, icon, label, n) => `<button class="chip ${p === part ? 'on' : ''}" type="button" data-part="${p}">${icon} ${label} <small>${n}</small></button>`;

  return {
    summary: `${[nWords && plural(nWords, 'mot'), nPhrases && plural(nPhrases, 'phrase')].filter(Boolean).join(' et ')} · ${s.seen} vus · ${s.mastered} maîtrisés`,
    html: `
  ${progressBar(s.seen / s.total, 'bar-lg')}
  ${mode('flash', '🃏', 'Cartes mémoire', `${newCount} nouveau${newCount > 1 ? 'x' : ''} · ${due} à revoir — mots et phrases, pour apprendre et réviser dans les deux sens`, 'main')}
  ${nWords && nPhrases ? `<div class="chip-row level-chips" id="parts">${partChip('mots', '📚', 'Mots', nWords)}${partChip('phrases', '💬', 'Phrases', nPhrases)}</div>` : ''}
  <div class="skill-grid">
    ${skill('👁️', 'Reconnaître', `Comprendre ${isPh ? 'une phrase' : 'un mot'} que tu lis ou que tu entends.`, ps.r, [
      mode('qcm', '✅', 'QCM', 'Choisis la bonne traduction'),
      mode('listen', '🎧', 'Dictée', dict != null ? `Meilleur score : <b>${dict} %</b>` : `Écris ${the} que tu entends`),
    ], 'bar-r')}
    ${skill('🗣️', 'Restituer', isPh ? 'Écrire et dire la phrase en entier, à partir du français.' : `Retrouver le mot ${langName(lang)} tout seul, à l’écrit et à l’oral.`, ps.p, [
      mode('write', '✍️', 'Écriture', `Écris ${the} en ${langName(lang)}`),
      ...(Speech.canListen ? [mode('speak', '🎤', 'Prononciation', `Dis ${the} à voix haute`)] : []),
    ], 'bar-p')}
  </div>
  <p class="muted small">${isPh ? 'Une phrase' : 'Un mot'} compte comme reconnu${isPh ? 'e' : ''} ou restitué${isPh ? 'e' : ''} quand ta dernière réponse était juste. Les cartes mémoire comptent aussi : espagnol → français pour reconnaître, français → espagnol pour restituer.</p>
  <div class="row-between"><h2>Liste des ${isPh ? 'phrases' : 'mots'}</h2><button class="btn btn-ghost btn-sm" id="playall">▶ Tout écouter</button></div>
  <div class="legend muted small"><span><i class="dot dot-new"></i> nouveau</span><span><i class="dot dot-learning"></i> en cours</span><span><i class="dot dot-due"></i> à revoir</span><span><i class="dot dot-mastered"></i> maîtrisé</span></div>
  <div class="card word-list" id="theme-words">${words.map(row).join('')}</div>`,
    bind(el) {
      const chips = $('#parts', el);
      if (chips) chips.onclick = e => {
        const c = e.target.closest('[data-part]');
        if (!c || c.dataset.part === part) return;
        themePart = c.dataset.part;
        Speech.stop();
        rerender();
      };
      playButton($('#playall', el), '▶ Tout écouter', () => ({
        items: words.map(w => ({ text: w.es, lang: w.lang })),
        nodes: $$('#theme-words .word-row', el),
      }));
    },
  };
}

Views.theme = (el, id) => {
  if (id === MINE) return Views.mine(el);
  const t = Vocab.theme(id);
  if (!t) return Views.notFound(el);
  const body = themeStudy(t, { rerender: () => Views.theme(el, id) });
  el.innerHTML = `
  <a class="back" href="#/vocab">← Vocabulaire</a>
  ${pageHead(t.icon, esc(t.title), t.note || body.summary, levelBadge(t.level))}
  ${id === 'numeros' ? '<p class="tip">🔢 Pour comprendre les prix, les heures et les numéros de téléphone dits à toute vitesse : <a class="link" href="#/chiffres">Chiffres à l’oreille →</a></p>' : ''}
  ${body.html}`;
  body.bind(el);
};

Views.study = (el, mode, id, query) => {
  if (!['flash', 'qcm', 'write', 'listen', 'speak'].includes(mode)) return Views.notFound(el);
  // review = révisions toutes thématiques ; hard = les mots qui résistent (page Progrès) ; errors = mes erreurs récentes
  const special = ['review', 'hard', 'errors'].includes(id);
  const theme = special ? null : Vocab.theme(id);
  if (!special && !theme) return Views.notFound(el);
  const back = { review: '#/', hard: '#/progress', errors: '#/erreurs', [MINE]: '#/carnet' }[id] || `#/vocab/${id}`;
  const moreHref = theme && `#/study/flash/${theme.id}?more`;   // nouveaux mots au-delà de la limite du jour
  const isPh = query.has('phrases');
  let items, pool = theme ? theme.words : Vocab.allWords();

  if (id === 'hard' || id === 'errors') {
    items = shuffle(id === 'hard' ? Vocab.hard(15) : Vocab.errors().slice(0, 20));
    if (!items.length) {
      el.innerHTML = endScreen('👏', id === 'hard' ? 'Aucun mot difficile' : 'Aucune erreur à corriger', '<p class="muted">Les mots où tu te trompes apparaîtront ici pour que tu les retravailles.</p>',
        `<a class="btn btn-primary btn-lg" href="${back}">Retour</a>`);
      return;
    }
  } else if (mode === 'flash') {
    const due = shuffle(Vocab.dueIds(theme && theme.id).map(i => Vocab.word(i))).slice(0, 150);
    const newWords = theme ? Vocab.newWords(theme) : [];
    items = [...due, ...newWords.slice(0, query.has('more') ? NEW_BATCH : Store.newQuota())];
    if (!items.length) {
      const msg = !theme ? 'Aucune carte à réviser pour le moment. Reviens demain, ou apprends de nouveaux mots.'
        : newWords.length ? `Tu as atteint ta limite de ${Store.settings.newPerDay} nouveaux mots pour aujourd’hui. Tu peux continuer si tu as la forme !`
        : 'Tu as vu tous les mots de ce thème et aucune révision n’est due.';
      el.innerHTML = endScreen('🎉', 'Tout est à jour !', `<p class="muted">${msg}</p>`,
        `${theme && newWords.length ? `<a class="btn btn-primary btn-lg" href="${moreHref}">Apprendre ${Math.min(NEW_BATCH, newWords.length)} mot${newWords.length > 1 ? 's' : ''} de plus</a>` : ''}
        ${theme ? `<a class="btn btn-ghost btn-lg" href="#/study/qcm/${theme.id}">Faire un QCM</a>` : `<a class="btn btn-primary btn-lg" href="#/vocab">Choisir un thème</a>`}
        <a class="btn btn-ghost btn-lg" href="${back}">Retour</a>`);
      return;
    }
  } else if (!theme) {
    const seen = pool.filter(w => !SRS.isNew(w.id));
    items = sample(seen.length >= 4 ? seen : Vocab.theme('bases').words, 15);
  } else {
    // QCM, écrire, écouter, dire : les mots ou les phrases du thème (« ?phrases »),
    // d'abord ceux déjà appris (au QCM, un mot jamais vu se devine au hasard)
    const part = Vocab.part(theme.words, isPh ? 'phrases' : 'mots');
    pool = part.length ? part : theme.words;
    items = [...shuffle(pool.filter(w => !SRS.isNew(w.id))), ...shuffle(pool.filter(w => SRS.isNew(w.id)))].slice(0, 12);
  }
  runSession(el, { mode, items, back, theme, moreHref, pool, scoreKey: theme && dicteeKey(theme, isPh) });
};

/* ================= GRAMMAIRE ================= */
Views.grammar = el => {
  const done = GRAMMAR.filter(g => Store.lessonPassed(g.id)).length;
  el.innerHTML = `
  ${pageHead('', '📖 Grammaire', `${GRAMMAR.length} leçons courtes de A1 à B2, avec exercices corrigés. ${done} validée${done > 1 ? 's' : ''}.`)}
  <div class="lesson-list">${GRAMMAR.map((g, i) => {
    const sc = Store.state.lessons[g.id];
    const ok = Store.lessonPassed(g.id);
    return `<a class="lesson-card ${ok ? 'done' : ''}" href="#/grammar/${g.id}">
      <span class="lesson-num">${ok ? '✓' : i + 1}</span>
      <span class="lesson-icon">${g.icon}</span>
      <span class="lesson-main"><b>${esc(g.title)}</b><span class="muted small">${g.summary}</span></span>
      <span class="lesson-side">${levelBadge(g.level)}${sc != null ? `<span class="score ${ok ? 'ok' : ''}">${sc} %</span>` : ''}</span>
    </a>`;
  }).join('')}</div>`;
};

Views.lesson = (el, id) => {
  const i = GRAMMAR.findIndex(g => g.id === id);
  if (i < 0) return Views.notFound(el);
  const g = GRAMMAR[i], prev = GRAMMAR[i - 1], nxt = GRAMMAR[i + 1];
  const best = Store.state.lessons[g.id];
  // Exercices : { q, opts, right } (choix) ou { q, answers } (à compléter)
  const prepared = g.ex.map(([q, a, right]) => (Array.isArray(a) ? { q, opts: a, right } : { q, answers: a.split('|') }));
  let exs = shuffle(prepared);

  el.innerHTML = `
  <a class="back" href="#/grammar">← Grammaire</a>
  ${pageHead(g.icon, esc(g.title), g.summary, levelBadge(g.level))}
  <article class="card lesson-body">${g.html}</article>
  <section class="card" id="ex-card">
    <div class="row-between wrap"><h2>✏️ Exercices</h2>${best != null ? `<span class="score ${Store.lessonPassed(g.id) ? 'ok' : ''}">Meilleur score : ${best} %</span>` : ''}</div>
    <p class="muted small">Complète, puis « Vérifier ». Entrée = question suivante. Les accents comptent !</p>
    <ol class="exercises" id="exs"></ol>
    <div class="sticky-acc">${accentBar()}</div>
    <div class="row gap-s wrap"><button class="btn btn-primary btn-lg" id="check">Vérifier mes réponses</button><button class="btn btn-ghost btn-lg" id="retry" hidden>Recommencer</button></div>
    <div id="ex-result"></div>
  </section>
  <nav class="pager">${prev ? `<a class="btn btn-ghost" href="#/grammar/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}${nxt ? `<a class="btn btn-ghost" href="#/grammar/${nxt.id}">${esc(nxt.title)} →</a>` : ''}</nav>`;

  const list = $('#exs', el), check = $('#check', el), retry = $('#retry', el), result = $('#ex-result', el);

  function render() {
    list.innerHTML = exs.map(e => {
      if (e.opts) {
        return `<li class="ex"><div class="ex-q">${esc(e.q)}</div>
          <div class="ex-opts">${e.opts.map((o, j) => `<button type="button" class="ex-opt" data-j="${j}">${esc(o)}</button>`).join('')}</div><div class="ex-fb"></div></li>`;
      }
      const blank = e.q.includes('___');
      const style = blank ? `width:${Math.max(5, ...e.answers.map(a => a.length + 2))}ch` : 'width:100%;max-width:30rem';
      const input = answerInput(`class="ex-input" style="${style}" aria-label="Réponse"`);
      return `<li class="ex"><div class="ex-q">${blank ? esc(e.q).replace('___', input) : `${esc(e.q)}<br>${input}`}</div><div class="ex-fb"></div></li>`;
    }).join('');
    $$('.ex-opt', list).forEach(b => {
      b.onclick = () => { $$('.ex-opt', b.parentNode).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); };
    });
    const inputs = $$('.ex-input', list);
    inputs.forEach((inp, n) => {
      inp.addEventListener('keydown', ev => {
        if (ev.key !== 'Enter') return;
        ev.preventDefault();
        (inputs[n + 1] || check).focus();
      });
    });
  }

  check.onclick = () => {
    let ok = 0;
    exs.forEach((e, k) => {
      const li = list.children[k];
      let good;
      if (e.opts) {
        const btns = $$('.ex-opt', li);
        const chosen = btns.findIndex(b => b.classList.contains('sel'));
        good = chosen === e.right;
        revealChoice(btns, j => j === e.right, chosen);
      } else {
        const inp = $('.ex-input', li);
        const res = checkAnswer(inp.value, e.answers, { strict: true });
        good = res.ok;
        inp.disabled = true;
        inp.classList.add(good ? 'correct' : 'wrong');
        if (!good) {
          const hint = answerHint(res), sol = e.answers[0];
          $('.ex-fb', li).innerHTML = `→ <b>${esc(sol)}</b>${hint ? ` <span class="muted">(${hint})</span>` : ''} ${sayBtn(sol, 'es', 'say-sm')}`;
        }
      }
      li.classList.add(good ? 'is-ok' : 'is-ko');
      if (good) ok++;
    });
    const pct = Math.round(ok / exs.length * 100);
    const wasPassed = Store.lessonPassed(g.id);
    Store.saveBest('lessons', g.id, pct);
    const passed = pct >= LESSON_PASS;
    const xp = ok * 2 + (passed && !wasPassed ? 20 : 0);
    Store.addXp(xp);
    result.innerHTML = feedbackBox(passed,
      pct === 100 ? '¡Perfecto! Sans faute 🎉' : passed ? '¡Muy bien! Leçon validée ✓' : 'Encore un petit effort !',
      `${ok}/${exs.length} bonnes réponses (${pct} %) · +${xp} XP${passed ? '' : ` — il faut ${LESSON_PASS} % pour valider la leçon.`}`,
      passed && nxt ? `<a class="btn btn-success" href="#/grammar/${nxt.id}">Leçon suivante →</a>` : '');
    check.hidden = true;
    retry.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  retry.onclick = () => {
    exs = shuffle(prepared);
    render();
    result.innerHTML = '';
    check.hidden = false;
    retry.hidden = true;
    $('#ex-card', el).scrollIntoView({ behavior: 'smooth' });
  };
  render();
};

/* ================= CONJUGAISON ================= */
const GROUPS = [['irr', 'Irréguliers'], ['sc', 'À diphtongue (e→ie, o→ue, e→i)'], ['reg', 'Réguliers']];
const groupBadge = g => `<span class="badge grp-${g}">${{ irr: 'irrégulier', sc: 'diphtongue', reg: 'régulier' }[g]}</span>`;

Views.conj = (el, tab, arg) => {
  el.innerHTML = `
  ${pageHead('', '🔁 Conjugaison', `${VERBS.length} verbes essentiels, ${TENSES.length} temps, avec « vosotros » comme en Espagne.`)}
  <div class="tabs"><a class="tab ${tab !== 'drill' ? 'active' : ''}" href="#/conj/table/${arg && tab !== 'drill' ? encodeURIComponent(arg) : ''}">📋 Tableaux</a><a class="tab ${tab === 'drill' ? 'active' : ''}" href="#/conj/drill">🎯 Entraînement</a></div>
  <div id="conj-body"></div>`;
  const body = $('#conj-body', el);
  if (tab === 'drill') conjDrill(body); else conjTable(body, arg || 'ser');
};

function conjTable(body, inf) {
  const v = VERBS.find(x => x.inf === inf) || VERBS[0];
  const opts = GROUPS.map(([g, label]) => `<optgroup label="${label}">${VERBS.filter(x => x.g === g).map(x => `<option value="${x.inf}" ${x === v ? 'selected' : ''}>${x.inf} — ${esc(x.fr)}</option>`).join('')}</optgroup>`).join('');
  body.innerHTML = `
  <div class="card verb-head">
    <label class="verb-select">Choisis un verbe <select id="verb">${opts}</select></label>
    <div class="verb-title"><h2>${v.inf} ${sayBtn(v.inf)}</h2><span class="muted">${esc(v.fr)}</span> ${groupBadge(v.g)}</div>
    <div class="verb-meta"><span>Participe : <b>${Conj.part(v)}</b> ${sayBtn(Conj.part(v), 'es', 'say-sm')}</span><span>Gérondif : <b>${Conj.ger(v)}</b> ${sayBtn(Conj.ger(v), 'es', 'say-sm')}</span></div>
    <p class="muted small">Les formes <span class="irr-mark">en couleur</span> sont irrégulières. Clique sur une ligne pour l'écouter.</p>
  </div>
  <div class="tense-grid">${TENSES.map(t => {
    const f = Conj.forms(v, t.id), reg = Conj.regular(v, t.id);
    return `<div class="card tense-card"><h3>${t.es}</h3><p class="muted small">${t.fr}</p>
      <table class="conj-tbl">${Conj.persons(t).map(i => `<tr data-say="${esc(Conj.say(t, i, f[i]))}">
        <td class="pron">${Conj.label(t, i)}</td><td class="form ${f[i] !== reg[i] ? 'irr-mark' : ''}">${f[i]}</td><td class="spk">🔊</td></tr>`).join('')}</table></div>`;
  }).join('')}</div>`;
  $('#verb', body).onchange = e => { location.hash = '#/conj/table/' + encodeURIComponent(e.target.value); };
}

function conjDrill(body) {
  const s = Store.settings;
  let tenses = (s.conjTenses || []).filter(t => TENSES.some(x => x.id === t));
  if (!tenses.length) tenses = ['pres'];
  let group = s.conjGroup || 'all';
  let score = 0, count = 0, streak = 0, best = 0;
  const scoreHtml = () => `<span title="Bonnes réponses">✅ ${score}/${count}</span><span title="Série">🔥 ${streak}</span><span class="muted small">record : ${best}</span>`;

  body.innerHTML = `
  <div class="card drill-opts">
    <div class="muted small">Temps à travailler (plusieurs choix possibles) :</div>
    <div class="chip-row" id="tchips">${TENSES.map(t => `<button class="chip ${tenses.includes(t.id) ? 'on' : ''}" data-t="${t.id}">${t.es}</button>`).join('')}</div>
    <div class="muted small">Verbes :</div>
    <div class="chip-row" id="gchips">${[['all', 'Tous'], ['irr', 'Irréguliers'], ['sc', 'Diphtongues'], ['reg', 'Réguliers']].map(([k, l]) => `<button class="chip ${group === k ? 'on' : ''}" data-g="${k}">${l}</button>`).join('')}</div>
  </div>
  <div class="card drill-card" id="drill"></div>`;
  const drill = $('#drill', body);

  $$('#tchips .chip', body).forEach(c => {
    c.onclick = () => {
      const t = c.dataset.t;
      if (tenses.includes(t)) { if (tenses.length > 1) tenses = tenses.filter(x => x !== t); }
      else tenses.push(t);
      $$('#tchips .chip', body).forEach(x => x.classList.toggle('on', tenses.includes(x.dataset.t)));
      Store.set('conjTenses', tenses.slice());
      ask();
    };
  });
  $$('#gchips .chip', body).forEach(c => {
    c.onclick = () => {
      group = c.dataset.g;
      $$('#gchips .chip', body).forEach(x => x.classList.toggle('on', x === c));
      Store.set('conjGroup', group);
      ask();
    };
  });

  function ask() {
    const v = pick(VERBS.filter(x => group === 'all' || x.g === group));
    const t = pick(TENSES.filter(x => tenses.includes(x.id)));
    const p = pick(Conj.persons(t));
    const answer = Conj.forms(v, t.id)[p];
    const pron = t.labels ? t.labels[p] : pick(PRON_CHOICES[p]);
    drill.innerHTML = `
      <div class="drill-score">${scoreHtml()}</div>
      <div class="drill-verb">${v.inf} <span class="muted">(${esc(v.fr)})</span></div>
      <div class="drill-tense">${t.es} <span class="muted small">· ${t.fr}</span></div>
      <form id="df" class="drill-form" autocomplete="off">
        <span class="drill-pron">${t.prefix || ''}${pron}</span>
        ${answerInput('id="da" placeholder="…" aria-label="Ta réponse"')}
        <button class="btn btn-primary">OK</button>
      </form>
      ${accentBar()}
      <div id="dfb"></div>`;
    const inp = $('#da', drill), form = $('#df', drill);
    setTimeout(() => inp.focus(), 50);
    let answered = false;
    form.onsubmit = e => {
      e.preventDefault();
      if (answered) return ask();
      if (!inp.value.trim()) return;
      answered = true;
      const res = checkAnswer(inp.value, answer, { strict: true });
      count++;
      if (res.ok) { score++; streak++; best = Math.max(best, streak); Store.addXp(2); } else streak = 0;
      inp.readOnly = true;
      inp.classList.add(res.ok ? 'correct' : 'wrong');
      $('button', form).textContent = 'Suivant →';
      Speech.speak(Conj.say(t, p, answer, pron));
      const hint = answerHint(res);
      $('#dfb', drill).innerHTML = feedbackBox(res.ok,
        res.ok ? pick(PRAISE) : hint ? `Presque ! ${hint}` : 'Pas tout à fait…',
        `${res.ok ? '' : `Réponse : <b>${esc(answer)}</b> · `}<a href="#/conj/table/${encodeURIComponent(v.inf)}" class="link">voir le tableau de ${v.inf}</a>`,
        '<span class="muted small">Entrée pour continuer</span>');
      $('.drill-score', drill).innerHTML = scoreHtml();
    };
  }
  ask();
}

/* ================= DIALOGUES ================= */
Views.dialogues = el => {
  el.innerHTML = `
  ${pageHead('', '💬 Dialogues', 'Des situations réelles de ta future vie à Barcelone. Écoute, lis, puis joue un des rôles.')}
  ${practiceCard('all', 'Entraîne-toi avec les phrases de tous les dialogues')}
  ${levelChips('dialogues', DIALOGUES)}
  <div class="theme-grid" id="dgrid">${DIALOGUES.map(d => {
    const done = !!Store.state.dialogues[d.id];
    return cardLink({ href: `#/dialogues/${d.id}`, icon: d.icon, title: d.title, level: d.level, done, meta: done ? '✓ terminé' : d.lines.length + ' répliques' });
  }).join('')}</div>`;
  bindLevelChips(el, 'dialogues', DIALOGUES, $('#dgrid', el));
};

Views.dialogue = (el, id) => {
  const d = DIALOGUE_BY_ID.get(id);
  if (!d) return Views.notFound(el);
  let showFr = false, role = null, step = 0, renderNo = 0;

  el.innerHTML = `
  <a class="back" href="#/dialogues">← Dialogues</a>
  ${pageHead(d.icon, esc(d.title), d.context, levelBadge(d.level))}
  <div class="toolbar">
    <button class="btn btn-primary" id="playall">▶ Écouter tout</button>
    <button class="btn btn-ghost" id="trans">👁 Traduction</button>
    <span class="toolbar-sep"></span>
    <span class="muted small">🎭 Jouer le rôle de :</span>
    <button class="btn btn-ghost" data-role="A">${esc(d.roles.A)}</button>
    <button class="btn btn-ghost" data-role="B">${esc(d.roles.B)}</button>
  </div>
  <div class="chat" id="chat"></div>
  <div id="rp"></div>
  <section class="card"><h2>🔑 Vocabulaire clé</h2><div class="word-list">${d.vocab.map(([es, fr]) => wordRow({ es, fr, lang: 'es' }, { dot: false })).join('')}</div></section>
  <section class="card"><h2>🧠 As-tu bien compris ?</h2><div id="quiz"></div></section>
  ${practiceCard(d.id, 'Retravaille les phrases de ce dialogue')}`;

  const chat = $('#chat', el), rp = $('#rp', el);
  const markDone = () => {
    if (Store.state.dialogues[d.id]) return;
    Store.state.dialogues[d.id] = true;
    Store.addXp(15);
    toast('Dialogue terminé ! +15 XP', 'ok');
  };
  const say = l => Speech.speak(l.es, d.voice[l.s]);
  const bubble = (l, mine) => `<div class="bubble ${mine ? 'me' : ''}">
      <div class="bubble-name">${esc(d.roles[l.s])}</div>
      <div class="bubble-es">${esc(l.es)} ${sayBtn(l.es)}</div>
      <div class="bubble-fr" ${showFr ? '' : 'hidden'}>${esc(l.fr)}</div></div>`;

  function renderAll() {
    chat.innerHTML = d.lines.map(l => bubble(l, l.s === d.me)).join('');
    rp.innerHTML = '';
  }

  function renderRole() {
    const r = ++renderNo;
    const html = d.lines.slice(0, step).map(l => bubble(l, l.s === role));
    if (step < d.lines.length) {
      const l = d.lines[step];
      if (l.s === role) {
        html.push(`<div class="bubble me prompt-bubble"><div class="bubble-name">À toi ! Dis en espagnol :</div><div class="bubble-fr">${esc(l.fr)}</div><div id="rp-heard" class="muted small"></div></div>`);
        rp.innerHTML = `<div class="rp-actions">${Speech.canListen ? '<button class="btn btn-primary" id="rp-mic">🎤 Je le dis</button>' : ''}<button class="btn ${Speech.canListen ? 'btn-ghost' : 'btn-primary'}" id="rp-reveal">👀 Voir la réponse</button><button class="btn btn-ghost" id="rp-quit">Quitter le jeu de rôle</button></div>`;
      } else {
        html.push(bubble(l, false));
        rp.innerHTML = `<div class="rp-actions"><button class="btn btn-primary" id="rp-next">Suivant ▶</button><button class="btn btn-ghost" id="rp-quit">Quitter le jeu de rôle</button></div>`;
        say(l);
      }
    } else {
      html.push(`<div class="rp-end">🎉 <b>¡Muy bien!</b> Tu as joué tout le dialogue.</div>`);
      rp.innerHTML = `<div class="rp-actions"><button class="btn btn-primary" id="rp-again">Rejouer</button><button class="btn btn-ghost" id="rp-swap">Jouer l’autre rôle</button><button class="btn btn-ghost" id="rp-quit">Revenir au dialogue</button></div>`;
      markDone();
    }
    chat.innerHTML = html.join('');
    if (chat.lastElementChild) chat.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const on = (sel, fn) => { const b = $(sel, rp); if (b) b.onclick = fn; };
    on('#rp-next', () => { step++; renderRole(); });
    on('#rp-reveal', () => { say(d.lines[step]); step++; renderRole(); });
    on('#rp-quit', () => { role = null; Speech.stop(); renderAll(); });
    on('#rp-again', () => { step = 0; renderRole(); });
    on('#rp-swap', () => { role = role === 'A' ? 'B' : 'A'; step = 0; renderRole(); });
    on('#rp-mic', async () => {
      const line = d.lines[step], heard = $('#rp-heard', chat);
      const alts = await Speech.capture($('#rp-mic', rp), heard);
      if (!alts || r !== renderNo) return;   // on a avancé pendant l'écoute
      const pct = Math.round(Math.max(...alts.map(a => similarity(a, line.es))) * 100);
      heard.innerHTML += ` — <b>${pct} %</b> ${pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '🔁'}`;
      if (pct >= 50) Store.addXp(2);
      $('#rp-reveal', rp).textContent = pct >= 80 ? 'Continuer ▶' : '👀 Voir la réponse';
    });
  }

  $('#trans', el).onclick = () => {
    showFr = !showFr;
    $('#trans', el).classList.toggle('on', showFr);
    $$('.bubble:not(.prompt-bubble) .bubble-fr', chat).forEach(x => { x.hidden = !showFr; });
  };
  $$('[data-role]', el).forEach(b => {
    b.onclick = () => { Speech.stop(); role = b.dataset.role; step = 0; renderRole(); chat.scrollIntoView({ behavior: 'smooth' }); };
  });
  playButton($('#playall', el), '▶ Écouter tout', () => {
    if (role) { role = null; renderAll(); }
    return { items: d.lines.map(l => ({ text: l.es, ...d.voice[l.s] })), nodes: $$('.bubble', chat) };
  }, { block: 'center', gap: 400 });

  quizBlock($('#quiz', el), d.quiz, 'Réécoute le dialogue avec la traduction pour vérifier.', good => {
    if (good >= Math.ceil(d.quiz.length / 2)) markDone();
  });
  renderAll();
};

/** Quiz de compréhension à choix multiples (dialogues, lectures). onDone(bonnes réponses) à la fin. */
function quizBlock(box, quiz, retryHint, onDone) {
  let answered = 0, good = 0;
  box.innerHTML = quiz.map((q, k) => {
    const order = shuffle(q[1].map((o, j) => j));
    return `<div class="quiz-q" data-k="${k}"><p><b>${k + 1}.</b> ${esc(q[0])}</p><div class="ex-opts">${order.map(j => `<button type="button" class="ex-opt" data-j="${j}">${esc(q[1][j])}</button>`).join('')}</div></div>`;
  }).join('');
  $$('.quiz-q', box).forEach(qb => {
    const q = quiz[+qb.dataset.k];
    const btns = $$('.ex-opt', qb);
    btns.forEach((b, chosen) => {
      b.onclick = () => {
        const ok = +b.dataset.j === q[2];
        revealChoice(btns, k => +btns[k].dataset.j === q[2], chosen);
        answered++;
        if (ok) { good++; Store.addXp(3); }
        if (answered === quiz.length) {
          box.insertAdjacentHTML('beforeend', feedbackBox(good === answered, `${good}/${answered} bonnes réponses`, good < answered ? retryHint : ''));
          onDone(good);
        }
      };
    });
  });
}

/** Clé du meilleur score de dictée de phrases (src = id d'un dialogue, ou « all »). */
const phraseKey = src => `ph:${src}`;
/** Encadré vers les exercices de phrases (src = id d'un dialogue, ou « all »). */
function practiceCard(src, title) {
  const best = Store.state.dictee[phraseKey(src)];
  return `<section class="card card-accent"><div class="row-between wrap gap-s">
    <div><h2>🧩 ${title}</h2><p class="muted small">Remets les mots dans l’ordre, ou écris ce que tu entends : idéal pour la grammaire et l’oreille.</p></div>
    <div class="chip-row no-mt"><a class="chip" href="#/phrases/build/${src}">🧩 Construire des phrases</a><a class="chip" href="#/phrases/dictee/${src}">🎧 Dictée de phrases${best != null ? ` <small>· ${best} %</small>` : ''}</a></div>
  </div></section>`;
}

/* ================= PHRASES (construire, dictée) ================= */
Views.phrases = (el, mode, src) => {
  const d = src === 'all' ? null : DIALOGUE_BY_ID.get(src);
  if (!['build', 'dictee'].includes(mode) || (src !== 'all' && !d)) return Views.notFound(el);
  const fromDialogue = x => x.lines.map((l, k) => ({ id: `d:${x.id}:${k}`, es: l.es, fr: l.fr }));
  const pool = d ? fromDialogue(d) : [
    ...DIALOGUES.flatMap(fromDialogue),
    ...PHRASES.map(([es, fr], k) => ({ id: `p:${k}`, es, fr })),
    ...ALL_WORDS.filter(w => w.ex && w.exFr && w.lang === 'es').map(w => ({ id: `x:${w.id}`, es: w.ex, fr: w.exFr })),
  ];
  // Ni trop court (trop facile), ni trop long (fastidieux à reconstruire)
  const max = mode === 'build' ? 12 : 16;
  const fit = s => { const n = s.split(/\s+/).length; return n >= 3 && n <= max; };
  const items = sample(pool.filter(p => fit(p.es)), d ? 8 : 12).map(p => ({ ...p, lang: 'es', sentence: true }));
  runSession(el, { mode, items, back: d ? `#/dialogues/${d.id}` : '#/dialogues', scoreKey: phraseKey(src), pool: [] });
};

/* ================= LECTURES ================= */
Views.lectures = el => {
  const read = Store.state.readings;
  const done = READINGS.filter(r => read[r.id]).length;
  el.innerHTML = `
  ${pageHead('', '📰 Lectures', `Des textes courts sur Barcelone et la vie en Espagne, du A2 au B2 : lecture à voix haute, traduction, vocabulaire et quiz. ${done}/${READINGS.length} lu${done > 1 ? 's' : ''}.`)}
  <div class="theme-grid">${READINGS.map(r => cardLink({ href: `#/lectures/${r.id}`, icon: r.icon, title: r.title, level: r.level,
    done: !!read[r.id], meta: read[r.id] ? '✓ lu' : esc(r.fr) })).join('')}</div>`;
};

Views.lecture = (el, id) => {
  const i = READINGS.findIndex(r => r.id === id);
  if (i < 0) return Views.notFound(el);
  const r = READINGS[i], prev = READINGS[i - 1], nxt = READINGS[i + 1];
  let showFr = false;
  // Chaque phrase est cliquable (écoute) et sert d'étape à la lecture complète
  const para = ([es, fr]) => `<div class="read-p">
    <p class="read-es">${splitSentences(es).map(s => `<span class="read-s" data-say="${esc(s)}" title="Écouter cette phrase">${esc(s)}</span>`).join(' ')}</p>
    <p class="read-fr" hidden>${esc(fr)}</p></div>`;

  el.innerHTML = `
  <a class="back" href="#/lectures">← Lectures</a>
  ${pageHead(r.icon, esc(r.title), esc(r.fr), levelBadge(r.level))}
  <div class="toolbar">
    <button class="btn btn-primary" id="playall">▶ Écouter tout</button>
    <button class="btn btn-ghost" id="trans">👁 Traduction</button>
    <span class="muted small">Clique sur une phrase pour l’écouter.</span>
  </div>
  <article class="card reading">${r.paras.map(para).join('')}</article>
  <section class="card"><h2>🔑 Vocabulaire du texte</h2><div class="word-list">${r.gloss.map(([es, fr]) => wordRow({ es, fr, lang: 'es' }, { dot: false })).join('')}</div></section>
  <section class="card"><h2>🧠 As-tu bien compris ?</h2><div id="quiz"></div></section>
  <nav class="pager">${prev ? `<a class="btn btn-ghost" href="#/lectures/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}${nxt ? `<a class="btn btn-ghost" href="#/lectures/${nxt.id}">${esc(nxt.title)} →</a>` : ''}</nav>`;

  $('#trans', el).onclick = () => {
    showFr = !showFr;
    $('#trans', el).classList.toggle('on', showFr);
    $$('.read-fr', el).forEach(x => { x.hidden = !showFr; });
  };
  playButton($('#playall', el), '▶ Écouter tout', () => {
    const nodes = $$('.read-s', el);
    return { items: nodes.map(n => ({ text: n.dataset.say })), nodes };
  }, { block: 'center', gap: 250 });
  quizBlock($('#quiz', el), r.quiz, 'Relis le texte avec la traduction pour vérifier.', good => {
    if (good < Math.ceil(r.quiz.length / 2) || Store.state.readings[r.id]) return;
    Store.state.readings[r.id] = true;
    Store.addXp(15);
    toast('Lecture terminée ! +15 XP', 'ok');
  });
};

/* ================= CULTURE & SORTIES ================= */
/** Onglets d'une rubrique : [clé, libellé, adresse] ; cur = clé de la page affichée. */
const tabChips = (tabs, cur) => `<div class="chip-row level-chips">${tabs
  .map(([k, label, href]) => `<a class="chip ${k === cur ? 'on' : ''}" href="${href}"${k === cur ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</div>`;
const cultureTabs = cur => tabChips([['culture', '🎭 Culture espagnole', '#/culture'], ['barcelone', '🏙️ Que faire à Barcelone', '#/culture/barcelone']], cur);

Views.culture = el => {
  const fiche = f => `<details class="card fiche">
    <summary><span class="fiche-icon">${f.icon}</span><span class="fiche-title"><b>${esc(f.title)}</b><span class="muted small" lang="es">${esc(f.es)}</span></span></summary>
    <div class="fiche-body">${f.paras.map(p => `<p>${p}</p>`).join('')}
      <h3>🔑 Mots utiles</h3>
      <div class="word-list flush">${f.words.map(([es, fr]) => wordRow({ es, fr, lang: 'es' }, { dot: false })).join('')}</div>
      ${f.link ? `<a class="btn btn-ghost btn-sm" href="${f.link[0]}">${esc(f.link[1])} →</a>` : ''}
    </div></details>`;
  el.innerHTML = `
  ${pageHead('', '🎭 Culture espagnole', 'Comprendre le pays avant d’y vivre : habitudes, fêtes, arts et histoire, avec les mots pour en parler. Touche une fiche pour l’ouvrir.')}
  ${cultureTabs('culture')}
  ${CULTURE.map(g => `<h2 class="phase-title">${g.icon} ${esc(g.title)}</h2><div class="fiche-grid">${g.items.map(fiche).join('')}</div>`).join('')}
  <section class="card quiz-card"><h2>🧠 Petit quiz culture</h2><div id="quiz"></div></section>`;
  quizBlock($('#quiz', el), CULTURE_QUIZ, 'Relis les fiches pour vérifier.', () => {});
};

const PRICE_LABEL = { free: 'Gratuit', mix: 'En partie gratuit', paid: 'Payant' };
let placeFilter = '';   // catégorie, « free » (gratuit) ou « todo » (pas encore fait) ; gardé pendant la visite

Views.barcelone = el => {
  const now = new Date(), year = now.getFullYear();
  const month = year === AGENDA_YEAR ? now.getMonth() + 1 : 0;
  // Mois ouvert : le mois en cours ; avant le séjour, janvier
  const open = month || (year < AGENDA_YEAR ? 1 : 0);
  const isDone = id => !!Store.state.places[id];
  const place = (p, cat) => `<article class="card place" data-id="${p.id}" data-cat="${cat}" data-price="${p.price}">
    <label class="place-head"><input type="checkbox" data-p="${p.id}" ${isDone(p.id) ? 'checked' : ''}><span class="place-icon">${p.icon}</span><b class="place-name">${esc(p.name)}</b></label>
    <p>${esc(p.text)}</p>
    ${p.phrase ? `<p class="place-phrase"><span lang="es">${esc(p.phrase)}</span> ${sayBtn(p.phrase, 'es', 'say-sm')}<span class="muted small">${esc(p.fr)}</span></p>` : ''}
    <div class="row-between gap-s"><span class="badge price-${p.price}">${PRICE_LABEL[p.price]}</span>
      <a class="link small" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.map)}" target="_blank" rel="noopener noreferrer">📍 Carte</a></div>
  </article>`;
  const chip = (k, label, n) => `<button class="chip" type="button" data-f="${k}">${label}${n != null ? ` <small>${n}</small>` : ''}</button>`;

  el.innerHTML = `
  ${pageHead('', '🏙️ Que faire à Barcelone', `${PLACE_LIST.length} idées de sorties, des grands monuments aux escapades. Coche ce que tu as fait : <b id="pl-count"></b>.`)}
  ${cultureTabs('barcelone')}
  <div id="pl-bar"></div>
  <section class="card"><h2>📅 Agenda de ton séjour (${AGENDA_YEAR})</h2>
    ${AGENDA.map(m => `<details class="agenda" ${m.month === open ? 'open' : ''}><summary>${m.title}${m.month === month ? ' <span class="badge badge-ahead">ce mois-ci</span>' : ''}</summary>
      <ul class="agenda-list">${m.items.map(([d, t]) => `<li><b class="agenda-date">${d}</b><span>${t}</span></li>`).join('')}</ul></details>`).join('')}
  </section>
  <section class="card"><h2>💶 Petits budgets</h2><ul class="budget">${BUDGET_TIPS.map(t => `<li>${t}</li>`).join('')}</ul></section>
  <div class="chip-row level-chips" id="pl-filter">${chip('', 'Tout', PLACE_LIST.length)}${PLACES.map(g => chip(g.id, `${g.icon} ${g.title}`, g.items.length)).join('')}${chip('free', '🆓 Gratuit ou en partie')}${chip('todo', '⬜ Pas encore fait')}</div>
  ${PLACES.map(g => `<section class="place-group"><h2 class="phase-title">${g.icon} ${esc(g.title)}</h2><div class="place-grid">${g.items.map(p => place(p, g.id)).join('')}</div></section>`).join('')}
  <p class="muted center" id="pl-none" hidden>Rien ici : tu as tout fait, bravo ! 🎉</p>
  <p class="muted small center">Horaires, prix et dates changent : vérifie toujours sur le site officiel avant d’y aller. Pour pratiquer sur place, relève aussi les <a href="#/missions" class="link">missions</a>.</p>`;

  const shown = c => !placeFilter || (placeFilter === 'free' ? c.dataset.price !== 'paid' : placeFilter === 'todo' ? !isDone(c.dataset.id) : c.dataset.cat === placeFilter);
  const refresh = () => {
    const done = PLACE_LIST.filter(p => isDone(p.id)).length;
    $('#pl-count', el).textContent = `${done}/${PLACE_LIST.length}`;
    $('#pl-bar', el).innerHTML = progressBar(done / PLACE_LIST.length, 'bar-lg');
    $$('#pl-filter .chip', el).forEach(c => c.classList.toggle('on', c.dataset.f === placeFilter));
    $$('.place', el).forEach(c => { c.hidden = !shown(c); c.classList.toggle('done', isDone(c.dataset.id)); });
    $$('.place-group', el).forEach(g => { g.hidden = !$('.place:not([hidden])', g); });
    $('#pl-none', el).hidden = !!$('.place:not([hidden])', el);
  };
  $('#pl-filter', el).onclick = e => {
    const c = e.target.closest('[data-f]');
    if (c) { placeFilter = c.dataset.f; refresh(); }
  };
  $$('[data-p]', el).forEach(cb => {
    cb.onchange = () => {
      if (cb.checked) Store.state.places[cb.dataset.p] = true;
      else delete Store.state.places[cb.dataset.p];
      Store.save();
      refresh();
    };
  });
  refresh();
};

/* ================= MISSIONS ================= */
Views.missions = el => {
  const st = Store.state.missions;
  const done = MISSION_LIST.filter(m => st[m.id]).length;
  el.innerHTML = `
  ${pageHead('', '🎯 Missions sur place', `De vrais défis à relever dans ta vie à Barcelone : c’est en parlant qu’on progresse le plus ! Coche une mission quand tu l’as réussie (+10 XP). ${done}/${MISSION_LIST.length} accomplie${done > 1 ? 's' : ''}.`)}
  ${progressBar(done / MISSION_LIST.length, 'bar-lg')}
  ${MISSIONS.map(g => `<section class="card">
    <h2>${g.icon} ${esc(g.title)} <span class="muted small">${g.items.filter(([id]) => st[id]).length}/${g.items.length}</span></h2>
    <div class="mission-list">${g.items.map(([id, icon, text, phrase]) => `<div class="mission ${st[id] ? 'done' : ''}">
      <label><input type="checkbox" data-m="${id}" ${st[id] ? 'checked' : ''}><span class="mission-icon">${icon}</span>
        <span class="mission-main"><span class="mission-label">${esc(text)}</span>${phrase ? `<span class="mission-phrase">${esc(phrase)}</span>` : ''}</span></label>
      ${phrase ? sayBtn(phrase, 'es', 'say-sm') : ''}
    </div>`).join('')}</div></section>`).join('')}`;

  $$('[data-m]', el).forEach(cb => {
    cb.onchange = () => {
      if (cb.checked) completeMission(cb.dataset.m);
      else { delete Store.state.missions[cb.dataset.m]; Store.save(); }
      const y = window.scrollY;
      route();
      window.scrollTo(0, y);
    };
  });
};

/* ================= PLAN ================= */
/** « 5 jours », « 3 semaines »… */
function spanLabel(days) {
  return days < 14 ? `${days} jour${days > 1 ? 's' : ''}` : `${Math.round(days / 7)} semaines`;
}
/** Encadré « ton rythme » : combien de nouveaux mots par jour pour tout voir avant le départ. */
function paceCard() {
  const pace = Plan.pace();
  if (!pace || !pace.left) return '';
  const cur = Store.settings.newPerDay, top = NEW_PER_DAY.at(-1);
  const fit = NEW_PER_DAY.find(n => n >= pace.perDay) || top;
  const later = 'garde les derniers thèmes pour tes premières semaines sur place.';
  let advice, btn = '';
  if (pace.perDay <= cur) advice = `Avec ton réglage actuel (<b>${cur} par jour</b>), tu les auras tous vus à temps 👍`;
  else {
    advice = `Ton réglage actuel est de ${cur} par jour.`;
    if (pace.perDay > top) advice += ` Tu n’auras pas le temps de tout voir : ${fit > cur ? `passe à ${fit} par jour, et ` : ''}${later}`;
    else if (pace.perDay > 20) advice += ` C’est un rythme soutenu : si c’est trop, ${later}`;
    if (fit > cur) btn = `<button class="btn btn-primary" id="pace-set" data-n="${fit}" type="button">Passer à ${fit} nouveaux mots par jour</button>`;
  }
  return `<section class="card card-accent">
    <h2>⏱️ Ton rythme</h2>
    <p>Il reste <b>${pace.left} mots</b> à découvrir dans les thèmes d’avant le départ, et <b>${spanLabel(pace.days)}</b> : compte environ <b>${pace.perDay} nouveaux mots par jour</b>. ${advice}</p>
    ${btn}
  </section>`;
}

Views.plan = el => {
  const cur = Plan.current(), steps = Plan.steps(), start = steps[0], dep = Plan.dep();
  const block = (w, i, phase, num, from, to) => {
    const items = Plan.items(w), p = Plan.progress(items), now = cur.phase === phase && cur.i === i;
    const dates = to > from ? `${formatDay(from)} → ${formatDay(to)}` : formatDay(from);
    return `<section class="card week ${now ? 'current' : ''} ${p === 1 ? 'complete' : ''}">
      <div class="row-between wrap gap-s"><h2><span class="week-num">${num}</span> ${esc(w.title)} ${p === 1 ? '✅' : ''}</h2>
      <span class="muted small">${now ? `<b class="now">${cur.ahead ? 'en avance 🚀' : phase === 1 ? 'en cours' : 'ce mois-ci'}</b> · ` : ''}${dates}${phase === 1 ? ` (${spanLabel(to - from + 1)})` : ''}</span></div>
      <p class="muted">${w.goal}</p>${progressBar(p)}
      <div class="todo-list">${items.map(planItemRow).join('')}</div></section>`;
  };
  el.innerHTML = `
  ${pageHead('', '🗓️ Mon plan', `Avant le départ (le ${formatDay(dep, { weekday: 'long', day: 'numeric', month: 'long' })}), ${PLAN.length} étapes pour poser les bases, réparties sur les ${spanLabel(dep - start)} entre le ${formatDay(start)} et ton départ (environ ${spanLabel(steps[1] - start)} chacune). Puis, à Barcelone, 6 mois pour passer du B1 au B2. Avance à ton rythme : l’ordre n’est qu’une suggestion.`)}
  ${paceCard()}
  <h2 class="phase-title">✈️ Avant le départ</h2>
  ${PLAN.map((w, i) => block(w, i, 1, `Étape ${i + 1}`, steps[i], steps[i + 1] - 1)).join('')}
  <h2 class="phase-title">☀️ À Barcelone</h2>
  <p class="muted">Sur place, complète le plan avec les <a href="#/missions" class="link">missions</a> : de vrais défis à relever dans la vie de tous les jours.</p>
  ${PLAN2.map((w, i) => block(w, i, 2, `Mois ${i + 1}`, Plan.monthStart(i), Plan.monthStart(i + 1) - 1)).join('')}
  <p class="muted small center">Un thème de vocabulaire est validé quand tu as appris tous ses mots en cartes mémoire, une leçon à partir de ${LESSON_PASS} %, un dialogue ou une lecture quand tu as réussi son quiz. Les étapes s’adaptent à ta date de départ : tu peux la changer dans les <a href="#/settings" class="link">réglages</a>.</p>`;
  const ps = $('#pace-set', el);
  if (ps) ps.onclick = () => {
    Store.set('newPerDay', +ps.dataset.n);
    toast(`C’est noté : ${ps.dataset.n} nouveaux mots par jour`, 'ok');
    route();
  };
};

/* ================= PROGRÈS ================= */
function bestStreak(xp) {
  const days = Object.keys(xp).filter(k => xp[k] > 0).map(keyToIndex).sort((a, b) => a - b);
  let best = 0, cur = 0;
  days.forEach((d, i) => { cur = i && d === days[i - 1] + 1 ? cur + 1 : 1; best = Math.max(best, cur); });
  return best;
}

Views.progress = el => {
  const s = Store.state, goal = Store.settings.goal, today = dayIndex();
  // XP des 28 derniers jours
  const days = Array.from({ length: 28 }, (_, k) => today - 27 + k);
  const vals = days.map(i => s.xp[indexToKey(i)] || 0);
  const top = Math.max(goal, ...vals);
  const studied = Object.values(s.xp).filter(v => v > 0).length;
  // État des mots
  const order = ['mastered', 'learning', 'due', 'new'];
  const counts = { new: 0, learning: 0, due: 0, mastered: 0 };
  const all = Vocab.allWords();   // avec « Mes mots »
  for (const w of all) counts[SRS.status(w.id, today)]++;
  // Révisions des 7 prochains jours (le retard compte pour aujourd'hui)
  const forecast = Array(7).fill(0);
  for (const [id, c] of Object.entries(s.cards)) {
    const d = Math.max(0, c.due - today);
    if (d < 7 && Vocab.word(id)) forecast[d]++;
  }
  const fTop = Math.max(1, ...forecast);
  const lessons = GRAMMAR.filter(g => Store.lessonPassed(g.id)).length;
  const dials = DIALOGUES.filter(d => s.dialogues[d.id]).length;
  const reads = READINGS.filter(r => s.readings[r.id]).length;
  const missions = MISSION_LIST.filter(m => s.missions[m.id]).length;
  const hard = Vocab.hard(12), errs = Vocab.errors().length;
  const mine = Vocab.mineTheme(), journal = Object.keys(s.journal).length;
  const tests = Object.entries(s.tests).sort(([a], [b]) => (a < b ? 1 : -1));
  const dayLabel = d => (d === 0 ? 'auj.' : d === 1 ? 'dem.' : formatDay(today + d, { weekday: 'short' }));
  // Reconnaître / restituer, pour les mots et pour les phrases
  const kinds = [['📚 Mots', 'mots'], ['💬 Phrases', 'phrases']].map(([label, p]) => [label, Vocab.count(Vocab.part(all, p))]);
  // Meilleurs scores de dictée : mots et phrases de chaque thème, puis phrases de tous les dialogues, puis de chaque dialogue
  const dictRows = [
    ...VOCAB.flatMap(t => [
      [`${t.icon} ${esc(t.title)}`, s.dictee[dicteeKey(t, false)], `#/vocab/${t.id}`],
      [`${t.icon} ${esc(t.title)} · phrases`, s.dictee[dicteeKey(t, true)], `#/vocab/${t.id}`],
    ]),
    [`${mine.icon} ${mine.title}`, s.dictee[dicteeKey(mine, false)], mine.href],
    [`${mine.icon} ${mine.title} · phrases`, s.dictee[dicteeKey(mine, true)], mine.href],
    ['🧩 Phrases de tous les dialogues', s.dictee[phraseKey('all')], '#/dialogues'],
    ...DIALOGUES.map(d => [`${d.icon} Phrases · ${esc(d.title)}`, s.dictee[phraseKey(d.id)], `#/dialogues/${d.id}`]),
  ].filter(r => r[1] != null);
  const dictAvg = dictRows.length ? Math.round(dictRows.reduce((a, r) => a + r[1], 0) / dictRows.length) : 0;

  el.innerHTML = `
  ${pageHead('', '📈 Mes progrès', 'Ton travail jour après jour, les révisions qui t’attendent et les mots qui te résistent.')}
  <section class="stat-grid">
    ${statTile('⭐', Store.totalXp(), 'XP au total')}
    ${statTile('🔥', Store.streak(), 'jours de suite')}
    ${statTile('🏅', bestStreak(s.xp), 'meilleure série')}
    ${statTile('📆', studied, studied > 1 ? 'jours de travail' : 'jour de travail')}
  </section>

  <section class="card">
    <div class="row-between wrap gap-s"><h2>⭐ XP des 4 dernières semaines</h2><span class="muted small"><i class="goal-key"></i> objectif : ${goal} XP par jour</span></div>
    <div class="chart" style="--goal:${(goal / top * 100).toFixed(1)}%" role="img" aria-label="XP gagnés chaque jour sur 28 jours">
      ${days.map((i, k) => `<div class="col ${vals[k] >= goal ? 'hit' : ''} ${i === today ? 'today' : ''}" title="${formatDay(i, { weekday: 'long', day: 'numeric', month: 'long' })} : ${vals[k]} XP"><span style="height:${(vals[k] / top * 100).toFixed(1)}%"></span></div>`).join('')}
    </div>
    <div class="chart-axis muted small"><span>${formatDay(days[0])}</span><span>${formatDay(days[14])}</span><span>aujourd’hui</span></div>
  </section>

  <div class="grid-2">
    <section class="card">
      <h2>📚 Tes ${all.length} mots</h2>
      <div class="stack" role="img" aria-label="Répartition des mots par état">${order.map(k => (counts[k] ? `<span class="dot-${k}" style="flex:${counts[k]}" title="${STATUS_LABEL[k]} : ${counts[k]}"></span>` : '')).join('')}</div>
      <div class="legend muted small">${order.map(k => `<span><i class="dot dot-${k}"></i> ${STATUS_LABEL[k].toLowerCase()} : <b>${counts[k]}</b></span>`).join('')}</div>
      <table class="tbl skill-tbl"><thead><tr><th></th><th>👁️ Reconnus</th><th>🗣️ Restitués</th></tr></thead>
        <tbody>${kinds.map(([label, c]) => `<tr><td>${label}</td><td><b>${c.r}</b> / ${c.total}</td><td><b>${c.p}</b> / ${c.total}</td></tr>`).join('')}</tbody></table>
      <p class="muted small">Reconnaître : lire et entendre (QCM, dictée). Restituer : écrire et dire (écriture, prononciation).</p>
      <div class="kv"><span>📖 Leçons validées</span><b>${lessons} / ${GRAMMAR.length}</b></div>${progressBar(lessons / GRAMMAR.length, 'bar-xs')}
      <div class="kv"><span>💬 Dialogues terminés</span><b>${dials} / ${DIALOGUES.length}</b></div>${progressBar(dials / DIALOGUES.length, 'bar-xs')}
      <div class="kv"><span>📰 Lectures lues</span><b>${reads} / ${READINGS.length}</b></div>${progressBar(reads / READINGS.length, 'bar-xs')}
      <div class="kv"><span>🎯 Missions accomplies</span><b>${missions} / ${MISSION_LIST.length}</b></div>${progressBar(missions / MISSION_LIST.length, 'bar-xs')}
      <div class="kv"><a class="link" href="#/carnet">📝 Mots ajoutés par toi</a><b>${mine.words.length}</b></div>
      <div class="kv"><a class="link" href="#/carnet/journal">📔 Pages de journal</a><b>${journal}</b></div>
    </section>
    <section class="card">
      <h2>🗓️ Révisions à venir</h2>
      <div class="forecast">${forecast.map((n, d) => `<div class="fore-col"><b>${n}</b><div class="fore-bar"><span style="height:${(n / fTop * 100).toFixed(1)}%"></span></div><span class="muted small">${dayLabel(d)}</span></div>`).join('')}</div>
      <p class="muted small">Nombre de cartes à revoir chaque jour si tu fais tes révisions.</p>
      ${forecast[0] ? `<a class="btn btn-primary" href="#/study/flash/review">Réviser maintenant (${forecast[0]})</a>` : ''}
    </section>
  </div>

  <section class="card">
    <div class="row-between wrap gap-s"><h2>🧗 Les mots qui te résistent</h2>
      ${hard.length ? `<div class="chip-row no-mt"><a class="chip" href="#/study/write/hard">✍️ Les écrire</a><a class="chip" href="#/study/qcm/hard">✅ QCM</a><a class="chip" href="#/study/listen/hard">🎧 Dictée</a></div>` : ''}</div>
    ${hard.length ? `<div class="word-list flush">${hard.map(w => wordRow(w, { theme: true })).join('')}</div>`
      : '<p class="muted">Aucun pour l’instant 👏 Les mots où tu te trompes apparaîtront ici.</p>'}
    <p class="small"><a class="link" href="#/erreurs">❌ Revoir mes erreurs des 30 derniers jours (${errs}) →</a></p>
  </section>

  <section class="card">
    <div class="row-between wrap gap-s"><h2>🎓 Test de niveau</h2><a class="link" href="#/test">${tests.length ? 'Refaire le test →' : 'Faire le test →'}</a></div>
    ${tests.length ? tests.slice(0, 3).map(([k, p]) => testRow(k, p)).join('')
      : '<p class="muted">Pas encore de test. Fais-le avant de partir, puis refais-le en juin : tu verras ton niveau monter, de A1 à B2.</p>'}
  </section>

  <section class="card">
    <div class="row-between wrap gap-s"><h2>🎧 Tes dictées</h2>${dictRows.length ? `<span class="muted small">moyenne : <b>${dictAvg} %</b></span>` : ''}</div>
    ${dictRows.length ? `<p class="muted small">Ton meilleur score dans chaque dictée (mots d’un thème, ou phrases des dialogues).</p>
      <div class="dict-list">${dictRows.map(([label, pct, href]) => `<a class="dict-row" href="${href}"><span>${label}</span><b>${pct} %</b>${progressBar(pct / 100, 'bar-xs')}</a>`).join('')}</div>`
      : '<p class="muted">Fais une dictée dans un thème de vocabulaire (🎧) ou avec les phrases des dialogues : ton score apparaîtra ici.</p>'}
  </section>`;
};

/* ================= RÉGLAGES ================= */
const mergeMessage = ch => {
  const parts = [];
  if (ch.cards) parts.push(`${ch.cards} mot${ch.cards > 1 ? 's' : ''}`);
  if (ch.lessons) parts.push(`${ch.lessons} leçon${ch.lessons > 1 ? 's' : ''}`);
  if (ch.dialogues) parts.push(`${ch.dialogues} dialogue${ch.dialogues > 1 ? 's' : ''}`);
  if (ch.readings) parts.push(`${ch.readings} lecture${ch.readings > 1 ? 's' : ''}`);
  if (ch.missions) parts.push(`${ch.missions} mission${ch.missions > 1 ? 's' : ''}`);
  if (ch.places) parts.push(`${ch.places} sortie${ch.places > 1 ? 's' : ''}`);
  if (ch.dictee) parts.push(`${ch.dictee} score${ch.dictee > 1 ? 's' : ''} de dictée`);
  if (ch.mine) parts.push(`${ch.mine} mot${ch.mine > 1 ? 's' : ''} perso`);
  if (ch.journal) parts.push(`${ch.journal} page${ch.journal > 1 ? 's' : ''} de journal`);
  if (ch.tests) parts.push(`${ch.tests} test${ch.tests > 1 ? 's' : ''} de niveau`);
  return parts.length ? `Fusion réussie ✓ Mis à jour : ${parts.join(', ')}` : 'Fusion réussie ✓ tu étais déjà à jour';
};
Views.settings = el => {
  const s = Store.settings;
  const voices = Speech.esVoices();
  const opt = (v, label, cur) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${label}</option>`;
  el.innerHTML = `
  ${pageHead('', '⚙️ Réglages', '')}
  <section class="card form">
    <h2>Toi & ton voyage</h2>
    <label>Ton prénom <input type="text" data-k="name" value="${esc(s.name)}" placeholder="(facultatif)" maxlength="30"></label>
    <label>Date de départ pour Barcelone <input type="date" data-k="departure" value="${s.departure}"></label>
    <label>Début de ta préparation <input type="date" data-k="planStart" value="${Store.planStart()}"></label>
    <p class="muted small">Les ${PLAN.length} étapes de <a href="#/plan" class="link">Mon plan</a> d’avant le départ se répartissent entre ces deux dates : si tu avances ou repousses ton départ, elles s’adaptent.</p>
  </section>
  <section class="card form">
    <h2>Apprentissage</h2>
    <label>Objectif quotidien <select data-k="goal" data-num>${opt(20, '20 XP · tranquille', s.goal)}${opt(50, '50 XP · régulier', s.goal)}${opt(100, '100 XP · motivé', s.goal)}${opt(150, '150 XP · intensif', s.goal)}</select></label>
    <label>Nouveaux mots par jour <select data-k="newPerDay" data-num>${NEW_PER_DAY.map(n => opt(n, n + ' mots', s.newPerDay)).join('')}</select></label>
    <label>Sens des cartes mémoire <select data-k="direction">${opt('mix', 'Mélangé (recommandé)', s.direction)}${opt('es-fr', 'Espagnol → Français', s.direction)}${opt('fr-es', 'Français → Espagnol', s.direction)}</select></label>
    <label class="check"><input type="checkbox" data-k="autoplay" ${s.autoplay ? 'checked' : ''}> Lire automatiquement les mots à voix haute</label>
  </section>
  <section class="card form">
    <h2>Voix</h2>
    ${voices.length
      ? `<label>Voix espagnole <select data-k="voice">${opt('', 'Automatique (meilleure voix d’Espagne)', s.voice)}${voices.map(v => opt(esc(v.name), `${esc(v.name)} (${v.lang})`, s.voice)).join('')}</select></label>`
      : `<div class="tip warn">⚠️ ${Speech.canSpeak ? 'Aucune voix espagnole trouvée sur cet appareil.' : 'Ton navigateur ne permet pas la lecture à voix haute.'}<br>
         <b>Windows</b> : Paramètres → Heure et langue → Voix → Ajouter des voix → « Español (España) ».<br>
         <b>Chrome / Edge</b> proposent aussi des voix espagnoles en ligne.<br>
         <b>iPhone / Android</b> : Réglages → Accessibilité / Synthèse vocale → télécharger une voix espagnole.</div>`}
    <label>Vitesse de lecture : <b id="rate-v">${s.rate}</b><input type="range" min="0.5" max="1.2" step="0.05" data-k="rate" data-num value="${s.rate}"></label>
    <button class="btn btn-ghost" id="test-voice" type="button">🔊 Tester la voix</button>
  </section>
  <section class="card form" id="sync">
    <h2>📲 Téléphone ↔ ordinateur</h2>
    <p class="muted small">Chaque appareil garde sa propre progression. Pour avoir la même partout :</p>
    <ol class="steps small">
      <li>Ici, touche <b>« Copier mon code »</b>.</li>
      <li>Envoie-le-toi (WhatsApp, mail, notes…).</li>
      <li>Sur l’autre appareil, ouvre les réglages, colle le code ci-dessous et touche <b>« Fusionner »</b>.</li>
    </ol>
    <p class="muted small">Rien n’est effacé : pour chaque mot, c’est la révision la plus récente qui est gardée. Fais-le dans les deux sens pour que tes deux appareils soient à jour.</p>
    <p class="muted small">Le code transporte aussi tes mots perso et tes tests de niveau. Ton journal, trop long pour un code, passe par le fichier de sauvegarde ci-dessous ; ton antisèche, elle, reste sur chaque appareil.</p>
    <div class="row gap-s wrap">
      <button class="btn btn-primary" id="code-copy" type="button">📋 Copier mon code</button>
      ${navigator.share ? '<button class="btn btn-ghost" id="code-share" type="button">📤 Envoyer…</button>' : ''}
    </div>
    <textarea id="code-out" rows="3" readonly hidden aria-label="Ton code de transfert"></textarea>
    <label>Code venant de ton autre appareil <textarea id="code-in" rows="3" placeholder="Colle ici le code RUMBO-…" spellcheck="false" autocomplete="off"></textarea></label>
    <div><button class="btn btn-ghost" id="code-merge" type="button">🔀 Fusionner avec ma progression</button></div>
  </section>
  <section class="card form">
    <h2>💻 Installer l’application</h2>
    <p class="muted small">Sur ordinateur comme sur téléphone, Rumbo a Barcelona s’installe comme une vraie application : une icône pour l’ouvrir en un clic, une fenêtre à part, et elle marche même sans internet.</p>
    <div id="install-zone">${installHtml()}</div>
    <p class="muted small hover-only">⌨️ Au clavier, appuie sur <kbd>?</kbd> pour voir tous les raccourcis.</p>
  </section>
  <section class="card form">
    <h2>💾 Sauvegarde</h2>
    <p class="muted small">Tu peux aussi garder une copie de ta progression dans un fichier (journal compris, mais sans ton antisèche). L’importer la fusionne avec celle-ci, sans rien effacer.</p>
    <div class="row gap-s wrap">
      <button class="btn btn-ghost" id="export" type="button">⬇️ Exporter un fichier</button>
      <label class="btn btn-ghost">⬆️ Importer un fichier<input type="file" id="import" accept="application/json,.json" hidden></label>
      <button class="btn btn-danger-ghost" id="reset" type="button">🗑️ Tout réinitialiser</button>
    </div>
  </section>
  <p class="muted small center">Rumbo a Barcelona · ${ALL_WORDS.length} mots · ${GRAMMAR.length} leçons · ${VERBS.length} verbes · ${DIALOGUES.length} dialogues · ${READINGS.length} lectures · ${Store.totalXp()} XP au total</p>`;

  $('[data-k="rate"]', el).addEventListener('input', e => { $('#rate-v', el).textContent = e.target.value; });
  $$('[data-k]', el).forEach(inp => {
    inp.addEventListener('change', () => {
      let v = inp.type === 'checkbox' ? inp.checked : inp.value;
      if (inp.hasAttribute('data-num')) v = Number(v);
      if (inp.type === 'date' && !v) return;
      Store.set(inp.dataset.k, v);
      if (inp.dataset.k === 'departure' || inp.dataset.k === 'goal') renderTopStats();
    });
  });
  $('#test-voice', el).onclick = () => Speech.speak('¡Hola! Bienvenido a Barcelona. ¿Qué tal estás?');
  $('#export', el).onclick = () => {
    const blob = new Blob([Store.exportJson()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `rumbo-a-barcelona-${todayKey()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $('#import', el).onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try { toast(mergeMessage(Store.mergeJson(r.result)), 'ok'); route(); }
      catch (err) { toast('Import impossible : ' + err.message, 'ko'); }
    };
    r.readAsText(f);
  };

  // Code de transfert : préparé tout de suite pour que « Copier » réagisse instantanément
  // (Safari n'autorise le presse-papiers que juste après le clic).
  let code = null;
  const codeReady = Store.transferCode().then(c => (code = c));
  const showCode = c => {
    const out = $('#code-out', el);
    out.hidden = false;
    out.value = c;
    out.focus();
    out.select();
    toast('Copie automatique impossible : sélectionne le code affiché et copie-le');
  };
  $('#code-copy', el).onclick = async () => {
    const c = code || await codeReady;
    try { await navigator.clipboard.writeText(c); toast('Code copié ✓ Colle-le dans un message pour toi', 'ok'); }
    catch { showCode(c); }
  };
  const share = $('#code-share', el);
  if (share) {
    share.onclick = async () => {
      const c = code || await codeReady;
      try { await navigator.share({ title: 'Ma progression Rumbo a Barcelona', text: c }); }
      catch (err) { if (err.name !== 'AbortError') showCode(c); }
    };
  }
  $('#code-merge', el).onclick = async () => {
    const v = $('#code-in', el).value;
    if (!v.trim()) { toast('Colle d’abord le code de ton autre appareil', 'ko'); $('#code-in', el).focus(); return; }
    try { toast(mergeMessage(await Store.mergeCode(v)), 'ok'); route(); }
    catch (err) { toast(err.message, 'ko'); }
  };
  $('#reset', el).onclick = () => {
    if (!confirm('Effacer toute ta progression ? Cette action est irréversible (pense à exporter avant).')) return;
    Store.reset();
    toast('Progression effacée');
    location.hash = '#/';
  };
  if (!voices.length && Speech.canSpeak) {
    const off = Speech.onVoices(() => { if (Speech.esVoices().length) { off(); route(); } });
    setCleanup(off);
  }
};

Views.notFound = el => {
  el.innerHTML = endScreen('🤷', 'Page introuvable', '', '<a class="btn btn-primary" href="#/">Retour à l’accueil</a>');
};
