'use strict';
/* ===== Sauvegarde locale de la progression (localStorage) ===== */

const Store = (() => {
  const KEY = 'rumbo-a-barcelona-v1';

  const defaults = () => ({
    v: 1,
    created: todayKey(),
    settings: {
      name: '',
      departure: '2027-01-04',
      planStart: '',
      goal: 50,
      newPerDay: 10,
      direction: 'mix',
      autoplay: true,
      rate: 0.9,
      voice: '',
      conjTenses: ['pres'],
      conjGroup: 'all',
    },
    cards: {},      // id du mot -> état de répétition espacée
    skills: {},     // id du mot -> { r: reconnaissance, p: restitution (1 = dernière réponse juste), t : date (ms) }
    dictee: {},     // id du thème (ou « ph:… » pour les phrases) -> meilleur score de dictée (%)
    xp: {},         // 'AAAA-MM-JJ' -> XP gagnés ce jour-là
    newSeen: {},    // 'AAAA-MM-JJ' -> nouveaux mots découverts
    lessons: {},    // id leçon -> meilleur score (%)
    dialogues: {},  // id dialogue -> true quand terminé
    readings: {},   // id lecture -> true quand lue (quiz réussi)
    missions: {},   // id mission sur place -> true quand accomplie
    places: {},     // id sortie à Barcelone -> true quand faite
    mine: {},       // « mine::… » -> mot ajouté soi-même { es, fr, ex, t } ; { x: 1, t } une fois supprimé
    errors: {},     // id du mot -> date de la dernière erreur (ms), en négatif quand le mot a été réussi depuis
    journal: {},    // 'AAAA-MM-JJ' -> page du journal { p : sujet, x : texte, t }
    tests: {},      // 'AAAA-MM-JJ' -> test de niveau : % de réussite en A1, A2, B1, B2
  });

  const DATE = /^\d{4}-\d{2}-\d{2}$/;
  const CARD_FIELDS = ['ivl', 'ease', 'reps', 'lapses', 'due', 't'];
  // Codes de transfert : score d'un mot = [r + 2 × p, minutes depuis le 1ᵉʳ janvier 2026] (plus court que des ms)
  const SKILL_EPOCH = Date.UTC(2026, 0, 1);
  const skillToCode = k => [k.r + 2 * k.p, Math.floor((k.t - SKILL_EPOCH) / 6e4)];
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const isNum = x => typeof x === 'number' && Number.isFinite(x);
  const entries = x => Object.entries(isObj(x) ? x : {});
  const str = (x, max) => (typeof x === 'string' ? x.trim().slice(0, max) : '');
  const MINE_ID = /^mine::[a-z0-9]+$/;
  const ERRORS_KEPT = 90 * 864e5;   // une erreur plus vieille ne sert plus (la liste montre 30 jours)
  const testSum = a => a.reduce((x, y) => x + y, 0);

  /** Ne garde que des valeurs du bon type : une sauvegarde abîmée ou piégée
      ne peut ni bloquer l'app ni injecter du HTML dans les pages. */
  function sanitize(raw) {
    const d = defaults();
    if (!isObj(raw) || raw.v !== 1) return d;
    const ds = d.settings, rs = isObj(raw.settings) ? raw.settings : {};
    const pick = (k, ok) => (ok(rs[k]) ? rs[k] : ds[k]);
    const settings = {
      name: typeof rs.name === 'string' ? rs.name.slice(0, 30) : ds.name,
      departure: pick('departure', x => DATE.test(x)),
      planStart: pick('planStart', x => x === '' || DATE.test(x)),
      goal: pick('goal', x => isNum(x) && x > 0),
      newPerDay: pick('newPerDay', x => Number.isInteger(x) && x > 0),
      direction: pick('direction', x => ['mix', 'es-fr', 'fr-es'].includes(x)),
      autoplay: pick('autoplay', x => typeof x === 'boolean'),
      rate: pick('rate', x => isNum(x) && x >= 0.5 && x <= 1.5),
      voice: pick('voice', x => typeof x === 'string'),
      conjTenses: Array.isArray(rs.conjTenses) ? rs.conjTenses.filter(x => typeof x === 'string') : ds.conjTenses,
      conjGroup: pick('conjGroup', x => ['all', 'irr', 'sc', 'reg'].includes(x)),
    };
    const cards = {};
    for (const [id, rc] of entries(raw.cards)) {
      // Forme compacte des codes de transfert : [ivl, ease, reps, lapses, due, t]
      const c = Array.isArray(rc) ? Object.fromEntries(CARD_FIELDS.map((k, i) => [k, rc[i]])) : rc;
      if (isObj(c) && CARD_FIELDS.slice(0, 5).every(k => isNum(c[k]))) {
        // t = dernière modification (ms) ; les anciennes sauvegardes n'avaient que le jour (last) ou l'échéance
        const t = isNum(c.t) ? c.t : (isNum(c.last) ? c.last : c.due) * 864e5;
        cards[id] = { ivl: c.ivl, ease: c.ease, reps: c.reps, lapses: c.lapses, due: c.due, t };
      }
    }
    // Reconnaissance (r) et restitution (p) : 1 si la dernière réponse était juste ; t = date de la dernière réponse
    const skills = {};
    const addSkill = (id, r, p, t) => { if ([r, p, t].every(isNum)) skills[id] = { r: r ? 1 : 0, p: p ? 1 : 0, t }; };
    const fromCode = (id, rp, min) => { if (isNum(rp) && isNum(min)) addSkill(id, rp & 1, rp & 2, SKILL_EPOCH + min * 6e4); };
    for (const [id, s] of entries(raw.skills)) if (isObj(s)) addSkill(id, s.r, s.p, s.t);
    // Code de transfert : le score suit la carte du mot, ou se trouve dans « sk » pour un mot sans carte
    for (const [id, rc] of entries(raw.cards)) if (Array.isArray(rc)) fromCode(id, rc[6], rc[7]);
    for (const [id, a] of entries(raw.sk)) if (Array.isArray(a)) fromCode(id, a[0], a[1]);
    if (raw.skills === undefined && raw.sk === undefined) {
      // Sauvegarde d'avant la séparation : un mot réussi en cartes mémoire compte comme reconnu
      for (const [id, c] of Object.entries(cards)) if (c.reps > 0) skills[id] = { r: 1, p: 0, t: c.t };
    }
    const flags = x => Object.fromEntries(entries(x).filter(([, done]) => done).map(([k]) => [k, true]));
    const numbers = (x, fix = n => n) => Object.fromEntries(entries(x).filter(([, n]) => isNum(n)).map(([k, n]) => [k, fix(n)]));
    const percent = n => Math.max(0, Math.min(100, Math.round(n)));
    // Mes mots, journal : un élément supprimé garde une trace datée { x: 1, t } (voir removeEntry),
    // pour que la fusion avec un autre appareil ou une autre fenêtre ne le fasse pas revenir
    const mine = {};
    for (const [id, m] of entries(raw.mine)) {
      if (!MINE_ID.test(id) || !isObj(m) || !isNum(m.t)) continue;
      if (m.x === 1) { mine[id] = { x: 1, t: m.t }; continue; }
      const es = str(m.es, 120), fr = str(m.fr, 160);
      if (es && fr) mine[id] = { es, fr, ex: str(m.ex, 300), t: m.t };
    }
    const journal = {};
    for (const [k, j] of entries(raw.journal)) {
      if (!DATE.test(k) || !isObj(j) || !isNum(j.t)) continue;
      if (j.x === 1) journal[k] = { x: 1, t: j.t };
      else if (typeof j.x === 'string' && j.x.trim()) journal[k] = { p: str(j.p, 200), x: j.x.slice(0, 5000), t: j.t };
    }
    const tests = {};
    for (const [k, a] of entries(raw.tests)) if (DATE.test(k) && Array.isArray(a) && a.length === 4 && a.every(isNum)) tests[k] = a.map(percent);
    const recent = Date.now() - ERRORS_KEPT;
    return {
      v: 1,
      created: DATE.test(raw.created) ? raw.created : d.created,
      settings,
      cards,
      skills,
      dictee: numbers(raw.dictee, percent),
      xp: numbers(raw.xp),
      newSeen: numbers(raw.newSeen),
      lessons: numbers(raw.lessons, percent),
      dialogues: flags(raw.dialogues),
      readings: flags(raw.readings),
      missions: flags(raw.missions),
      places: flags(raw.places),
      mine,
      errors: Object.fromEntries(entries(raw.errors).filter(([, t]) => isNum(t) && Math.abs(t) > recent)),
      journal,
      tests,
    };
  }

  function load() {
    try { return sanitize(JSON.parse(localStorage.getItem(KEY))); }
    catch (e) { console.warn('Lecture de la sauvegarde impossible', e); return defaults(); }
  }

  /** Fusionne la progression b dans a sans rien perdre, et compte ce que b a apporté.
      Chaque mot garde sa version la plus récente (à égalité, celle de a) ; XP, nouveaux mots et scores : le maximum par jour. */
  function merge(a, b) {
    const n = { cards: 0, lessons: 0, dialogues: 0, readings: 0, missions: 0, places: 0, dictee: 0, mine: 0, journal: 0, tests: 0 };
    const words = new Set();   // mots mis à jour (révision ou score)
    const cards = { ...a.cards };
    for (const [id, c] of Object.entries(b.cards)) {
      if (!cards[id] || c.t > cards[id].t) { cards[id] = c; words.add(id); }
    }
    // Reconnaissance et restitution : la réponse la plus récente l'emporte
    const skills = { ...a.skills };
    for (const [id, s] of Object.entries(b.skills)) {
      const o = skills[id];
      if (o && s.t <= o.t) continue;
      skills[id] = s;
      if (!o || s.r !== o.r || s.p !== o.p) words.add(id);
    }
    n.cards = words.size;
    const max = (x, y, count) => {
      const out = { ...x };
      for (const [k, v] of Object.entries(y)) {
        if (v > (out[k] ?? -Infinity)) { out[k] = v; if (count) n[count]++; }
      }
      return out;
    };
    const union = key => {
      const out = { ...a[key] };
      for (const k of Object.keys(b[key])) if (!out[k]) { out[k] = true; n[key]++; }
      return out;
    };
    // Mes mots, journal : la version la plus récente de chaque élément (ajout, modification ou suppression)
    const newest = key => {
      const out = { ...a[key] };
      for (const [k, v] of Object.entries(b[key])) {
        if (out[k] && v.t <= out[k].t) continue;
        out[k] = v;
        if (v.x !== 1) n[key]++;   // une suppression ne compte pas comme un apport
      }
      return out;
    };
    // Erreurs : la plus récente (ratée ou réussie depuis) l'emporte
    const errors = { ...a.errors };
    for (const [id, t] of Object.entries(b.errors)) if (!(id in errors) || Math.abs(t) > Math.abs(errors[id])) errors[id] = t;
    // Tests de niveau : deux tests le même jour, on garde le meilleur
    const tests = { ...a.tests };
    for (const [k, v] of Object.entries(b.tests)) if (!tests[k] || testSum(v) > testSum(tests[k])) { tests[k] = v; n.tests++; }
    const sa = a.settings, sb = b.settings;
    const settings = {
      ...sa,   // voix, vitesse, objectif… restent propres à chaque appareil
      name: sa.name || sb.name,
      planStart: sa.planStart || sb.planStart,
      departure: sa.departure === defaults().settings.departure ? sb.departure : sa.departure,
    };
    return {
      state: {
        v: 1, created: a.created < b.created ? a.created : b.created, settings, cards, skills,
        dictee: max(a.dictee, b.dictee, 'dictee'),
        xp: max(a.xp, b.xp), newSeen: max(a.newSeen, b.newSeen), lessons: max(a.lessons, b.lessons, 'lessons'),
        dialogues: union('dialogues'), readings: union('readings'), missions: union('missions'), places: union('places'),
        mine: newest('mine'), errors, journal: newest('journal'), tests,
      },
      changes: n,
    };
  }

  /* ----- Code de transfert : texte compact (JSON compressé, en base64) à copier d'un appareil à l'autre ----- */
  const toB64 = bytes => {
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  const fromB64 = str => Uint8Array.from(atob(str.replace(/-/g, '+').replace(/_/g, '/')), ch => ch.charCodeAt(0));
  const gzip = async (bytes, Stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new Stream('gzip'))).arrayBuffer());
  const CODE = /RUMBO-([jz])-([\w-]+)/;

  async function decodeCode([, kind, data]) {
    let bytes = fromB64(data);
    if (kind === 'z') {
      if (typeof DecompressionStream !== 'function') throw new Error('Code illisible : ce navigateur est trop ancien.');
      bytes = await gzip(bytes, DecompressionStream);
    }
    return new TextDecoder().decode(bytes);
  }

  let pending = false;
  function write() {
    pending = false;
    try { localStorage.setItem(KEY, JSON.stringify(api.state)); } catch (e) { console.warn(e); }
  }

  const api = {
    state: load(),
    /** Enregistre à la fin de la tâche en cours : plusieurs modifications d'affilée = une seule écriture. */
    save() {
      if (pending) return;
      pending = true;
      queueMicrotask(write);
    },
    get settings() { return api.state.settings; },
    set(key, value) { api.state.settings[key] = value; api.save(); },

    addXp(n) {
      if (!n) return;
      const k = todayKey();
      const before = api.state.xp[k] || 0;
      api.state.xp[k] = before + n;
      api.save();
      document.dispatchEvent(new CustomEvent('xp', { detail: { before, after: before + n } }));
    },
    todayXp() { return api.state.xp[todayKey()] || 0; },
    totalXp() { return Object.values(api.state.xp).reduce((a, b) => a + b, 0); },
    streak() {
      const xp = api.state.xp;
      let i = dayIndex();
      if (!xp[indexToKey(i)]) i--;           // la série tient tant qu'on a joué hier
      let c = 0;
      while (xp[indexToKey(i)]) { c++; i--; }
      return c;
    },
    newSeenToday() { return api.state.newSeen[todayKey()] || 0; },
    markNewSeen() { const k = todayKey(); api.state.newSeen[k] = api.newSeenToday() + 1; api.save(); },
    /** Nouveaux mots qu'on peut encore découvrir aujourd'hui. */
    newQuota() { return Math.max(0, api.state.settings.newPerDay - api.newSeenToday()); },
    lessonPassed(id) { return (api.state.lessons[id] ?? 0) >= LESSON_PASS; },
    /** Réponse à un exercice de vocabulaire. kind : 'r' (reconnaître : QCM, dictée, carte espagnol → français)
        ou 'p' (restituer : écriture, prononciation, carte français → espagnol). */
    markSkill(id, kind, ok) {
      const s = api.state.skills[id] ||= { r: 0, p: 0, t: 0 };
      s[kind] = ok ? 1 : 0;
      s.t = Date.now();
      api.save();
    },
    /** Mot raté (wrong) : il entre dans « Revoir mes erreurs » ; réussi ensuite : il en sort. */
    markError(id, wrong) {
      const e = api.state.errors;
      if (wrong) e[id] = Date.now();
      else if (e[id] > 0) e[id] = -Date.now();
      else return;
      api.save();
    },
    /** Garde le meilleur score (%) d'une leçon (store = 'lessons') ou d'une dictée ('dictee') ; renvoie l'ancien. */
    saveBest(store, key, pct) {
      const prev = api.state[store][key];
      if (prev == null || pct > prev) { api.state[store][key] = pct; api.save(); }
      return prev;
    },
    /** Test de niveau du jour : deux tests le même jour, le meilleur compte (comme à la fusion). */
    saveTest(day, pct) {
      const prev = api.state.tests[day];
      if (!prev || testSum(pct) > testSum(prev)) { api.state.tests[day] = pct; api.save(); }
    },
    /** Pages du journal, sans celles qui ont été supprimées : [['AAAA-MM-JJ', { p, x, t }], …]. */
    journalPages() { return Object.entries(api.state.journal).filter(([, j]) => j.x !== 1); },
    /** Supprime un mot de Mes mots (store = 'mine') ou une page du journal ('journal'). Une trace datée reste :
        la fusion avec un autre appareil ou une autre fenêtre ne le fera pas revenir. */
    removeEntry(store, id) {
      api.state[store][id] = { x: 1, t: Date.now() };
      if (store === 'mine') for (const k of ['cards', 'skills', 'errors']) delete api.state[k][id];
      api.save();
    },
    planStart() { return api.state.settings.planStart || api.state.created; },

    exportJson() { return JSON.stringify(api.state, null, 2); },
    /** Fusionne une progression exportée (fichier ou code) avec celle-ci. Renvoie ce qui a changé. */
    mergeJson(txt) {
      let o;
      try { o = JSON.parse(txt); } catch { o = null; }
      if (!isObj(o) || o.v !== 1 || !isObj(o.cards)) throw new Error('Ce n’est pas une progression Rumbo a Barcelona.');
      const { state, changes } = merge(api.state, sanitize(o));
      api.state = state;
      write();
      return changes;
    },

    /** Code à copier sur l'autre appareil : progression seulement (pas les réglages de voix, etc.).
        Le journal n'y est pas (trop long pour une messagerie) : il passe par le fichier de sauvegarde. */
    async transferCode() {
      const s = api.state, st = s.settings;
      const data = {
        v: 1, created: s.created,
        settings: { name: st.name, departure: st.departure, planStart: st.planStart },
        // Le score d'un mot suit sa carte : ne pas répéter les ~1 500 identifiants garde le code assez court pour une messagerie
        cards: Object.fromEntries(Object.entries(s.cards).map(([id, c]) => {
          const k = s.skills[id];
          return [id, [c.ivl, +c.ease.toFixed(2), c.reps, c.lapses, c.due, c.t, ...(k ? skillToCode(k) : [])]];
        })),
        sk: Object.fromEntries(Object.entries(s.skills).filter(([id]) => !s.cards[id]).map(([id, k]) => [id, skillToCode(k)])),
        dictee: s.dictee,
        xp: s.xp, newSeen: s.newSeen, lessons: s.lessons, dialogues: s.dialogues, readings: s.readings, missions: s.missions, places: s.places,
        mine: s.mine, errors: s.errors, tests: s.tests,
      };
      let bytes = new TextEncoder().encode(JSON.stringify(data)), kind = 'j';
      if (typeof CompressionStream === 'function') { bytes = await gzip(bytes, CompressionStream); kind = 'z'; }
      return `RUMBO-${kind}-${toB64(bytes)}`;
    },
    async mergeCode(text) {
      // Le code peut arriver entouré de texte, ou coupé en plusieurs lignes par une messagerie
      const raw = String(text);
      const found = [raw, raw.replace(/\s+/g, '')].map(t => t.match(CODE)).filter(Boolean);
      if (!found.length) throw new Error('Code introuvable : il commence par « RUMBO- ».');
      let err;
      for (const m of found) {
        let json;
        try { json = await decodeCode(m); } catch (e) { err = e; continue; }
        return api.mergeJson(json);
      }
      throw err.message.startsWith('Code') ? err : new Error('Code incomplet ou abîmé : recopie-le en entier.');
    },
    reset() { localStorage.removeItem(KEY); api.state = load(); },
  };

  // Deux fenêtres ouvertes (app installée + onglet) : chacune intègre ce que l'autre enregistre, sans rien écraser.
  window.addEventListener('storage', e => {
    if (e.key !== KEY && e.key !== null) return;
    if (!e.newValue) api.state = load();
    else {
      try {
        const raw = JSON.parse(e.newValue), other = sanitize(raw);
        api.state = { ...merge(api.state, other).state, settings: other.settings };
        // L'autre fenêtre a encore une ancienne version : elle a réécrit la sauvegarde sans les champs récents, on les remet
        if (isObj(raw) && Object.keys(defaults()).some(k => !(k in raw))) api.save();
      } catch (err) { console.warn(err); }
    }
    document.dispatchEvent(new CustomEvent('store-sync'));
  });
  return api;
})();
