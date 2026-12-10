'use strict';
/* ===== Outils : Mon carnet (mes mots, antisèche, journal), mes erreurs, chiffres à l'oreille, test de niveau ===== */

const carnetHead = () => pageHead('', '📓 Mon carnet', 'Tes mots à toi, ta fiche à montrer en cas de besoin et ton journal en espagnol.');
const carnetTabs = cur => tabChips([['mine', '📝 Mes mots', '#/carnet'], ['antiseche', '🗒️ Antisèche', '#/carnet/antiseche'], ['journal', '📔 Journal', '#/carnet/journal']], cur);
const capitalize = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ================= MES MOTS ================= */
// L'identifiant commence par la date d'ajout (base 36) : trier les identifiants = trier par date
const newMineId = () => `mine::${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36).padStart(2, '0')}`;
/** Forme principale d'un mot, repliée (« el billete / la entrada » → « el billete ») : pour repérer les doublons. */
const headword = es => fold(String(es).split(ALT_SEP)[0].replace(OPTIONAL, ' '));

Views.mine = el => {
  const t = Vocab.mineTheme();
  let editing = null;   // id du mot en cours de modification
  const actions = w => `<button type="button" class="icon-btn" data-edit="${esc(w.id)}" title="Modifier" aria-label="Modifier">✏️</button><button type="button" class="icon-btn" data-del="${esc(w.id)}" title="Supprimer" aria-label="Supprimer">🗑️</button>`;
  const body = t.words.length ? themeStudy(t, { row: w => wordRow(w, { actions: actions(w) }), rerender: () => Views.mine(el) }) : null;
  el.innerHTML = `
  ${carnetHead()}
  ${carnetTabs('mine')}
  <section class="card">
    <h2 id="mf-title">➕ Ajouter un mot</h2>
    <p class="muted small">Un mot entendu au bar, lu sur une affiche, appris d’un coloc… Il entre dans tes cartes mémoire et tes exercices, comme ceux des thèmes.</p>
    <form id="mf" class="form" autocomplete="off">
      <label>En espagnol ${answerInput('id="mf-es" maxlength="120" required placeholder="ex. el chiringuito"')}</label>
      <label>En français <input type="text" id="mf-fr" maxlength="160" required placeholder="ex. la buvette de plage" autocomplete="off"></label>
      <label>Exemple (facultatif) ${answerInput('id="mf-ex" maxlength="300" placeholder="ex. Quedamos en el chiringuito a las seis."')}</label>
      ${accentBar()}
      <p class="muted small">💡 Mets l’article devant un nom (el, la, los, las) : l’app affichera son genre.</p>
      <div class="row gap-s wrap"><button class="btn btn-primary" id="mf-ok">Ajouter</button><button type="button" class="btn btn-ghost" id="mf-cancel" hidden>Annuler</button></div>
    </form>
  </section>
  ${body ? `<h2 class="phase-title">📝 ${body.summary}</h2>${body.html}`
    : '<p class="muted center">Tu n’as encore ajouté aucun mot : le premier t’attend ! ✍️</p>'}`;

  const f = $('#mf', el), es = $('#mf-es', el), fr = $('#mf-fr', el), ex = $('#mf-ex', el);
  const formMode = (title, ok, cancel) => {
    $('#mf-title', el).textContent = title;
    $('#mf-ok', el).textContent = ok;
    $('#mf-cancel', el).hidden = !cancel;
  };
  f.onsubmit = e => {
    e.preventDefault();
    const v = { es: es.value.trim(), fr: fr.value.trim(), ex: ex.value.trim() };
    if (!v.es || !v.fr) return;
    const key = headword(v.es);
    const twin = Object.entries(Store.state.mine).find(([id, m]) => !m.x && id !== editing && headword(m.es) === key);
    if (twin) { toast(`« ${twin[1].es} » est déjà dans tes mots`, 'ko'); es.focus(); return; }
    const builtin = ALL_WORDS.find(w => headword(w.es) === key);
    Store.state.mine[editing || newMineId()] = { ...v, t: Date.now() };
    Store.save();
    toast(editing ? 'Mot modifié ✓'
      : builtin ? `Ajouté ✓ Il est aussi dans le thème « ${Vocab.theme(builtin.theme).title} »`
      : 'Ajouté ✓ Il arrivera dans tes cartes mémoire', 'ok');
    const wasEditing = editing;
    Views.mine(el);
    if (!wasEditing) $('#mf-es', el).focus();   // pour en ajouter un autre à la suite
  };
  $('#mf-cancel', el).onclick = () => { editing = null; f.reset(); formMode('➕ Ajouter un mot', 'Ajouter', false); };

  const list = $('#theme-words', el);
  if (list) list.addEventListener('click', e => {
    const ed = e.target.closest('[data-edit]'), del = e.target.closest('[data-del]');
    if (ed) {
      const m = Store.state.mine[ed.dataset.edit];
      editing = ed.dataset.edit;
      es.value = m.es; fr.value = m.fr; ex.value = m.ex || '';
      formMode('✏️ Modifier un mot', 'Enregistrer', true);
      f.scrollIntoView({ behavior: 'smooth', block: 'center' });
      es.focus({ preventScroll: true });
    } else if (del) {
      const id = del.dataset.del;
      if (!confirm(`Supprimer « ${Store.state.mine[id].es} » de tes mots ?`)) return;
      // Une trace datée reste : la fusion avec un autre appareil ne le fera pas revenir
      Store.state.mine[id] = { x: 1, t: Date.now() };
      delete Store.state.cards[id];
      delete Store.state.skills[id];
      delete Store.state.errors[id];
      Store.save();
      toast('Mot supprimé');
      Views.mine(el);
    }
  });
  if (body) body.bind(el);
};

