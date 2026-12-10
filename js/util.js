'use strict';
/* ===== Petits utilitaires partagés ===== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const sample = (arr, n) => shuffle(arr).slice(0, n);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

/* ----- Dates : on compte en « jours » (index entier, fuseau local) ----- */
function dayIndex(d = new Date()) { return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
function keyToIndex(k) { const [y, m, d] = String(k).split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5); }
const indexToKey = i => new Date(i * 864e5).toISOString().slice(0, 10);
const todayKey = () => indexToKey(dayIndex());
/** Entrées ['AAAA-MM-JJ', valeur] triées du jour le plus récent au plus ancien. */
const newestFirst = entries => entries.sort(([a], [b]) => (a < b ? 1 : -1));
function formatDay(i, opts = { day: 'numeric', month: 'long' }) {
  return new Date(i * 864e5).toLocaleDateString('fr-FR', { ...opts, timeZone: 'UTC' });
}
/** Élément « du jour » : stable pendant toute la journée. */
const dailyPick = (arr, salt = 0) => arr[((dayIndex() * 7 + salt) % arr.length + arr.length) % arr.length];

/* ----- Seuils partagés ----- */
const MASTERED_IVL = 21;   // jours d'intervalle à partir desquels un mot est « maîtrisé »
const LESSON_PASS = 70;    // % à atteindre pour valider une leçon
const NEW_BATCH = 10;      // nouveaux mots en plus quand on dépasse sa limite du jour

/* ----- Données texte : une ligne = des champs séparés par « | » ----- */
const parseRows = raw => raw.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => l.split('|').map(s => s.trim()));

