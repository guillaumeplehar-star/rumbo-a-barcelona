'use strict';
/* ===== Séances d'exercices de vocabulaire : cartes, QCM, écriture, dictée, prononciation ===== */

const PRAISE = ['¡Muy bien!', '¡Perfecto!', '¡Genial!', '¡Eso es!', '¡Bravo!', '¡Fenomenal!', '¡Olé!'];
const langName = l => (l === 'ca' ? 'catalan' : 'espagnol');

/** Cadre commun des séances (exercices, test de niveau) : ✕ ou Échap pour quitter vers back, barre de progression.
    shell.key : la touche attendue à cette étape (ou null) ; shell.alive passe à false quand on quitte la page. */
function sessionShell(el, back) {
  const shell = {
    key: null, alive: true,
    frame(body, actions, done, total) {
      el.innerHTML = `<div class="session">
      <div class="session-top">
        <a class="icon-btn" href="${back}" title="Quitter (Échap)" aria-label="Quitter">✕</a>
        ${progressBar(done / total, 'grow')}
        <span class="muted small nowrap">${Math.min(done + 1, total)} / ${total}</span>
      </div>
      <div class="session-body">${body}</div>
      <div class="session-actions">${actions}</div>
    </div>`;
    },
  };
  const onKey = e => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || $('.modal')) return;
    // Échap = quitter la séance (déjà traité si la fenêtre d'aide était ouverte)
    if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); location.hash = back; return; }
    if (!shell.key) return;
    if (e.target instanceof Element && e.target.matches('input, textarea, select') && e.key !== 'Enter') return;
    shell.key(e);
  };
  document.addEventListener('keydown', onKey);
  document.body.classList.add('in-session');
  setCleanup(() => {
    shell.alive = false;
    document.removeEventListener('keydown', onKey);
    document.body.classList.remove('in-session');
  });
  return shell;
}