/* ================= MES ERREURS ================= */
Views.errors = el => {
  const words = Vocab.errors();
  const chip = (m, label) => `<a class="chip" href="#/study/${m}/errors">${label}</a>`;
  el.innerHTML = `
  ${pageHead('', '❌ Revoir mes erreurs', 'Les mots ratés ces 30 derniers jours, dans tous les exercices et tous les thèmes. Un mot quitte la liste dès que tu le réussis.')}
  ${words.length ? `<section class="card card-accent">
      <h2>${plural(words.length, 'mot')} à corriger</h2>
      <p class="muted small">Chaque séance reprend ${words.length > 20 ? 'les 20 erreurs les plus récentes' : 'toutes tes erreurs'}, dans le désordre.</p>
      <div class="chip-row">${chip('write', '✍️ Les écrire')}${chip('qcm', '✅ QCM')}${chip('listen', '🎧 Dictée')}${Speech.canListen ? chip('speak', '🎤 Les dire') : ''}${chip('flash', '🃏 Cartes mémoire')}</div>
    </section>
    <div class="card word-list">${words.map(w => wordRow(w, { theme: true })).join('')}</div>`
    : '<p class="muted center">👏 Aucune erreur à corriger. Les mots que tu rates dans les exercices apparaîtront ici.</p>'}`;
};

/* ================= CHIFFRES À L'OREILLE ================= */
const UNIDADES = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
  'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const DECENAS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const CENTENAS = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MOIS_FR = ['janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre'];

function hasta999(n) {
  if (n === 100) return 'cien';
  const c = Math.floor(n / 100), r = n % 100;
  const rest = r < 30 ? UNIDADES[r] : DECENAS[Math.floor(r / 10)] + (r % 10 ? ' y ' + UNIDADES[r % 10] : '');
  return [c ? CENTENAS[c] : '', r ? rest : ''].filter(Boolean).join(' ');
}
// Devant un nom masculin, « uno » perd sa fin : un euro, veintiún euros, treinta y un metros, veintiún mil
const apocope = s => s.replace(/veintiuno$/, 'veintiún').replace(/(^| )uno$/, '$1un');
/** Un nombre entier en toutes lettres. masc : suivi d'un nom masculin (euros, metros, habitantes). */
function numEs(n, masc = false) {
  if (n === 0) return 'cero';
  const m = Math.floor(n / 1e6), k = Math.floor(n / 1000) % 1000, r = n % 1000;
  const parts = [];
  if (m) parts.push(m === 1 ? 'un millón' : `${apocope(hasta999(m))} millones`);
  if (k) parts.push(k === 1 ? 'mil' : `${apocope(hasta999(k))} mil`);
  if (r) parts.push(masc ? apocope(hasta999(r)) : hasta999(r));
  return parts.join(' ');
}

const rnd = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step) + 1));
const pad2 = n => String(n).padStart(2, '0');
const onlyDigits = s => String(s).replace(/\D/g, '');

/* Lecture des réponses : on accepte les façons courantes de noter un prix, une heure ou une date */
/** « 3,50 », « 3.5 », « 3€50 », « 3 euros 50 », « 90 cts », « 1.025 € » → en centimes (NaN si illisible). */
function parsePrice(s) {
  let t = String(s).toLowerCase().replace(/\s+/g, '').replace(/euros?|eur/g, '€');
  const cents = t.match(/^(\d{1,2})(c|ct|cts|cents?|centimes?|céntimos?)$/);
  if (cents) return +cents[1];
  if (/^\d{1,3}(\.\d{3})+€?$/.test(t)) t = t.replace(/\./g, '');   // séparateur des milliers
  t = t.replace(/€(?=\d)/, ',').replace(/€$/, '');
  const m = t.match(/^(\d*)(?:[.,](\d{1,2}))?$/);
  if (!m || (!m[1] && !m[2])) return NaN;
  return +(m[1] || 0) * 100 + (m[2] ? +m[2].padEnd(2, '0') : 0);
}
/** « 21:15 », « 21h15 », « 9h », « 915 » → [heures, minutes] (null si illisible). */
function parseTime(s) {
  const m = String(s).toLowerCase().replace(/\s+/g, '').match(/^(\d{1,2})(?:[:h.,]|heures?)?(\d{2})?h?$/);
  return m ? [+m[1], +(m[2] || 0)] : null;
}
/** « 23/4 », « 23-04-1998 », « 23 avril », « el 23 de abril » → [jour, mois, année?]. */
function parseDate(s) {
  const out = [];
  for (const t of fold(s).match(/\d+|[a-z]+/g) || []) {
    if (/^\d/.test(t)) out.push(+t);
    else if (t.length >= 3) {
      const i = [...MOIS_FR, ...MESES].findIndex(n => n.startsWith(t));
      if (i >= 0) out.push(i % 12 + 1);
    }
  }
  return out;
}

