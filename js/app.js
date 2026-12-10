'use strict';
/* ===== Routeur, navigation et événements globaux ===== */

let currentCleanup = null;
function setCleanup(fn) {
  const prev = currentCleanup;
  currentCleanup = prev ? () => { prev(); fn(); } : fn;
}

// alt : chiffre du raccourci Alt + chiffre (0 = 10)
const NAV = [
  { href: '#/', icon: '🏠', label: 'Accueil', key: '', alt: 1 },
  { href: '#/vocab', icon: '📚', label: 'Vocabulaire', key: 'vocab', alt: 2 },
  { href: '#/grammar', icon: '📖', label: 'Grammaire', key: 'grammar', alt: 3 },
  { href: '#/conj', icon: '🔁', label: 'Conjugaison', key: 'conj', alt: 4 },
  { href: '#/dialogues', icon: '💬', label: 'Dialogues', key: 'dialogues', alt: 5 },
  { href: '#/lectures', icon: '📰', label: 'Lectures', key: 'lectures', alt: 6, sideOnly: true },
  { href: '#/culture', icon: '🎭', label: 'Culture & sorties', key: 'culture', sideOnly: true },
  { href: '#/carnet', icon: '📓', label: 'Mon carnet', key: 'carnet', sideOnly: true },
  { href: '#/missions', icon: '🎯', label: 'Missions', key: 'missions', alt: 7, sideOnly: true },
  { href: '#/plan', icon: '🗓️', label: 'Mon plan', key: 'plan', alt: 8, sideOnly: true },
  { href: '#/progress', icon: '📈', label: 'Progrès', key: 'progress', alt: 9, sideOnly: true },
  { href: '#/settings', icon: '⚙️', label: 'Réglages', key: 'settings', alt: 10, sideOnly: true },
];

const ROUTES = [
  [/^$/, el => Views.home(el), ''],
  [/^vocab$/, el => Views.vocab(el), 'vocab'],
  [/^vocab\/([\w-]+)$/, (el, m) => Views.theme(el, m[1]), 'vocab'],
  [/^study\/(\w+)\/([\w-]+)$/, (el, m, q) => Views.study(el, m[1], m[2], q), m => ({ review: '', hard: 'progress', errors: 'progress', [MINE]: 'carnet' }[m[2]] ?? 'vocab')],
  [/^grammar$/, el => Views.grammar(el), 'grammar'],
  [/^grammar\/([\w-]+)$/, (el, m) => Views.lesson(el, m[1]), 'grammar'],
  [/^conj(?:\/(table|drill))?(?:\/(.*))?$/, (el, m) => Views.conj(el, m[1] || 'table', m[2] ? decodeURIComponent(m[2]) : ''), 'conj'],
  [/^dialogues$/, el => Views.dialogues(el), 'dialogues'],
  [/^dialogues\/([\w-]+)$/, (el, m) => Views.dialogue(el, m[1]), 'dialogues'],
  [/^phrases\/(\w+)\/([\w-]+)$/, (el, m) => Views.phrases(el, m[1], m[2]), 'dialogues'],
  [/^lectures$/, el => Views.lectures(el), 'lectures'],
  [/^lectures\/([\w-]+)$/, (el, m) => Views.lecture(el, m[1]), 'lectures'],
  [/^culture$/, el => Views.culture(el), 'culture'],
  [/^culture\/barcelone$/, el => Views.barcelone(el), 'culture'],
  [/^carnet$/, el => Views.mine(el), 'carnet'],
  [/^carnet\/antiseche$/, el => Views.antiseche(el), 'carnet'],
  [/^carnet\/journal$/, el => Views.journal(el), 'carnet'],
  [/^erreurs$/, el => Views.errors(el), 'progress'],
  [/^chiffres$/, el => Views.chiffres(el), 'vocab'],
  [/^test$/, el => Views.levelTest(el), 'progress'],
  [/^test\/go$/, el => Views.levelTestRun(el), 'progress'],
  [/^missions$/, el => Views.missions(el), 'missions'],
  [/^plan$/, el => Views.plan(el), 'plan'],
  [/^progress$/, el => Views.progress(el), 'progress'],
  [/^settings$/, el => Views.settings(el), 'settings'],
];