/* ----- Comparaison des réponses ----- */
const ALT_SEP = /\s+\/\s+/;      // « a / b » = deux formes acceptées
const OPTIONAL = /\([^)]*\)/g;   // « (x) » = partie facultative
const stripAccents = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
// Ponctuation, tirets et apostrophes = espaces : « T-casual » = « T casual », « d’acord » = « d'acord »
const norm = s => String(s ?? '').toLowerCase().replace(/[…¿?¡!.,;:"«»'’`\-]/g, ' ').replace(/\s+/g, ' ').trim();
const fold = s => stripAccents(norm(s));
const ARTICLES = /^(el|la|los|las|un|una|unos|unas) /;

/** Toutes les formes acceptées d'une réponse. */
function variants(expected) {
  const list = Array.isArray(expected) ? expected : String(expected).split(ALT_SEP);
  const out = new Set();
  for (const raw of list) {
    for (const f of [raw.replace(OPTIONAL, ' '), raw.replace(/[()]/g, '')]) {
      const n = norm(f);
      if (n) out.add(n);
    }
  }
  return [...out];
}

function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}

/**
 * Vérifie une réponse tapée.
 * kind : exact | accents | article | typo | wrong | empty
 * strict = les accents comptent (grammaire, conjugaison).
 */
function checkAnswer(input, expected, { strict = false } = {}) {
  const n = norm(input);
  if (!n) return { ok: false, kind: 'empty' };
  // En mode souple, les espaces ne comptent pas (« dacord » = « d'acord »)
  const key = strict ? s => s : s => s.replace(/ /g, '');
  const raw = variants(expected);
  const vs = raw.map(key), k = key(n), ka = stripAccents(k);
  if (vs.includes(k)) return { ok: true, kind: 'exact' };
  if (vs.some(v => stripAccents(v) === ka)) return { ok: !strict, kind: 'accents' };
  if (!strict && raw.some(v => ARTICLES.test(v) && stripAccents(key(v.replace(ARTICLES, ''))) === ka)) return { ok: true, kind: 'article' };
  if (vs.some(v => v.length > 5 && levenshtein(stripAccents(v), ka) === 1)) return { ok: false, kind: 'typo' };
  return { ok: false, kind: 'wrong' };
}
const ANSWER_HINTS = { accents: 'Attention aux accents', article: 'N’oublie pas l’article', typo: 'Presque : une petite faute' };
/** Message court qui accompagne une réponse « presque juste » ('' sinon). */
const answerHint = res => ANSWER_HINTS[res.kind] || '';

/** Proportion des mots attendus retrouvés dans ce qui a été dit (reconnaissance vocale). */
function similarity(heard, expected) {
  const toks = s => fold(s).split(' ').filter(Boolean);
  const exp = toks(expected), got = toks(heard);
  if (!exp.length) return 0;
  let hit = 0;
  for (const w of exp) if (got.some(g => g === w || (w.length > 3 && levenshtein(g, w) <= 1))) hit++;
  return hit / exp.length;
}
function speechMatches(alternatives, expected) {
  const exps = variants(expected).map(v => stripAccents(v.replace(ARTICLES, '')));
  return alternatives.some(alt => {
    // Mots entiers seulement : « o » ne doit pas être reconnu dans « hola »
    const h = ` ${fold(alt).replace(ARTICLES, '')} `;
    return exps.some(e => h.includes(` ${e} `) || similarity(h, e) >= 0.8);
  });
}

/** Découpe un texte en phrases (pour les lire une à une : les longues lectures se coupent sur certains navigateurs). */
/** Découpe un texte en phrases. Un morceau qui commence par une minuscule continue la phrase
 *  précédente : « ¿Quién es el último?» o «¿Quién da la vez?» reste une seule phrase. */
function splitSentences(t) {
  // Le point après un guillemet fermant (« … ?». ) reste avec la phrase
  const parts = (String(t).match(/[^.!?…]+(?:[.!?…]+(?:[»"”][.!?…]*)?|$)/g) || []).map(s => s.trim()).filter(Boolean);
  const out = [];
  for (const p of parts) {
    if (out.length && /^[«"“(]?[a-zà-ÿ]/.test(p)) out[out.length - 1] += ' ' + p;
    else out.push(p);
  }
  return out;
}

/**
 * Compare une phrase tapée à la phrase attendue, mot à mot (accents et ponctuation ignorés).
 * html : la phrase attendue, mots manqués surlignés ; ok : tous les mots, et rien de plus.
 */
function wordDiff(input, expected) {
  const shown = String(expected).split(/\s+/).filter(Boolean);
  const want = [];   // [mot replié, index du mot affiché]
  shown.forEach((w, i) => fold(w).split(' ').filter(Boolean).forEach(k => want.push([k, i])));
  const got = fold(input).split(' ').filter(Boolean);
  // Plus longue sous-suite commune entre les mots attendus et les mots tapés
  const m = want.length, n = got.length;
  const L = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) L[i][j] = want[i][0] === got[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  }
  const found = new Set();
  for (let i = 0, j = 0; i < m && j < n;) {
    if (want[i][0] === got[j]) { found.add(i); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++;
  }
  const missed = new Set(want.filter((_, k) => !found.has(k)).map(([, i]) => i));
  return {
    html: shown.map((w, i) => (missed.has(i) ? `<mark class="miss">${esc(w)}</mark>` : esc(w))).join(' '),
    hits: found.size, total: m,
    ok: found.size === m && n === m,
    // Part juste de la phrase : les mots en trop comptent aussi comme des erreurs
    score: Math.max(m, n) ? found.size / Math.max(m, n) : 0,
  };
}

/** Deux mots de vocabulaire ont-ils un sens proche ? (même espagnol, ou un mot commun dans la traduction) */
const glossWords = s => new Set(fold(String(s).replace(OPTIONAL, ' ')).split(/[\s/']+/).filter(t => t.length >= 4));
function closeMeaning(a, b) {
  if (a.es === b.es || a.fr === b.fr) return true;
  const wa = glossWords(a.fr);
  for (const t of glossWords(b.fr)) if (wa.has(t)) return true;
  return false;
}

/* ----- Petits morceaux d'interface ----- */
function sayBtn(text, lang = 'es', cls = '') {
  return `<button type="button" class="say ${cls}" data-say="${esc(text)}" data-lang="${lang}" title="Écouter" aria-label="Écouter">🔊</button>`;
}
/** Fenêtre par-dessus la page, une seule à la fois. Elle se ferme par un bouton [data-close], un clic à côté,
    Échap ou un changement de page (app.js). aria : son nom (aria-label ou aria-labelledby). */
function openModal(id, html, aria, cls = '') {
  closeModal();
  document.body.insertAdjacentHTML('beforeend', `<div class="modal" id="${id}" role="dialog" aria-modal="true" ${aria}><div class="modal-box card ${cls}">${html}</div></div>`);
  const m = $('#' + id);
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(); });
  m.querySelector('[data-close]')?.focus();
}
function closeModal() { $('.modal')?.remove(); }
/** Boutons 🔊 et 🐢 (plus lentement) des exercices à l'oreille : #<p>play et #<p>slow. */
const listenBtns = (p = '') => `<div class="listen-btns"><button type="button" class="btn-round" id="${p}play" title="Écouter">🔊</button><button type="button" class="btn-round soft" id="${p}slow" title="Plus lentement">🐢</button></div>`;
function progressBar(p, cls = '') {
  const pct = Math.round(Math.max(0, Math.min(1, p || 0)) * 100);
  return `<div class="bar ${cls}" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>`;
}
const levelBadge = l => `<span class="badge lvl-${l.toLowerCase()}">${l}</span>`;
/** Genre d'un nom espagnol (« fém. », « masc. pl. »…) ; rien pour les autres mots. */
function genderBadge(w) {
  if (!w.gender) return '';
  const parts = w.gender.split('/');
  const label = parts.map(g => (g[0] === 'f' ? 'fém.' : 'masc.') + (g.endsWith('pl') ? ' pl.' : '')).join(' / ');
  let title = `Nom ${parts.map(g => (g[0] === 'f' ? 'féminin' : 'masculin') + (g.endsWith('pl') ? ' pluriel' : '')).join(' ou ')} en espagnol`;
  if (w.gender === 'f' && /^(el|un) /i.test(w.es)) title += ' (« el » devant un a- accentué, comme el agua)';
  return `<span class="gender" title="${title}">${label}</span>`;
}

/** Bandeau de résultat vert / rouge. */
function feedbackBox(ok, title, body = '', btns = '') {
  return `<div class="feedback ${ok ? 'ok' : 'ko'}"><div class="fb-text"><b>${title}</b>${body ? `<div>${body}</div>` : ''}</div>${btns ? `<div class="fb-btns">${btns}</div>` : ''}</div>`;
}
/** Verrouille des boutons de choix : la/les bonne(s) en vert, le mauvais choix en rouge. */
function revealChoice(buttons, isCorrect, chosen) {
  buttons.forEach((b, j) => {
    b.disabled = true;
    if (isCorrect(j)) b.classList.add('correct'); else if (j === chosen) b.classList.add('wrong');
  });
}
/** Champ de réponse (espagnol par défaut) : sans correction automatique ni majuscule forcée. */
const answerInput = (attrs = '', lang = 'es') => `<input type="text" lang="${lang}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${attrs}>`;

/** Chiffre 1 à 9 d'une touche, y compris en AZERTY sans Maj (la touche « & » = 1) et au pavé numérique ; 0 sinon. */
function digitKey(e) {
  const m = /^(?:Digit|Numpad)([1-9])$/.exec(e.code || '');
  if (m) return +m[1];
  return /^[1-9]$/.test(e.key) ? +e.key : 0;
}

const ACCENTS = {
  es: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
  ca: ['à', 'è', 'é', 'í', 'ï', 'ò', 'ó', 'ú', 'ü', 'ç', '·'],
};
const accentBar = (lang = 'es') => `<div class="accent-bar" aria-label="Caractères spéciaux">${(ACCENTS[lang] || ACCENTS.es).map(c => `<button type="button" class="acc" data-acc="${c}" tabindex="-1">${c}</button>`).join('')}${lang === 'es' ? `<span class="acc-hint hover-only">Au clavier : a' → á, e' → é… n~ → ñ</span>` : ''}</div>`;

/* Sur ordinateur, dans un champ en espagnol : a' → á, e' → é, i' → í, o' → ó, u' → ú, n~ → ñ, u: → ü.
   (Une apostrophe après une voyelle n'existe jamais en espagnol : aucun risque de fausse correction.) */
const ACCENT_KEYS = {
  "'": { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', A: 'Á', E: 'É', I: 'Í', O: 'Ó', U: 'Ú' },
  '~': { n: 'ñ', N: 'Ñ' },
  ':': { u: 'ü', U: 'Ü' },
};
ACCENT_KEYS['’'] = ACCENT_KEYS["'"];
const TEXT_FIELD = 'input[type=text], input:not([type]), textarea';   // les champs où l'on écrit
// En phase de capture : la lettre est déjà remplacée quand le champ reçoit l'événement (et l'enregistre)
document.addEventListener('input', e => {
  const inp = e.target;
  if (!inp.matches?.(TEXT_FIELD) || inp.lang !== 'es' || e.inputType !== 'insertText') return;
  const pos = inp.selectionStart;
  if (pos == null || pos < 2 || pos !== inp.selectionEnd) return;
  const v = inp.value, rep = ACCENT_KEYS[v[pos - 1]]?.[v[pos - 2]];
  if (!rep) return;
  inp.value = v.slice(0, pos - 2) + rep + v.slice(pos);
  inp.setSelectionRange(pos - 1, pos - 1);
}, true);

let lastInput = null;   // remis à null à chaque changement de page (app.js)
document.addEventListener('focusin', e => {
  if (e.target.matches(TEXT_FIELD)) lastInput = e.target;
});
// Empêche le bouton d'accent de voler le focus (le clavier mobile reste ouvert)
document.addEventListener('pointerdown', e => { if (e.target.closest('.acc')) e.preventDefault(); });
document.addEventListener('click', e => {
  const b = e.target.closest('.acc');
  if (!b) return;
  let inp = lastInput && lastInput.isConnected && !lastInput.disabled ? lastInput : null;
  if (!inp) inp = [...(b.closest('section, form, .card, .session')?.querySelectorAll(TEXT_FIELD) || [])].find(x => !x.disabled);
  if (!inp) return;
  const s = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? inp.value.length;
  const c = b.dataset.acc;
  inp.value = inp.value.slice(0, s) + c + inp.value.slice(en);
  inp.focus();
  inp.setSelectionRange(s + c.length, s + c.length);
  inp.dispatchEvent(new Event('input', { bubbles: true }));
});

function toast(msg, cls = '') {
  const box = $('#toasts');
  if (!box) return;
  const t = document.createElement('div');
  t.className = 'toast ' + cls;
  t.textContent = msg;
  box.appendChild(t);
  setTimeout(() => t.classList.add('out'), 2600);
  setTimeout(() => t.remove(), 3100);
}