/* Une question = { say : la phrase lue, show : la réponse en chiffres, ok(réponse), hint, im : clavier du téléphone } */
function genPrice() {
  const kind = pick(['bar', 'bar', 'tienda', 'piso']);
  const cents = kind === 'bar' ? rnd(60, 690, 5) : kind === 'tienda' ? rnd(5, 89) * 100 + pick([0, 25, 45, 50, 75, 95, 99]) : rnd(14, 48) * 2500;
  const e = Math.floor(cents / 100), c = cents % 100;
  let p;
  if (!e) p = `${numEs(c, true)} céntimos`;
  else if (c && kind === 'bar' && e > 1 && Math.random() < 0.4) p = `${numEs(e)} con ${numEs(c)}`;   // au comptoir : « dos con cincuenta »
  else p = `${numEs(e, true)} ${e === 1 ? 'euro' : 'euros'}${c ? ` con ${numEs(c)}` : ''}`;
  const say = kind === 'bar' ? pick([`${e === 1 ? 'Es' : 'Son'} ${p}.`, `Cuesta ${p}.`])
    : kind === 'tienda' ? pick([`Cuesta ${p}.`, `Son ${p}, por favor.`, `El total es de ${p}.`])
    : pick([`El alquiler es de ${p} al mes.`, `La habitación cuesta ${p} al mes.`, `La fianza es de ${p}.`]);
  return { say, show: `${e.toLocaleString('fr-FR')}${c ? ',' + pad2(c) : ''} €`, ok: v => parsePrice(v) === cents, hint: 'en euros, ex. 3,50', im: 'decimal' };
}
function genTime() {
  let say, h, m;
  if (Math.random() < 0.3) {
    // Horaire sur 24 h, comme à la gare, à l'aéroport ou au cinéma
    h = pick([13, 14, 15, 16, 17, 18, 19, 20, 22, 23]);
    m = rnd(10, 55, 5);
    say = `${pick(['El tren sale', 'El vuelo sale', 'La sesión empieza'])} a las ${numEs(h)} ${numEs(m)}.`;
  } else {
    h = rnd(7, 23);
    m = rnd(0, 55, 5);
    const menos = m > 30, hs = menos ? h + 1 : h, h12 = hs % 12 || 12;   // hs : l'heure qu'on dit (« las nueve menos cuarto »)
    const hour = h12 === 1 ? 'la una' : `las ${numEs(h12)}`;
    const mins = !m ? pick(['', ' en punto']) : menos ? ` menos ${m === 45 ? 'cuarto' : numEs(60 - m)}` : ` y ${m === 15 ? 'cuarto' : m === 30 ? 'media' : numEs(m)}`;
    const part = h < 12 ? 'de la mañana' : h < 14 ? 'del mediodía' : h < 21 ? 'de la tarde' : 'de la noche';
    const when = `${hour}${mins} ${part}`;
    say = pick([`${h12 === 1 ? 'Es' : 'Son'} ${when}.`, `Quedamos a ${when}.`, `La clase empieza a ${when}.`, `El bar abre a ${when}.`]);
  }
  // 7:40 est accepté pour 19:40, mais pas 19:40 pour 7:40
  const ok = v => { const t = parseTime(v); return !!t && t[1] === m && (t[0] === h || (t[0] <= 12 && t[0] % 12 === h % 12)); };
  return { say, show: `${h}:${pad2(m)}`, ok, hint: 'ex. 21:15', im: 'text' };
}
function genPhone() {
  let n = pick(['6', '6', '7', '93']);   // portable, ou fixe de Barcelone
  while (n.length < 9) n += rnd(0, 9);
  const g = [n.slice(0, 3), n.slice(3, 5), n.slice(5, 7), n.slice(7)];
  // Comme en Espagne : les trois premiers chiffres un par un, puis par deux
  const pair = p => (p[0] === '0' ? `cero ${UNIDADES[+p[1]]}` : numEs(+p));
  const words = `${[...g[0]].map(x => UNIDADES[+x]).join(' ')}, ${g.slice(1).map(pair).join(', ')}`;
  return { say: `${pick(['Mi número es el', 'Llámame al', 'Puedes llamar al'])} ${words}.`, show: g.join(' '), ok: v => onlyDigits(v) === n, hint: '9 chiffres', im: 'numeric' };
}
function genDate() {
  const mo = rnd(1, 12), d = rnd(1, [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1]);
  const y = Math.random() < 0.3 ? rnd(1960, 2027) : 0;
  const when = `el ${numEs(d)} de ${MESES[mo - 1]}`;
  const say = y ? `Nací ${when} de ${numEs(y)}.` : pick([`Mi cumpleaños es ${when}.`, `La fiesta es ${when}.`, `El vuelo sale ${when}.`, `Nos vemos ${when}.`]);
  const ok = v => { const [a, b, c] = parseDate(v); return a === d && b === mo && (!y || c === y || c === y % 100); };
  return { say, show: `${d}/${mo}${y ? '/' + y : ''}`, ok, hint: 'jour/mois, ex. 23/4', im: 'text' };
}
function genNumber() {
  const kind = pick(['año', 'calle', 'm2', 'gente']);
  let n, say;
  if (kind === 'año') {
    n = rnd(1850, 2026);
    say = `${pick(['Este edificio es de', 'El bar abrió en', 'La casa se construyó en'])} ${numEs(n)}.`;
  } else if (kind === 'calle') {
    n = rnd(1, 299);
    say = `Vivo en la calle ${pick(['Mallorca', 'Aragó', 'Provença', 'València', 'Girona', 'Balmes'])}, número ${numEs(n)}.`;
  } else if (kind === 'm2') {
    n = rnd(30, 140);
    say = `El piso tiene ${numEs(n, true)} metros cuadrados.`;
  } else if (Math.random() < 0.5) {
    n = rnd(2, 99) * 1000 + pick([0, 500, rnd(1, 999)]);
    say = `${pick(['El pueblo', 'El barrio'])} tiene ${numEs(n, true)} habitantes.`;
  } else {
    n = rnd(1, 3) * 1e6 + rnd(1, 9) * 1e5;   // jamais un million rond (il faudrait « de habitantes »)
    say = `La ciudad tiene ${numEs(n, true)} habitantes.`;
  }
  return { say, show: n >= 1e4 ? n.toLocaleString('fr-FR') : String(n), ok: v => onlyDigits(v) === String(n), hint: 'en chiffres', im: 'numeric' };
}
const NUM_KINDS = [['mix', '🎲 Tout'], ['prix', '💶 Prix'], ['heure', '🕐 Heures'], ['tel', '📞 Téléphones'], ['date', '📅 Dates'], ['nombre', '🔢 Nombres']];
const NUM_GEN = { prix: genPrice, heure: genTime, tel: genPhone, date: genDate, nombre: genNumber };
let numKind = 'mix';   // gardé pendant la visite