/** Construit les deux barres de navigation une seule fois ; route() ne fait que changer l'onglet actif. */
function renderNav() {
  const link = (n, hint) => `<a href="${n.href}" data-key="${n.key}"${hint && n.alt ? ` title="${n.label} (Alt+${n.alt % 10})"` : ''}><span class="ni">${n.icon}</span><span>${n.label}</span></a>`;
  $('#nav').innerHTML = NAV.map(n => link(n, true)).join('');
  $('#bottom-nav').innerHTML = NAV.filter(n => !n.sideOnly).map(n => link(n)).join('');
}
function setActiveNav(section) {
  $$('#nav a, #bottom-nav a').forEach(a => a.classList.toggle('active', a.dataset.key === section));
}

const xpPillHtml = () => `⭐ ${Store.todayXp()}<small>/${Store.settings.goal}</small>`;
function renderTopStats() {
  const days = daysToDeparture();
  const dLabel = days > 0 ? `J-${days}` : days === 0 ? 'Jour J' : `J+${-days}`;
  $('#top-stats').innerHTML = `
    <a class="pill" href="#/plan" title="Jours avant le départ">✈️ ${dLabel}</a>
    <a class="pill" href="#/progress" title="Jours de suite">🔥 ${Store.streak()}</a>
    <a class="pill" href="#/progress" id="xp-pill" title="XP aujourd’hui / objectif">${xpPillHtml()}</a>`;
}

/* ----- Installation comme application (ordinateur, Android) ----- */
let installEvt = null;
const isInstalled = () => navigator.standalone === true
  || matchMedia('(display-mode: standalone), (display-mode: window-controls-overlay), (display-mode: minimal-ui)').matches;
function installHtml() {
  if (isInstalled()) return '<p>✅ Tu utilises l’application installée.</p>';
  if (installEvt) return '<button class="btn btn-primary" type="button" data-install>💻 Installer sur cet appareil</button>';
  return `<ul class="steps small">
    <li><b>Ordinateur (Edge ou Chrome)</b> : clique sur l’icône « Installer » à droite de la barre d’adresse, ou menu ⋯ → Applications → Installer.</li>
    <li><b>iPhone (Safari)</b> : bouton Partager → « Sur l’écran d’accueil ».</li>
    <li><b>Android (Chrome)</b> : menu ⋮ → « Installer l’application ».</li></ul>`;
}
function renderInstall() {
  $('#install-btn').hidden = !installEvt;
  const zone = $('#install-zone');
  if (zone) zone.innerHTML = installHtml();
}
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();   // on propose notre propre bouton
  installEvt = e;
  renderInstall();
});
window.addEventListener('appinstalled', () => {
  installEvt = null;
  renderInstall();
  toast('Application installée ✓ Retrouve-la dans le menu Démarrer ou sur ton écran d’accueil.', 'ok');
});
document.addEventListener('click', async e => {
  if (!e.target.closest('[data-install]') || !installEvt) return;
  const evt = installEvt;
  installEvt = null;
  evt.prompt();
  const { outcome } = await evt.userChoice;
  if (outcome !== 'accepted') installEvt = evt;
  renderInstall();
});

/* ----- Raccourcis clavier ----- */
const SHORTCUTS = [
  ['<kbd>Alt</kbd> + <kbd>1</kbd> … <kbd>9</kbd>, <kbd>0</kbd>', 'Aller à une rubrique du menu'],
  ['<kbd>/</kbd>', 'Chercher un mot'],
  ['<kbd>?</kbd>', 'Afficher ou masquer cette aide'],
  ['<kbd>Échap</kbd>', 'Quitter la séance en cours, fermer cette fenêtre'],
  ['<kbd>Espace</kbd>', 'Retourner une carte, parler (prononciation)'],
  ['<kbd>Entrée</kbd>', 'Valider, passer à la suite'],
  ['<kbd>⌫</kbd>', 'Retirer le dernier mot (phrases à reconstruire)'],
  ['<kbd>1</kbd> … <kbd>4</kbd>', 'Noter une carte, choisir une réponse de QCM'],
  ["<kbd>a'</kbd> <kbd>e'</kbd> <kbd>i'</kbd> <kbd>o'</kbd> <kbd>u'</kbd>", 'á é í ó ú, en tapant une réponse en espagnol'],
  ['<kbd>n~</kbd> <kbd>u:</kbd>', 'ñ et ü'],
];
function openHelp() {
  if ($('#kbd-help')) return;
  document.body.insertAdjacentHTML('beforeend', `
    <div class="modal" id="kbd-help" role="dialog" aria-modal="true" aria-labelledby="kbd-title">
      <div class="modal-box card">
        <div class="row-between"><h2 id="kbd-title">⌨️ Raccourcis clavier</h2><button class="icon-btn" id="kbd-close" type="button" aria-label="Fermer">✕</button></div>
        <table class="kbd-tbl">${SHORTCUTS.map(([k, d]) => `<tr><td>${k}</td><td>${d}</td></tr>`).join('')}</table>
        <p class="muted small">Les chiffres marchent aussi sans Maj sur un clavier AZERTY.</p>
      </div>
    </div>`);
  const m = $('#kbd-help');
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('#kbd-close')) closeHelp(); });
  $('#kbd-close').focus();
}
function closeHelp() { $('#kbd-help')?.remove(); }

