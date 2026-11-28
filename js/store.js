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
    xp: {},         // 'AAAA-MM-JJ' -> XP gagnés ce jour-là
    newSeen: {},    // 'AAAA-MM-JJ' -> nouveaux mots découverts
    lessons: {},    // id leçon -> meilleur score (%)
    dialogues: {},  // id dialogue -> true quand terminé
    readings: {},   // id lecture -> true quand lue (quiz réussi)
    missions: {},   // id mission sur place -> true quand accomplie
  });

  const DATE = /^\d{4}-\d{2}-\d{2}$/;
  const CARD_FIELDS = ['ivl', 'ease', 'reps', 'lapses', 'due', 't'];
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const isNum = x => typeof x === 'number' && Number.isFinite(x);
  const entries = x => Object.entries(isObj(x) ? x : {});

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
    const flags = x => Object.fromEntries(entries(x).filter(([, done]) => done).map(([k]) => [k, true]));
    const numbers = (x, fix = n => n) => Object.fromEntries(entries(x).filter(([, n]) => isNum(n)).map(([k, n]) => [k, fix(n)]));
    return {
      v: 1,
      created: DATE.test(raw.created) ? raw.created : d.created,
      settings,
      cards,
      xp: numbers(raw.xp),
      newSeen: numbers(raw.newSeen),
      lessons: numbers(raw.lessons, n => Math.max(0, Math.min(100, Math.round(n)))),
      dialogues: flags(raw.dialogues),
      readings: flags(raw.readings),
      missions: flags(raw.missions),
    };
  }

  function load() {
    try { return sanitize(JSON.parse(localStorage.getItem(KEY))); }
    catch (e) { console.warn('Lecture de la sauvegarde impossible', e); return defaults(); }
  }

  /** Fusionne la progression b dans a sans rien perdre, et compte ce que b a apporté.
      Chaque mot garde sa version la plus récente (à égalité, celle de a) ; XP, nouveaux mots et scores : le maximum par jour. */
  function merge(a, b) {
    const n = { cards: 0, lessons: 0, dialogues: 0, readings: 0, missions: 0 };
    const cards = { ...a.cards };
    for (const [id, c] of Object.entries(b.cards)) {
      if (!cards[id] || c.t > cards[id].t) { cards[id] = c; n.cards++; }
    }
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
    const sa = a.settings, sb = b.settings;
    const settings = {
      ...sa,   // voix, vitesse, objectif… restent propres à chaque appareil
      name: sa.name || sb.name,
      planStart: sa.planStart || sb.planStart,
      departure: sa.departure === defaults().settings.departure ? sb.departure : sa.departure,
    };
    return {
      state: {
        v: 1, created: a.created < b.created ? a.created : b.created, settings, cards,
        xp: max(a.xp, b.xp), newSeen: max(a.newSeen, b.newSeen), lessons: max(a.lessons, b.lessons, 'lessons'),
        dialogues: union('dialogues'), readings: union('readings'), missions: union('missions'),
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

    /** Code à copier sur l'autre appareil : progression seulement (pas les réglages de voix, etc.). */
    async transferCode() {
      const s = api.state, st = s.settings;
      const data = {
        v: 1, created: s.created,
        settings: { name: st.name, departure: st.departure, planStart: st.planStart },
        cards: Object.fromEntries(Object.entries(s.cards).map(([id, c]) => [id, [c.ivl, +c.ease.toFixed(2), c.reps, c.lapses, c.due, c.t]])),
        xp: s.xp, newSeen: s.newSeen, lessons: s.lessons, dialogues: s.dialogues, readings: s.readings, missions: s.missions,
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
        const other = sanitize(JSON.parse(e.newValue));
        api.state = { ...merge(api.state, other).state, settings: other.settings };
      } catch (err) { console.warn(err); }
    }
    document.dispatchEvent(new CustomEvent('store-sync'));
  });
  return api;
})();