Views.chiffres = el => {
  let score = 0, count = 0, streak = 0, best = 0, q = null, answered = false;
  el.innerHTML = `
  <a class="back" href="#/vocab">← Vocabulaire</a>
  ${pageHead('', '🔢 Chiffres à l’oreille', 'Prix, heures, numéros de téléphone, dates : écoute et écris-les en chiffres. C’est ce qui file le plus vite au comptoir et au téléphone !')}
  <div class="chip-row level-chips" id="nk">${NUM_KINDS.map(([k, l]) => `<button class="chip" type="button" data-k="${k}">${l}</button>`).join('')}</div>
  <div class="card drill-card">
    <div class="drill-score" id="ns"></div>
    <div class="listen-btns"><button type="button" class="btn-round" id="n-play" title="Écouter">🔊</button><button type="button" class="btn-round soft" id="n-slow" title="Plus lentement">🐢</button></div>
    <form id="nf" class="drill-form" autocomplete="off">
      <input type="text" id="na" autocomplete="off" aria-label="Ta réponse en chiffres">
      <button class="btn btn-primary" id="n-ok">OK</button>
    </form>
    <div id="nfb"></div>
  </div>
  <p class="muted small center">Tu peux écrire 3,50 ou 3.50 · 21:15 ou 21h15 · 23/4 ou 23 avril. Le 🐢 répète plus lentement. +2 XP par bonne réponse.</p>`;

  const inp = $('#na', el), fb = $('#nfb', el), okBtn = $('#n-ok', el);
  const play = rate => Speech.speak(q.say, { rate });
  const scoreHtml = () => `<span title="Bonnes réponses">✅ ${score}/${count}</span><span title="Série">🔥 ${streak}</span><span class="muted small">record : ${best}</span>`;
  const ask = () => {
    q = NUM_GEN[numKind === 'mix' ? pick(Object.keys(NUM_GEN)) : numKind]();
    answered = false;
    inp.value = '';
    inp.readOnly = false;
    inp.classList.remove('correct', 'wrong');
    inp.inputMode = q.im;
    inp.placeholder = q.hint;
    okBtn.textContent = 'OK';
    fb.innerHTML = '';
    $('#ns', el).innerHTML = scoreHtml();
    const asked = q;
    setTimeout(() => { if (inp.isConnected) inp.focus(); }, 50);
    setTimeout(() => { if (inp.isConnected && q === asked && !answered) play(); }, 300);
  };
  $('#nf', el).onsubmit = e => {
    e.preventDefault();
    if (answered) return ask();
    if (!inp.value.trim()) { inp.focus(); return; }
    answered = true;
    count++;
    const ok = q.ok(inp.value);
    if (ok) { score++; streak++; best = Math.max(best, streak); Store.addXp(2); } else streak = 0;
    inp.readOnly = true;
    inp.classList.add(ok ? 'correct' : 'wrong');
    okBtn.textContent = 'Suivant →';
    fb.innerHTML = feedbackBox(ok, ok ? pick(PRAISE) : 'Pas tout à fait…',
      `<b>${esc(q.show)}</b> · <span lang="es">${esc(q.say)}</span> ${sayBtn(q.say, 'es', 'say-sm')}`, '<span class="muted small">Entrée pour continuer</span>');
    $('#ns', el).innerHTML = scoreHtml();
  };
  $('#n-play', el).onclick = () => { play(); inp.focus(); };
  $('#n-slow', el).onclick = () => { play(0.6); inp.focus(); };
  const chips = () => $$('#nk .chip', el).forEach(c => c.classList.toggle('on', c.dataset.k === numKind));
  $('#nk', el).onclick = e => {
    const c = e.target.closest('[data-k]');
    if (!c) return;
    numKind = c.dataset.k;
    chips();
    ask();
  };
  chips();
  ask();
};