function runSession(el, cfg) {
  const { mode, back } = cfg;
  const queue = cfg.items.slice();
  const total = queue.length;
  let completed = 0, correct = 0, partial = 0, xpEarned = 0;   // partial : part juste des phrases de dictée ratées
  let step = 0;   // change à chaque question
  const mistakes = new Map();
  const shell = sessionShell(el, back);

  /** Lance fn plus tard, seulement si on est toujours sur la même question. */
  const later = (fn, ms) => { const s = step; setTimeout(() => { if (shell.alive && s === step) fn(); }, ms); };
  const gain = n => { xpEarned += n; Store.addXp(n); };
  // Ce que l'exercice entraîne : reconnaître (r) ou restituer (p). Les phrases (build, dictee) ne comptent pas ;
  // les cartes mémoire dépendent du sens de chaque carte.
  const SKILL = { qcm: 'r', listen: 'r', write: 'p', speak: 'p' }[mode];
  /** Enregistre le résultat d'une question (hors cartes mémoire). */
  const record = (w, ok, xp, lapse = true) => {
    completed++;
    // Mots seulement (pas les phrases des dialogues) : une erreur entre dans « Revoir mes erreurs », une réussite l'en sort
    if (!w.sentence) Store.markError(w.id, !ok);
    if (ok) { correct++; gain(xp); }
    else { mistakes.set(w.id, w); if (lapse) SRS.lapse(w.id); }
    if (SKILL) Store.markSkill(w.id, SKILL, ok);
  };
  const autoplay = (text, lang) => { if (Store.settings.autoplay) Speech.speak(text, { lang }); };

  const frame = (body, actions = '') => shell.frame(body, actions, completed, total);
  function next() {
    step++;
    shell.key = null;
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    if (!queue.length) return finish();
    R[mode](queue.shift());
  }
  function feedback(ok, html, extraBtn = '') {
    $('.session-actions', el).innerHTML = feedbackBox(ok, ok ? pick(PRAISE) : 'Pas tout à fait…', html,
      `${extraBtn}<button class="btn ${ok ? 'btn-success' : 'btn-danger'}" id="cont">Continuer <kbd>Entrée</kbd></button>`);
    $('#cont', el).onclick = next;
    // La touche qui a validé la réponse a déjà été traitée : pas de risque de double déclenchement.
    shell.key = e => { if (e.key === 'Enter') { e.preventDefault(); next(); } };
  }

  const R = {
    /* ---------- Cartes mémoire (répétition espacée) ---------- */
    flash(w) {
      const dir = Store.settings.direction;
      const front = dir === 'mix' ? (Math.random() < 0.5 ? 'es' : 'fr') : dir === 'fr-es' ? 'fr' : 'es';
      const isNew = SRS.isNew(w.id);
      const backHtml = `
        <div class="fc-word">${esc(w.es)} ${sayBtn(w.es, w.lang)}</div>
        ${w.gender ? `<div class="fc-gender">${genderBadge(w)}</div>` : ''}
        <div class="fc-trans">${esc(w.fr)}</div>
        ${exampleHtml(w, 'fc-ex')}`;
      const frontHtml = front === 'es'
        ? `<div class="fc-word">${esc(w.es)} ${sayBtn(w.es, w.lang)}</div>${w.gender ? `<div class="fc-gender">${genderBadge(w)}</div>` : ''}<div class="muted small">Que veut dire ce mot ?</div>`
        : `<div class="fc-trans big">${esc(w.fr)}</div><div class="muted small">Comment dit-on en ${langName(w.lang)} ?</div>`;
      frame(`<div class="flashcard" id="fc">${isNew ? '<span class="badge badge-new">Nouveau</span>' : ''}<div id="fc-content">${frontHtml}</div></div>`,
        `<button class="btn btn-primary btn-lg wide" id="flip">Voir la réponse <kbd>Espace</kbd></button>`);
      if (front === 'es') autoplay(w.es, w.lang);

      const grade = g => {
        if (isNew) Store.markNewSeen();
        SRS.review(w.id, g);
        // Espagnol → français = reconnaître ; français → espagnol = restituer. Sauf quand il revient
        // après un « À revoir » : la réponse vient d'être montrée.
        if (!mistakes.has(w.id)) {
          // À la découverte, le score ne compte pas, et « À revoir » n'est pas une erreur ;
          // mais un mot raté ailleurs (QCM, écriture) et réussi ici sort de « Mes erreurs »
          if (!isNew) Store.markSkill(w.id, front === 'es' ? 'r' : 'p', g > 0);
          if (!isNew || g > 0) Store.markError(w.id, g === 0);
        }
        if (g === 0) { mistakes.set(w.id, w); queue.splice(Math.min(3, queue.length), 0, w); gain(1); }
        else { completed++; gain(2); }
        next();
      };
      const flip = () => {
        $('#fc-content', el).innerHTML = backHtml;
        $('#fc', el).classList.add('flipped');
        if (front === 'fr') autoplay(w.es, w.lang);
        const labels = ['À revoir', 'Difficile', 'Bien', 'Facile'];
        $('.session-actions', el).innerHTML = `<div class="grade-row">${labels.map((l, g) =>
          `<button class="btn grade g${g}" data-g="${g}"><b>${l}</b><span>${SRS.previewLabel(w.id, g)}</span><kbd>${g + 1}</kbd></button>`).join('')}</div>`;
        $$('.grade', el).forEach(b => { b.onclick = () => grade(+b.dataset.g); });
        shell.key = e => { const n = digitKey(e); if (n >= 1 && n <= 4) grade(n - 1); };
      };
      $('#flip', el).onclick = flip;
      shell.key = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
    },

    /* ---------- QCM ---------- */
    qcm(w) {
      const askEs = Math.random() < 0.5;
      const key = askEs ? 'fr' : 'es';
      const sameLang = cfg.pool.filter(o => o.lang === w.lang);
      const candidates = shuffle(sameLang.length >= 4 ? sameLang : ALL_WORDS.filter(o => o.lang === w.lang));
      const opts = [w], used = new Set([w[key]]);
      // Intrus de sens éloigné d'abord ; les sens proches seulement si le thème est trop petit
      const add = strict => {
        for (const o of candidates) {
          if (opts.length === 4) return;
          if (used.has(o[key]) || (strict && closeMeaning(o, w))) continue;
          used.add(o[key]); opts.push(o);
        }
      };
      add(true);
      if (opts.length < 4) add(false);
      const shown = shuffle(opts);
      const isRight = j => shown[j].es === w.es || shown[j].fr === w.fr;

      frame(`<div class="prompt">
          <div class="prompt-label">${askEs ? 'Que veut dire…' : `Comment dit-on en ${langName(w.lang)}…`}</div>
          <div class="prompt-word ${askEs ? '' : 'fr'}">${esc(askEs ? w.es : w.fr)} ${askEs ? sayBtn(w.es, w.lang) : ''}</div>
        </div>
        <div class="options">${shown.map((o, i) => `<button class="option" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o[key])}</span></button>`).join('')}</div>`);
      if (askEs) autoplay(w.es, w.lang);
      let answered = false;
      const choose = i => {
        if (answered) return;
        answered = true;
        const ok = isRight(i);
        revealChoice($$('.option', el), isRight, i);
        record(w, ok, 3);
        Speech.speak(w.es, { lang: w.lang });
        feedback(ok, ok ? '' : `<b>${esc(w.es)}</b> ${genderBadge(w)} = ${esc(w.fr)}`);
      };
      $$('.option', el).forEach(b => { b.onclick = () => choose(+b.dataset.i); });
      shell.key = e => { const n = digitKey(e); if (n >= 1 && n <= shown.length) choose(n - 1); };
    },

    write(w) { typed(w, false); },
    listen(w) { typed(w, true); },

    /* ---------- Phrases : remettre les mots dans l'ordre ---------- */
    build(w) {
      const tokens = w.es.split(/\s+/).map((t, i) => ({ t, i }));
      let bank = shuffle(tokens);
      if (bank.every((b, k) => b.i === k)) bank.reverse();   // jamais déjà dans l'ordre
      const placed = [];
      let answered = false;
      frame(`<div class="prompt">
          <div class="prompt-label">Remets les mots dans l’ordre</div>
          <div class="prompt-sentence">${esc(w.fr)}</div>
        </div>
        <div class="build-answer" id="ba" aria-live="polite"></div>
        <div class="build-bank" id="bb"></div>`,
        `<div class="row gap-s"><button class="btn btn-primary btn-lg grow" id="check" disabled>Vérifier <kbd>Entrée</kbd></button><button class="btn btn-ghost btn-lg" id="undo" title="Retirer le dernier mot (touche ⌫)" aria-label="Retirer le dernier mot">↩️</button></div>`);
      const ba = $('#ba', el), bb = $('#bb', el), check = $('#check', el);
      const chip = b => `<button type="button" class="word-chip" data-i="${b.i}">${esc(b.t)}</button>`;
      const draw = () => {
        ba.innerHTML = placed.map(chip).join('') || '<span class="muted small">Touche les mots dans le bon ordre…</span>';
        bb.innerHTML = bank.map(chip).join('');
        check.disabled = bank.length > 0;
      };
      const move = (from, to, i) => { const k = from.findIndex(b => b.i === i); if (k >= 0) to.push(...from.splice(k, 1)); draw(); };
      bb.onclick = e => { const c = e.target.closest('.word-chip'); if (c && !answered) move(bank, placed, +c.dataset.i); };
      ba.onclick = e => { const c = e.target.closest('.word-chip'); if (c && !answered) move(placed, bank, +c.dataset.i); };
      const undo = () => { if (placed.length && !answered) { bank.push(placed.pop()); draw(); } };
      const verify = () => {
        if (answered || bank.length) return;
        answered = true;
        const ok = norm(placed.map(b => b.t).join(' ')) === norm(w.es);
        ba.classList.add(ok ? 'correct' : 'wrong');
        record(w, ok, 4, false);
        Speech.speak(w.es);
        feedback(ok, ok ? '' : `Bonne réponse : <b>${esc(w.es)}</b> ${sayBtn(w.es, 'es', 'say-sm')}`);
      };
      $('#undo', el).onclick = undo;
      check.onclick = verify;
      shell.key = e => {
        if (e.key === 'Enter') { e.preventDefault(); verify(); }
        else if (e.key === 'Backspace') { e.preventDefault(); undo(); }
      };
      draw();
    },

    /* ---------- Phrases : dictée ---------- */
    dictee(w) {
      frame(`<div class="prompt">
          <div class="prompt-label">Écris la phrase que tu entends</div>
          ${listenBtns()}
        </div>
        <form id="af" class="answer" autocomplete="off">
          ${answerInput('id="ans" class="sentence" placeholder="Ta phrase…"')}
          ${accentBar()}
          <div class="row gap-s"><button class="btn btn-primary btn-lg grow" type="submit">Vérifier</button><button class="btn btn-ghost btn-lg" type="button" id="skip">Je ne sais pas</button></div>
        </form>`);
      const inp = $('#ans', el);
      const play = rate => Speech.speak(w.es, { rate });
      $('#play', el).onclick = () => { play(); inp.focus(); };
      $('#slow', el).onclick = () => { play(0.6); inp.focus(); };
      later(() => inp.focus(), 60);
      later(() => play(), 250);
      const done = given => {
        $('#af', el).classList.add('locked');
        $$('#af input, #af button', el).forEach(x => { x.disabled = true; });
        const res = checkAnswer(given, w.es), diff = wordDiff(given, w.es);
        const ok = res.ok || diff.ok;
        if (!ok) partial += diff.score;   // score de dictée : une phrase en partie juste rapporte sa part juste
        record(w, ok, 5, false);
        Speech.speak(w.es);
        const parts = [`${ok ? '' : `${diff.hits}/${diff.total} mots justes · `}${diff.html} ${sayBtn(w.es, 'es', 'say-sm')}`];
        if (ok && res.kind === 'accents') parts.push(answerHint(res));
        parts.push(`<span class="muted">${esc(w.fr)}</span>`);
        feedback(ok, parts.join('<br>'));
      };
      $('#af', el).onsubmit = e => {
        e.preventDefault();
        if (!inp.value.trim()) { inp.focus(); return; }
        done(inp.value);
      };
      $('#skip', el).onclick = () => done('');
    },

    /* ---------- Prononciation (reconnaissance vocale) ---------- */
    speak(w) {
      frame(`<div class="prompt">
          <div class="prompt-label">Dis à voix haute</div>
          <div class="prompt-word">${esc(w.es)} ${sayBtn(w.es, w.lang)}</div>
          <div class="muted">${esc(w.fr)}</div>
        </div>
        <div class="mic-zone"><button class="btn-mic" id="mic" aria-label="Parler">🎤</button><div id="heard" class="muted">Écoute le modèle 🔊, puis appuie sur le micro et parle.</div></div>`,
        `<button class="btn btn-ghost" id="skip">Passer</button>`);
      let tries = 0;
      const mic = $('#mic', el), heard = $('#heard', el);
      mic.onclick = async () => {
        const s = step;
        const alts = await Speech.capture(mic, heard, w.lang);
        if (!alts || !shell.alive || s !== step) return;
        tries++;
        const ok = speechMatches(alts, w.es);
        if (ok || tries >= 3) {
          mic.disabled = true;
          record(w, ok, 3, false);
          feedback(ok, ok ? '' : `On attendait : <b>${esc(w.es)}</b>. Écoute et répète encore !`);
        } else {
          heard.innerHTML += `<br>Pas tout à fait… Réessaie ! (encore ${3 - tries} essai${3 - tries > 1 ? 's' : ''})`;
        }
      };
      $('#skip', el).onclick = () => { completed++; next(); };
      shell.key = e => { if (e.key === ' ') { e.preventDefault(); mic.click(); } };
    },
  };

  /* ---------- Écriture & dictée ---------- */
  function typed(w, listen) {
    // Une phrase complète s'écrit dans un champ large et se corrige mot à mot (voir done)
    frame(`<div class="prompt">
        ${listen
          ? `<div class="prompt-label">Écris ${w.phrase ? 'la phrase' : 'ce'} que tu entends</div>
             ${listenBtns()}`
          : `<div class="prompt-label">Traduis en ${langName(w.lang)}</div><div class="prompt-${w.phrase ? 'sentence' : 'word fr'}">${esc(w.fr)}</div>`}
      </div>
      <form id="af" class="answer" autocomplete="off">
        ${answerInput(w.phrase ? 'id="ans" class="sentence" placeholder="Ta phrase…"' : 'id="ans" placeholder="Ta réponse…"', w.lang)}
        ${accentBar(w.lang)}
        <div class="row gap-s"><button class="btn btn-primary btn-lg grow" type="submit">Vérifier</button><button class="btn btn-ghost btn-lg" type="button" id="skip">Je ne sais pas</button></div>
      </form>`);
    const inp = $('#ans', el);
    later(() => inp.focus(), 60);
    if (listen) {
      // Une seule forme à l'oral (« encantado / encantada » → « encantado ») : c'est celle qu'on attend
      const spoken = w.es.split(ALT_SEP)[0];
      const play = rate => Speech.speak(spoken, { lang: w.lang, rate });
      $('#play', el).onclick = () => { play(); inp.focus(); };
      $('#slow', el).onclick = () => { play(0.55); inp.focus(); };
      later(() => play(), 250);
    }
    const done = (res, given) => {
      $('#af', el).classList.add('locked');
      $$('#af input, #af button', el).forEach(x => { x.disabled = true; });
      const card = SRS.get(w.id), before = card && { ...card };
      // Phrase : mots oubliés surlignés, et une part des points (score de dictée) si elle est en partie juste
      const diff = w.phrase && given ? wordDiff(given, w.es.split(ALT_SEP)[0].replace(/[()]/g, '')) : null;
      const ok = res.ok || !!(diff && diff.ok);
      const share = !ok && diff ? diff.score : 0;
      partial += share;
      record(w, ok, 4);
      const hint = answerHint(res);
      const parts = [];
      if (ok && hint) parts.push(`${hint} : <b>${esc(w.es)}</b> ${genderBadge(w)}`);
      if (!ok) {
        parts.push(diff ? `${diff.hits}/${diff.total} mots justes · ${diff.html}` : `Réponse : <b>${esc(w.es)}</b> ${genderBadge(w)}`);
        if (given) parts.push(`<span class="muted">Ta réponse : ${esc(given)}</span>${hint ? ` — ${hint}` : ''}`);
      }
      if (listen) parts.push(`<span class="muted">${esc(w.es)} = ${esc(w.fr)}</span>`);
      Speech.speak(w.es, { lang: w.lang });
      const override = !ok && given ? `<button class="btn btn-ghost btn-sm" id="override">J’avais bon</button>` : '';
      feedback(ok, parts.join('<br>'), override);
      if (override) {
        $('#override', el).onclick = () => {
          // Annule l'erreur comptée par record(), puis compte la réponse comme juste
          if (card) { Object.assign(card, before, { t: Date.now() }); Store.save(); }
          Store.markSkill(w.id, SKILL, true);
          Store.markError(w.id, false);
          correct++; partial -= share; gain(4); mistakes.delete(w.id); next();
        };
      }
    };
    $('#af', el).onsubmit = e => {
      e.preventDefault();
      const v = inp.value;
      if (!v.trim()) { inp.focus(); return; }
      done(checkAnswer(v, w.es), v);
    };
    $('#skip', el).onclick = () => done({ ok: false, kind: 'skip' }, '');
  }

  /* ---------- Fin de séance ---------- */
  function finish() {
    const isFlash = mode === 'flash', isDictee = mode === 'listen' || mode === 'dictee';
    const pct = total ? Math.round((correct + partial) / total * 100) : 0;
    const ms = [...mistakes.values()];
    let scoreTile = '';
    if (isDictee) {
      // On garde le meilleur score des mots ou des phrases d'un thème, ou d'un dialogue (pas des révisions mélangées)
      let note = 'score de dictée';
      if (cfg.scoreKey) {
        const prev = Store.saveBest('dictee', cfg.scoreKey, pct);
        if (prev == null) note = 'premier score';
        else note = pct > prev ? `record ! (avant : ${prev} %)` : `meilleur : ${prev} %`;
      }
      scoreTile = `<div><b>${pct} %</b><span>${note}</span></div>`;
    }
    // Cartes mémoire : s'il reste des mots nouveaux dans le thème, on propose de continuer
    const more = isFlash && cfg.moreHref ? Vocab.newWords(cfg.theme).length : 0;
    el.innerHTML = endScreen(
      isFlash || pct >= 80 ? '🎉' : pct >= 50 ? '💪' : '📚',
      isFlash ? '¡Sesión terminada!' : pct >= 80 ? '¡Excelente!' : pct >= 50 ? '¡Bien hecho!' : '¡Ánimo!',
      `<div class="end-stats">
        ${scoreTile}
        ${isFlash ? `<div><b>${total}</b><span>cartes</span></div>` : `<div><b>${correct}/${total}</b><span>${mode === 'dictee' ? 'phrases parfaites' : 'bonnes réponses'}</span></div>`}
        <div><b>+${xpEarned}</b><span>XP gagnés</span></div>
        <div><b>${Store.todayXp()}/${Store.settings.goal}</b><span>objectif du jour</span></div>
      </div>
      ${more ? `<p class="muted">Il reste ${more} mot${more > 1 ? 's' : ''} à découvrir dans ce thème.</p>` : ''}
      ${ms.length ? `<div class="card word-list left"><h3>À retravailler</h3>${ms.map(w => wordRow(w, { dot: !w.sentence })).join('')}</div>` : ''}`,
      `${more ? `<button class="btn btn-primary btn-lg" id="more">Apprendre ${Math.min(NEW_BATCH, more)} mot${more > 1 ? 's' : ''} de plus</button>` : ''}
      <button class="btn ${more ? 'btn-ghost' : 'btn-primary'} btn-lg" id="again">Recommencer</button><a class="btn btn-ghost btn-lg" href="${back}">Retour</a>`);
    // Même adresse qu'avant (déjà « ?more ») : pas de changement d'adresse, on relance la page
    const go = hash => { if (location.hash === hash) route(); else location.hash = hash; };
    if (more) $('#more', el).onclick = () => go(cfg.moreHref);
    $('#again', el).onclick = () => route();
    shell.key = e => { if (e.key === 'Enter') { e.preventDefault(); more ? go(cfg.moreHref) : route(); } };
  }

  next();
}
