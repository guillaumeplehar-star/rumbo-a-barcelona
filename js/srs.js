'use strict';
/* ===== Répétition espacée (inspirée de SM-2) + aides vocabulaire ===== */

const SRS = {
  get(id) { return Store.state.cards[id]; },
  isNew(id) { return !Store.state.cards[id]; },

  /** Calcule le nouvel état d'une carte. grade : 0 à revoir, 1 difficile, 2 bien, 3 facile */
  compute(c, grade, today = dayIndex()) {
    c = c ? { ...c } : { ivl: 0, ease: 2.5, reps: 0, lapses: 0, due: today };
    if (grade === 0) {
      c.reps = 0; c.lapses++; c.ivl = 0; c.ease = Math.max(1.3, c.ease - 0.2); c.due = today;
    } else {
      if (grade === 1) { c.ivl = c.reps === 0 ? 1 : Math.max(c.ivl + 1, Math.round(c.ivl * 1.2)); c.ease = Math.max(1.3, c.ease - 0.15); }
      else if (grade === 2) { c.ivl = c.reps === 0 ? 1 : c.reps === 1 ? 3 : Math.max(c.ivl + 1, Math.round(c.ivl * c.ease)); }
      else { c.ivl = c.reps === 0 ? 4 : Math.max(c.ivl + 2, Math.round(c.ivl * c.ease * 1.3)); c.ease += 0.15; }
      c.reps++; c.due = today + c.ivl;
    }
    c.t = Date.now();   // dernière modification : sert à fusionner deux appareils
    return c;
  },
  review(id, grade) {
    Store.state.cards[id] = this.compute(this.get(id), grade);
    Store.save();
  },
  /** Erreur dans un quiz : le mot revient dans les révisions du jour (et compte parmi les mots difficiles). */
  lapse(id) {
    const c = this.get(id);
    if (!c) return;
    c.due = Math.min(c.due, dayIndex());
    c.lapses++;
    c.t = Date.now();
    Store.save();
  },
  previewLabel(id, grade) {
    if (grade === 0) return 'maintenant';
    const d = this.compute(this.get(id), grade).ivl;
    if (d < 30) return d + ' j';
    if (d < 365) return Math.round(d / 30) + ' mois';
    return Math.round(d / 365) + ' an(s)';
  },
  status(id, today = dayIndex()) {
    const c = this.get(id);
    if (!c) return 'new';
    if (c.ivl >= MASTERED_IVL) return 'mastered';
    if (c.due <= today) return 'due';
    return 'learning';
  },
};
const STATUS_LABEL = { new: 'Nouveau', learning: 'En cours', due: 'À revoir', mastered: 'Maîtrisé' };

const Vocab = {
  theme(id) { return THEME_BY_ID.get(id); },
  dueIds(themeId) {
    const today = dayIndex();
    return Object.entries(Store.state.cards)
      .filter(([id, c]) => c.due <= today && WORD_BY_ID.has(id) && (!themeId || WORD_BY_ID.get(id).theme === themeId))
      .map(([id]) => id);
  },
  newWords(theme) { return theme.words.filter(w => SRS.isNew(w.id)); },
  /** Les mots (part = 'mots') ou les phrases complètes (part = 'phrases') d'une liste. */
  part(words, part) { return words.filter(w => w.phrase === (part === 'phrases')); },
  /** seen : mots appris en cartes mémoire (done : tous) ; r / p : mots dont la dernière réponse était juste
      en reconnaissance (comprendre) / en restitution (écrire, dire). */
  count(words) {
    const { cards, skills } = Store.state;
    let seen = 0, mastered = 0, r = 0, p = 0;
    for (const w of words) {
      const c = cards[w.id], s = skills[w.id];
      if (c) { seen++; if (c.ivl >= MASTERED_IVL) mastered++; }
      if (s) { r += s.r; p += s.p; }
    }
    return { total: words.length, seen, mastered, r, p, done: seen === words.length };
  },
  stats(theme) { return this.count(theme.words); },
  summary() { return this.count(ALL_WORDS); },
  /** Les mots où l'on s'est le plus trompé (les plus fragiles d'abord). */
  hard(n = 15) {
    return Object.entries(Store.state.cards)
      .filter(([id, c]) => c.lapses > 0 && WORD_BY_ID.has(id))
      .sort(([, a], [, b]) => b.lapses - a.lapses || a.ease - b.ease)
      .slice(0, n)
      .map(([id]) => WORD_BY_ID.get(id));
  },
};