/* ================= TEST DE NIVEAU ================= */
const testGood = p => Math.round(p * TEST_PER_LEVEL / 100);   // % → bonnes réponses sur 8
/** Niveau atteint : le plus haut validé (5 bonnes réponses sur 8), sans trou avant lui ('' = pas encore A1). */
function testLevel(pct) {
  let lvl = '';
  for (let i = 0; i < TEST_LEVELS.length && testGood(pct[i]) >= TEST_PASS; i++) lvl = TEST_LEVELS[i];
  return lvl;
}
const levelTag = lvl => (lvl ? levelBadge(lvl) : '<span class="badge">débutant</span>');
/** Dernier test passé : { day, pct, level } ou null. */
function lastTest() {
  const day = Object.keys(Store.state.tests).sort().at(-1);
  return day ? { day, pct: Store.state.tests[day], level: testLevel(Store.state.tests[day]) } : null;
}
const testBars = pct => `<div class="test-bars">${TEST_LEVELS.map((l, i) =>
  `<span>${l}</span>${progressBar(pct[i] / 100, `bar-xs ${testGood(pct[i]) >= TEST_PASS ? '' : 'bar-low'}`)}<small>${testGood(pct[i])}/${TEST_PER_LEVEL}</small>`).join('')}</div>`;
const testRow = (day, pct) => `<div class="test-row"><div class="row-between gap-s"><b>${formatDay(keyToIndex(day), { day: 'numeric', month: 'long', year: 'numeric' })}</b>${levelTag(testLevel(pct))}</div>${testBars(pct)}</div>`;

Views.levelTest = el => {
  const hist = Object.entries(Store.state.tests).sort(([a], [b]) => (a < b ? 1 : -1));
  el.innerHTML = `
  ${pageHead('', '🎓 Test de niveau', `${LEVEL_TEST.length} questions de A1 à B2 : grammaire, vocabulaire et compréhension orale. Compte une dizaine de minutes.`)}
  <section class="card card-accent">
    <h2>Avant de commencer</h2>
    <ul class="steps small">
      <li>Réponds sans aide : ni dictionnaire, ni traduction.</li>
      <li>Si tu ne sais pas, touche « Je ne sais pas » : deviner fausserait ton résultat.</li>
      <li>Les questions avec 🔊 se jouent à l’oreille : monte le son.</li>
      <li>Fais-le avant de partir, puis refais-le en juin pour mesurer tes progrès.</li>
    </ul>
    <a class="btn btn-primary btn-lg" href="#/test/go">Commencer le test</a>
  </section>
  ${hist.length ? `<section class="card"><h2>📜 Tes résultats</h2>${hist.map(([k, p]) => testRow(k, p)).join('')}
    <p class="muted small">Un niveau est validé à partir de ${TEST_PASS} bonnes réponses sur ${TEST_PER_LEVEL}, et seulement si ceux d’avant le sont aussi.</p></section>` : ''}`;
};