document.addEventListener('keydown', e => {
  if (e.defaultPrevented || e.repeat) return;
  if (e.key === 'Escape' && $('#kbd-help')) { e.preventDefault(); closeHelp(); return; }
  // Alt + chiffre (Alt Gr = Ctrl + Alt : ignoré)
  if (e.altKey && !e.ctrlKey && !e.metaKey) {
    const n = /^(Digit|Numpad)0$/.test(e.code) ? 10 : digitKey(e);
    const target = n && NAV.find(x => x.alt === n);
    if (target) { e.preventDefault(); closeHelp(); location.hash = target.href; }
    return;
  }
  if (e.ctrlKey || e.metaKey || (e.target instanceof Element && e.target.matches('input, textarea, select, [contenteditable]'))) return;
  if (e.key === '?') { e.preventDefault(); if ($('#kbd-help')) closeHelp(); else openHelp(); return; }
  if (e.key === '/' && !document.body.classList.contains('in-session')) {
    e.preventDefault();
    if ($('#q')) { $('#q').focus(); return; }
    window.addEventListener('hashchange', () => $('#q')?.focus(), { once: true });
    location.hash = '#/vocab';
  }
});

function route() {
  if (currentCleanup) { try { currentCleanup(); } catch (e) { console.warn(e); } }
  currentCleanup = null;
  Speech.stop();
  lastInput = null;
  const [path, qs] = location.hash.replace(/^#\/?/, '').split('?');
  const el = $('#app');
  el.innerHTML = '';
  let section = '';
  const r = ROUTES.find(([re]) => re.test(path));
  try {
    if (!r) throw new Error('route inconnue : ' + path);
    const [re, view, sec] = r;
    const m = path.match(re);
    section = typeof sec === 'function' ? sec(m) : sec;
    view(el, m, new URLSearchParams(qs || ''));
  } catch (e) {
    // Adresse mal formée (ex. %E9 tronqué) ou écran en erreur : on affiche une page, jamais un écran vide
    if (r) console.error(e);
    Views.notFound(el);
  }
  setActiveNav(section);
  renderTopStats();
  window.scrollTo(0, 0);
}

/* ----- Événements globaux ----- */
document.addEventListener('click', e => {
  const say = e.target.closest('[data-say]');
  if (say) {
    e.preventDefault();
    Speech.speak(say.dataset.say, { lang: say.dataset.lang || 'es' });
    return;
  }
  const em = e.target.closest('.lesson-body em');
  if (em) Speech.speak(em.textContent);
});

document.addEventListener('xp', e => {
  const { before, after } = e.detail;
  if (before === 0) renderTopStats();          // premier XP du jour : la série change aussi
  const pill = $('#xp-pill');
  if (!pill) return;
  pill.innerHTML = xpPillHtml();
  pill.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 450 });
  const goal = Store.settings.goal;
  if (before < goal && after >= goal) toast(`🎉 Objectif du jour atteint : ${goal} XP ! ¡Enhorabuena!`, 'ok');
});

// Une autre fenêtre de l'app a enregistré : on met à jour les compteurs du haut
document.addEventListener('store-sync', renderTopStats);

window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', () => {
  renderNav();
  $('#kbd-btn').onclick = openHelp;
  route();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
});