Views.levelTestRun = el => {
  const qs = LEVEL_TEST.map(([lvl, q, opts, say]) => ({ lvl, q, say, opts: shuffle(opts.map((o, j) => ({ o, right: j === 0 }))) }));
  const good = TEST_LEVELS.map(() => 0), missed = [];
  let i = 0, alive = true, keyFn = null;
  const onKey = e => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || $('#kbd-help')) return;
    if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); location.hash = '#/test'; return; }
    if (keyFn) keyFn(e);
  };
  document.addEventListener('keydown', onKey);
  document.body.classList.add('in-session');
  setCleanup(() => {
    alive = false;
    document.removeEventListener('keydown', onKey);
    document.body.classList.remove('in-session');
  });

  const finish = () => {
    keyFn = null;
    document.body.classList.remove('in-session');
    const pct = good.map(g => Math.round(g / TEST_PER_LEVEL * 100));
    const day = todayKey(), prev = Store.state.tests[day], sum = a => a.reduce((x, y) => x + y, 0);
    if (!prev || sum(pct) > sum(prev)) Store.state.tests[day] = pct;   // deux tests le même jour : le meilleur compte
    Store.save();
    Store.addXp(20);
    const lvl = testLevel(pct), [name, desc] = LEVEL_INFO[lvl];
    const next = TEST_LEVELS[TEST_LEVELS.indexOf(lvl) + 1];
    const lessons = next ? GRAMMAR.filter(g => g.level === next && !Store.lessonPassed(g.id)).slice(0, 4) : [];
    const first = Object.keys(Store.state.tests).sort()[0];
    el.innerHTML = endScreen('🎓', esc(name), `<p>${desc}</p>
      <div class="card left">${testBars(pct)}</div>
      ${first !== day ? `<p class="muted">Ton premier test, le ${formatDay(keyToIndex(first))} : ${levelTag(testLevel(Store.state.tests[first]))}</p>` : ''}
      ${lessons.length ? `<div class="card left"><h3>Pour viser le ${next}</h3><div class="todo-list">${lessons.map(g => planItemRow({ type: 'grammar', id: g.id, done: false })).join('')}</div></div>` : ''}
      ${missed.length ? `<div class="card left"><h3>Les réponses attendues</h3><ol class="test-missed">${missed.map(q => `<li>${levelBadge(q.lvl)} ${esc(q.q)}${q.say ? ` <span lang="es">« ${esc(q.say)} »</span> ${sayBtn(q.say, 'es', 'say-sm')}` : ''}<br>→ <b>${esc(q.opts.find(o => o.right).o)}</b></li>`).join('')}</ol></div>` : ''}`,
      '<a class="btn btn-primary btn-lg" href="#/progress">Voir mes progrès</a><a class="btn btn-ghost btn-lg" href="#/test">Retour</a>');
    toast('Test terminé ! +20 XP', 'ok');
  };

  const show = () => {
    if (i === qs.length) return finish();
    const q = qs[i], n = i;
    el.innerHTML = `<div class="session">
      <div class="session-top">
        <a class="icon-btn" href="#/test" title="Quitter (Échap)" aria-label="Quitter">✕</a>
        ${progressBar(i / qs.length, 'grow')}
        <span class="muted small nowrap">${i + 1} / ${qs.length}</span>
      </div>
      <div class="session-body">
        <div class="prompt">
          <div class="prompt-label">${levelBadge(q.lvl)} Question ${i + 1}</div>
          ${q.say ? '<div class="listen-btns"><button type="button" class="btn-round" id="t-play" title="Écouter">🔊</button><button type="button" class="btn-round soft" id="t-slow" title="Plus lentement">🐢</button></div>' : ''}
          <div class="prompt-sentence">${esc(q.q)}</div>
        </div>
        <div class="options">${q.opts.map((o, j) => `<button class="option" data-j="${j}"><kbd>${j + 1}</kbd><span>${esc(o.o)}</span></button>`).join('')}</div>
      </div>
      <div class="session-actions"><button class="btn btn-ghost btn-lg wide" id="t-idk">🤷 Je ne sais pas</button></div>
    </div>`;
    const answer = j => {
      if (n !== i) return;
      if (j >= 0 && q.opts[j].right) good[TEST_LEVELS.indexOf(q.lvl)]++;
      else missed.push(q);
      i++;
      Speech.stop();
      show();
    };
    $$('.option', el).forEach(b => { b.onclick = () => answer(+b.dataset.j); });
    $('#t-idk', el).onclick = () => answer(-1);
    if (q.say) {
      const play = rate => Speech.speak(q.say, { rate });
      $('#t-play', el).onclick = () => play();
      $('#t-slow', el).onclick = () => play(0.65);
      setTimeout(() => { if (alive && n === i) play(); }, 300);
    }
    keyFn = e => { const k = digitKey(e); if (k >= 1 && k <= q.opts.length) answer(k - 1); };
    window.scrollTo(0, 0);
  };
  show();
};

/* ================= ANTISÈCHE ================= */
// Données personnelles (adresse, santé, contact) : à part de la progression, jamais dans le code de transfert ni la sauvegarde
const Antiseche = {
  KEY: 'rumbo-a-barcelona-antiseche',
  load() {
    let o;
    try { o = JSON.parse(localStorage.getItem(this.KEY)); } catch { o = null; }
    if (!o || typeof o !== 'object') o = {};
    const s = (x, n) => (typeof x === 'string' ? x.slice(0, n) : '');
    return {
      addr: s(o.addr, 200), other: s(o.other, 300), contact: s(o.contact, 80), phone: s(o.phone, 40),
      allergies: Array.isArray(o.allergies) ? o.allergies.filter(id => ALLERGIES.some(([k]) => k === id)) : [],
    };
  },
  save(o) { try { localStorage.setItem(this.KEY, JSON.stringify(o)); } catch (e) { console.warn(e); } },
  clear() { localStorage.removeItem(this.KEY); },
};

/** La fiche en espagnol, à montrer (big : en grand, plein écran). */
function antisecheHtml(a) {
  const name = Store.settings.name.trim();
  const lines = [];
  if (name) lines.push(`<p class="as-line">Me llamo <b>${esc(name)}</b>.</p>`);
  if (a.addr.trim()) lines.push(`<p class="as-line">Mi dirección: <b>${esc(a.addr)}</b></p>`);
  const warns = ALLERGIES.filter(([id]) => a.allergies.includes(id)).map(x => x[2]);
  if (a.other.trim()) warns.push(a.other.trim());
  for (const t of warns) lines.push(`<p class="as-line as-warn">⚠️ <span lang="es">${esc(t)}</span> ${sayBtn(t, 'es', 'say-sm')}</p>`);
  const who = [a.contact, a.phone].map(x => x.trim()).filter(Boolean).join(' · ');
  if (who) lines.push(`<p class="as-line">En caso de emergencia, llamen a: <b>${esc(who)}</b></p>`);
  return lines.join('');
}

Views.antiseche = el => {
  const a = Antiseche.load();
  const field = (k, label, ph, max, lang = 'fr') => `<label>${label} <input type="text" data-a="${k}" maxlength="${max}" value="${esc(a[k])}" placeholder="${ph}" lang="${lang}" autocomplete="off"></label>`;
  el.innerHTML = `
  ${carnetHead()}
  ${carnetTabs('antiseche')}
  <section class="card">
    <div class="row-between wrap gap-s"><h2>🗒️ Ma fiche</h2><button class="btn btn-primary" id="as-show" type="button">📱 Montrer en grand</button></div>
    <p class="muted small">À montrer au restaurant, au taxi ou aux secours. Elle se compose toute seule à partir de tes infos.</p>
    <div class="as-card" id="as-card"></div>
  </section>
  <section class="card">
    <h2>✏️ Mes infos</h2>
    <p class="muted small">🔒 Elles restent sur cet appareil : elles ne sont ni dans le code de transfert, ni dans le fichier de sauvegarde.</p>
    <div class="form">
      ${field('addr', 'Mon adresse à Barcelone', 'ex. Carrer de Mallorca 120, 3º 2ª', 200)}
      <fieldset class="as-allergies"><legend>Allergies et régime</legend>${ALLERGIES.map(([id, fr]) => `<label class="check"><input type="checkbox" data-al="${id}" ${a.allergies.includes(id) ? 'checked' : ''}> ${fr}</label>`).join('')}</fieldset>
      ${field('other', 'Autre chose à signaler (en espagnol)', 'ex. Soy diabético. / Tomo anticoagulantes.', 300, 'es')}
      ${field('contact', 'Personne à prévenir', 'ex. Marie (ma sœur)', 80)}
      ${field('phone', 'Son numéro', 'ex. +33 6 12 34 56 78', 40)}
      <div><button class="btn btn-danger-ghost" id="as-clear" type="button">🗑️ Effacer ma fiche</button></div>
    </div>
  </section>
  <section class="card"><h2>🆘 Numéros utiles</h2>
    <div class="as-nums">${EMERGENCY_NUMBERS.map(([n, l]) => `<a class="as-num" href="tel:${n}"><b>${n}</b><span>${l}</span></a>`).join('')}</div>
    <p class="muted small">Gratuits depuis n’importe quel téléphone. Dans le doute, fais le 112.</p></section>
  <section class="card"><div class="row-between gap-s"><h2>💬 Phrases de secours</h2><button class="btn btn-ghost btn-sm" id="as-play" type="button">▶ Tout écouter</button></div>
    <div class="word-list flush" id="as-phrases">${KEY_PHRASES.map(([es, fr]) => wordRow({ es, fr, lang: 'es' }, { dot: false })).join('')}</div></section>`;

  const refresh = () => {
    $('#as-card', el).innerHTML = antisecheHtml(a) || '<p class="muted">Remplis tes infos ci-dessous : ta fiche en espagnol apparaîtra ici.</p>';
  };
  $$('[data-a]', el).forEach(inp => inp.addEventListener('input', () => { a[inp.dataset.a] = inp.value; Antiseche.save(a); refresh(); }));
  $$('[data-al]', el).forEach(cb => {
    cb.onchange = () => { a.allergies = $$('[data-al]:checked', el).map(x => x.dataset.al); Antiseche.save(a); refresh(); };
  });
  $('#as-clear', el).onclick = () => {
    if (!confirm('Effacer ta fiche (adresse, allergies, contact) ?')) return;
    Antiseche.clear();
    toast('Fiche effacée');
    Views.antiseche(el);
  };
  $('#as-show', el).onclick = () => {
    const html = antisecheHtml(a);
    if (!html) { toast('Remplis d’abord tes infos', 'ko'); return; }
    document.body.insertAdjacentHTML('beforeend', `<div class="modal" id="as-big" role="dialog" aria-modal="true" aria-label="Ma fiche">
      <div class="modal-box card as-card big">${html}<button class="btn btn-primary btn-lg wide" id="as-close" type="button">Fermer</button></div></div>`);
    const m = $('#as-big');
    const onEsc = e => { if (e.key === 'Escape') { e.preventDefault(); close(); } };
    const close = () => { m.remove(); document.removeEventListener('keydown', onEsc); };
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('#as-close')) close(); });
    document.addEventListener('keydown', onEsc);
    setCleanup(close);
    $('#as-close').focus();
  };
  playButton($('#as-play', el), '▶ Tout écouter', () => ({
    items: KEY_PHRASES.map(([es]) => ({ text: es })),
    nodes: $$('#as-phrases .word-row', el),
  }));
  refresh();
};

/* ================= JOURNAL ================= */
const JOURNAL_XP_WORDS = 15;   // à partir de ce nombre de mots, la page du jour rapporte 10 XP
const wordCount = s => (String(s).match(/[\p{L}\p{N}]+/gu) || []).length;
const readAloud = text => Speech.sequence(splitSentences(text).map(t => ({ text: t })), { gap: 200 });

Views.journal = el => {
  const key = todayKey(), today = Store.state.journal[key];
  let pi = today ? JOURNAL_PROMPTS.findIndex(p => p[0] === today.p) : -1;
  if (pi < 0) pi = dayIndex() % JOURNAL_PROMPTS.length;   // un sujet par jour
  const pages = Object.entries(Store.state.journal).filter(([k]) => k !== key).sort(([a], [b]) => (a < b ? 1 : -1));
  const long = { weekday: 'long', day: 'numeric', month: 'long' };
  el.innerHTML = `
  ${carnetHead()}
  ${carnetTabs('journal')}
  <section class="card">
    <div class="row-between wrap gap-s"><h2>📔 ${capitalize(formatDay(dayIndex(), long))}</h2><button class="btn btn-ghost btn-sm" id="jn-other" type="button">🔀 Autre sujet</button></div>
    <div class="jn-prompt" id="jn-prompt"></div>
    <textarea id="jn-text" class="jn-text" lang="es" rows="8" maxlength="5000" placeholder="Escribe aquí… Quelques phrases suffisent." aria-label="Ta page du jour">${esc(today ? today.x : '')}</textarea>
    ${accentBar()}
    <div class="row-between wrap gap-s"><span class="muted small" id="jn-status"></span><button class="btn btn-ghost btn-sm" id="jn-listen" type="button">🔊 Écouter mon texte</button></div>
    <p class="muted small">Pas de correction automatique : fais lire ton texte par la voix espagnole, ce qui sonne faux s’entend. Vérifie aussi les accords (el / la, -o / -a), ser ou estar, et les accents. À partir de ${JOURNAL_XP_WORDS} mots : +10 XP.</p>
  </section>
  ${pages.length ? `<h2 class="phase-title">📚 Mes pages <span class="muted small">${pages.length}</span></h2>
  <div id="jn-pages">${pages.map(([k, j]) => `<details class="card fiche">
      <summary><span class="fiche-title"><b>${capitalize(formatDay(keyToIndex(k), { ...long, year: 'numeric' }))}</b><span class="muted small" lang="es">${esc(j.p)}</span></span></summary>
      <div class="fiche-body"><p class="jn-x" lang="es">${esc(j.x)}</p>
        <div class="row gap-s wrap"><button class="btn btn-ghost btn-sm" type="button" data-jsay="${k}">🔊 Écouter</button><button class="btn btn-danger-ghost btn-sm" type="button" data-jdel="${k}">🗑️ Supprimer</button></div>
      </div></details>`).join('')}</div>`
    : '<p class="muted small center">Tes pages des jours précédents apparaîtront ici, pour les relire plus tard.</p>'}`;

  const ta = $('#jn-text', el), status = $('#jn-status', el);
  const showPrompt = () => {
    const [es, fr, hint] = JOURNAL_PROMPTS[pi];
    $('#jn-prompt', el).innerHTML = `<p class="phrase-es">${esc(es)} ${sayBtn(es)}</p><p class="muted">${esc(fr)}</p><p class="small">💡 ${esc(hint)}</p>`;
  };
  const counted = () => plural(wordCount(ta.value), 'mot');
  let timer = 0, awarded = wordCount(today ? today.x : '') >= JOURNAL_XP_WORDS;
  const save = () => {
    clearTimeout(timer);
    timer = 0;
    const x = ta.value;
    if (!x.trim()) {
      if (Store.state.journal[key]) { delete Store.state.journal[key]; Store.save(); }
      status.textContent = counted();
      return;
    }
    Store.state.journal[key] = { p: JOURNAL_PROMPTS[pi][0], x, t: Date.now() };
    Store.save();
    if (!awarded && wordCount(x) >= JOURNAL_XP_WORDS) { awarded = true; Store.addXp(10); toast('Page du jour écrite ! +10 XP', 'ok'); }
    status.textContent = `${counted()} · ✓ enregistré`;
  };
  ta.addEventListener('input', () => {
    status.textContent = `${counted()} · …`;
    clearTimeout(timer);
    timer = setTimeout(save, 700);
  });
  setCleanup(() => { if (timer) save(); });   // on quitte la page avant l'enregistrement automatique
  $('#jn-other', el).onclick = () => {
    pi = (pi + 1) % JOURNAL_PROMPTS.length;
    showPrompt();
    if (ta.value.trim()) save();
  };
  playButton($('#jn-listen', el), '🔊 Écouter mon texte', () => {
    const parts = splitSentences(ta.value);
    return { items: parts.map(text => ({ text })), nodes: parts.map(() => ta) };
  }, { gap: 200 });
  const box = $('#jn-pages', el);
  if (box) box.onclick = e => {
    const s = e.target.closest('[data-jsay]'), d = e.target.closest('[data-jdel]');
    if (s) readAloud(Store.state.journal[s.dataset.jsay].x);
    else if (d && confirm('Supprimer cette page de ton journal ?')) {
      if (timer) save();
      delete Store.state.journal[d.dataset.jdel];
      Store.save();
      Views.journal(el);
    }
  };
  status.textContent = counted();
  showPrompt();
};
