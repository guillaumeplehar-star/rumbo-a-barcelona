'use strict';
/* ===== Leçons de grammaire =====
   Dans le HTML, les exemples espagnols sont en <em> : un clic les fait lire à voix haute.
   Exercices : [question avec ___, 'réponse|variante']  ou  [question, [options], index de la bonne] */

const GRAMMAR = [

{ id: 'pronunciacion', icon: '🗣️', level: 'A1', title: 'Prononciation & accent tonique',
  summary: 'Les sons qui changent du français, et où mettre l’accent.',
  html: `
<p>Bonne nouvelle : l'espagnol se lit presque toujours comme il s'écrit. Toutes les lettres se prononcent (sauf le <b>h</b>) et il n'y a <b>pas de voyelles nasales</b> : dans <em>ventana</em> ou <em>bombón</em>, on entend bien le « n » et le « m ».</p>
<table class="tbl"><tr><th>Lettres</th><th>Son</th><th>Exemples</th></tr>
<tr><td>j, g + e/i</td><td>« r » raclé du fond de la gorge</td><td><em>jamón</em>, <em>gente</em></td></tr>
<tr><td>g + a/o/u, gu + e/i</td><td>« g » dur</td><td><em>gato</em>, <em>guitarra</em></td></tr>
<tr><td>ll, y</td><td>« y » de « yaourt »</td><td><em>calle</em>, <em>playa</em></td></tr>
<tr><td>ñ</td><td>« gn » de « montagne »</td><td><em>España</em>, <em>mañana</em></td></tr>
<tr><td>r</td><td>roulé une fois (entre voyelles)</td><td><em>pero</em>, <em>caro</em></td></tr>
<tr><td>rr, r initial</td><td>roulé fort</td><td><em>perro</em>, <em>Rambla</em></td></tr>
<tr><td>c + e/i, z</td><td>« th » anglais (en Espagne)</td><td><em>cerveza</em>, <em>gracias</em></td></tr>
<tr><td>ch</td><td>« tch »</td><td><em>churros</em>, <em>noche</em></td></tr>
<tr><td>h</td><td>muet</td><td><em>hola</em>, <em>hacer</em></td></tr>
<tr><td>b, v</td><td>le même son, entre b et v</td><td><em>vino</em>, <em>bien</em></td></tr>
<tr><td>u</td><td>« ou »</td><td><em>muy</em>, <em>luna</em></td></tr>
<tr><td>e</td><td>toujours « é »</td><td><em>leche</em>, <em>verde</em></td></tr>
<tr><td>s</td><td>toujours « ss », jamais « z »</td><td><em>casa</em>, <em>mesa</em></td></tr>
<tr><td>qu + e/i</td><td>« k » (le u est muet)</td><td><em>queso</em>, <em>aquí</em></td></tr></table>
<h3>L'accent tonique</h3>
<ul>
<li>Mot terminé par une <b>voyelle, -n ou -s</b> → on appuie sur l'<b>avant-dernière</b> syllabe : <em>casa</em> (CA-sa), <em>hablan</em> (HA-blan), <em>gracias</em> (GRA-cias).</li>
<li>Mot terminé par une <b>autre consonne</b> → on appuie sur la <b>dernière</b> syllabe : <em>hablar</em> (ha-BLAR), <em>ciudad</em> (ciu-DAD), <em>español</em>.</li>
<li>L'<b>accent écrit</b> (´) signale une exception : <em>café</em>, <em>árbol</em>, <em>música</em>, <em>estación</em>.</li>
</ul>
<p>L'accent écrit distingue aussi des mots : <em>sí</em> (oui) / <em>si</em> (si), <em>tú</em> (tu) / <em>tu</em> (ton), <em>él</em> (il) / <em>el</em> (le), <em>más</em> (plus) / <em>mas</em> (mais, littéraire).</p>
<div class="tip">💡 Clique sur les mots en couleur pour les écouter, et répète-les à voix haute.</div>`,
  ex: [
    ['Le « j » de « jamón » se prononce…', ['comme un « j » français', 'comme un « r » raclé de la gorge', 'il est muet'], 1],
    ['Le « h » de « hola » se prononce…', ['il est muet', 'comme en anglais (aspiré)'], 0],
    ['« ll » dans « calle » se prononce…', ['« l »', '« y »', '« lh »'], 1],
    ['« ñ » dans « mañana » se prononce…', ['« n »', '« gn »', '« ni-a »'], 1],
    ['En Espagne, le « c » de « cerveza » et le « z » se prononcent…', ['« s »', '« th » anglais', '« k »'], 1],
    ['Le « s » de « casa » se prononce…', ['« z »', '« ss »'], 1],
    ['Où est l’accent tonique dans « hablan » ?', ['ha-BLAN', 'HA-blan'], 1],
    ['Où est l’accent tonique dans « ciudad » ?', ['CIU-dad', 'ciu-DAD'], 1],
    ['Quel mot veut dire « oui » ?', ['si', 'sí'], 1],
    ['« u » dans « luna » se prononce…', ['« u » français', '« ou »'], 1],
  ] },

{ id: 'articulos', icon: '🏷️', level: 'A1', title: 'Articles, genre & pluriel',
  summary: 'el, la, los, las, un, una… et les mots qui changent de genre.',
  html: `
<table class="tbl"><tr><th></th><th>Masculin</th><th>Féminin</th></tr>
<tr><td>le / la</td><td><em>el chico</em></td><td><em>la chica</em></td></tr>
<tr><td>les</td><td><em>los chicos</em></td><td><em>las chicas</em></td></tr>
<tr><td>un / une</td><td><em>un piso</em></td><td><em>una casa</em></td></tr>
<tr><td>des</td><td><em>unos amigos</em></td><td><em>unas amigas</em></td></tr></table>
<h3>Le genre</h3>
<ul>
<li>En général : <b>-o → masculin</b> (<em>el libro</em>), <b>-a → féminin</b> (<em>la mesa</em>).</li>
<li>Toujours féminins : <b>-ción, -sión, -dad, -tad, -tud</b> : <em>la estación</em>, <em>la ciudad</em>, <em>la libertad</em>.</li>
<li>Pièges : <em>el día</em>, <em>el mapa</em>, <em>el problema</em>, <em>el idioma</em>, <em>el tema</em> (masculins) ; <em>la mano</em>, <em>la foto</em>, <em>la moto</em> (féminins).</li>
<li>Devant un nom féminin qui commence par un « a » accentué : <em>el agua fría</em>, <em>el aula</em> (mais <em>las aguas</em>).</li>
</ul>
<h3>Genre différent du français ⚠️</h3>
<p><em>la leche</em> (le lait), <em>la sal</em> (le sel), <em>la sangre</em> (le sang), <em>la nariz</em> (le nez), <em>la miel</em> (le miel), <em>la señal</em> (le signal) — <em>el color</em> (la couleur), <em>el dolor</em> (la douleur), <em>el valor</em> (la valeur), <em>el equipo</em> (l'équipe), <em>el planeta</em> (la planète), <em>el diente</em> (la dent).</p>
<h3>Le pluriel</h3>
<ul>
<li>Après une voyelle : <b>+s</b> → <em>casas</em>, <em>cafés</em>.</li>
<li>Après une consonne : <b>+es</b> → <em>ciudades</em>, <em>estaciones</em> (l'accent écrit disparaît), <em>lápices</em> (z → c).</li>
</ul>
<h3>Contractions</h3>
<p>Seulement deux : <b>a + el = al</b> (<em>Voy al mercado</em>) et <b>de + el = del</b> (<em>Vengo del trabajo</em>). Jamais avec la, los, las.</p>
<p>Bonus : <b>lo</b> + adjectif = « ce qui est… » : <em>lo bueno</em> (le bon côté), <em>lo mejor</em> (le mieux).</p>`,
  ex: [
    ['___ casa', ['el', 'la'], 1],
    ['___ problema', ['el', 'la'], 0],
    ['___ ciudad', ['el', 'la'], 1],
    ['___ leche (le lait)', ['el', 'la'], 1],
    ['___ mano', ['el', 'la'], 1],
    ['___ día', ['el', 'la'], 0],
    ['___ color (la couleur)', ['el', 'la'], 0],
    ['___ agua está fría.', ['El', 'La'], 0],
    ['Des livres → ___ libros', ['unos', 'unas', 'los'], 0],
    ['Pluriel de « la ciudad » : las ___', 'ciudades'],
    ['Pluriel de « la estación » : las ___', 'estaciones'],
    ['Voy ___ mercado. (a + el)', 'al'],
    ['Es el piso ___ chico. (de + el)', 'del'],
  ] },

{ id: 'presente', icon: '🌱', level: 'A1', title: 'Pronoms & présent des verbes réguliers',
  summary: 'yo, tú, vosotros… et les terminaisons -ar, -er, -ir.',
  html: `
<table class="tbl"><tr><th>Pronom</th><th>hablar (parler)</th><th>comer (manger)</th><th>vivir (vivre)</th></tr>
<tr><td>yo (je)</td><td><em>hablo</em></td><td><em>como</em></td><td><em>vivo</em></td></tr>
<tr><td>tú (tu)</td><td><em>hablas</em></td><td><em>comes</em></td><td><em>vives</em></td></tr>
<tr><td>él / ella / usted</td><td><em>habla</em></td><td><em>come</em></td><td><em>vive</em></td></tr>
<tr><td>nosotros/as (nous)</td><td><em>hablamos</em></td><td><em>comemos</em></td><td><em>vivimos</em></td></tr>
<tr><td>vosotros/as (vous)</td><td><em>habláis</em></td><td><em>coméis</em></td><td><em>vivís</em></td></tr>
<tr><td>ellos / ellas / ustedes</td><td><em>hablan</em></td><td><em>comen</em></td><td><em>viven</em></td></tr></table>
<ul>
<li>On <b>n'utilise presque jamais le pronom sujet</b> : la terminaison suffit. <em>Hablo francés</em> = je parle français. On l'ajoute pour insister : <em>Yo no, ¡tú!</em></li>
<li><b>vosotros</b> = « vous » quand on tutoie plusieurs personnes. Très utilisé en Espagne (en Amérique latine on dit <em>ustedes</em>).</li>
<li><b>usted / ustedes</b> = « vous » de politesse. Il se conjugue comme <b>él / ellos</b> : <em>¿Usted habla inglés?</em></li>
<li>En Espagne on tutoie beaucoup : serveurs, vendeurs, gens de ton âge. Garde <em>usted</em> pour les personnes âgées et l'administration.</li>
</ul>`,
  ex: [
    ['Yo ___ español. (hablar)', 'hablo'],
    ['Tú ___ en Barcelona. (vivir)', 'vives'],
    ['Nosotros ___ paella. (comer)', 'comemos'],
    ['¿Vosotros ___ francés? (hablar)', 'habláis'],
    ['Ellos ___ en una oficina. (trabajar)', 'trabajan'],
    ['Usted ___ mucho. (trabajar)', 'trabaja'],
    ['Mi hermana ___ en París. (vivir)', 'vive'],
    ['Nosotros ___ en la universidad. (estudiar)', 'estudiamos'],
    ['¿Qué ___ tú? (beber)', 'bebes'],
    ['Vosotros ___ un correo. (escribir)', 'escribís'],
    ['Ellas ___ música. (escuchar)', 'escuchan'],
  ] },

{ id: 'usted', icon: '🤝', level: 'A1', title: 'Tu ou vous ? tú, usted, vosotros, ustedes',
  summary: 'Qui tutoyer, qui vouvoyer, et comment conjuguer « usted ».',
  html: `
<p>L'espagnol a <b>quatre façons</b> de dire « tu » ou « vous » :</p>
<table class="tbl"><tr><th></th><th>Familier</th><th>Poli</th></tr>
<tr><td>une personne</td><td><em>tú</em></td><td><em>usted</em></td></tr>
<tr><td>plusieurs personnes</td><td><em>vosotros, vosotras</em></td><td><em>ustedes</em></td></tr></table>
<h3>Usted se conjugue comme « él / ella »</h3>
<p><b>Usted</b> vient de « vuestra merced » (votre grâce) : on parle à la personne comme à une 3ᵉ personne. Et <b>ustedes</b> se conjugue comme « ellos ».</p>
<ul>
<li><em>¿Cómo estás?</em> (tú) → <em>¿Cómo está usted?</em></li>
<li><em>¿Tienes hora?</em> → <em>¿Tiene hora?</em></li>
<li><em>¿Sois de aquí?</em> (vosotros) → <em>¿Son de aquí?</em> (ustedes)</li>
</ul>
<p>Les possessifs et les pronoms suivent : <em>su pasaporte</em> (votre passeport), <em>le</em> (vous, COI) : <em>¿Le puedo ayudar?</em> · <em>¿Le importa esperar un momento?</em></p>
<h3>Qui vouvoyer en Espagne ?</h3>
<ul>
<li>Le <b>tú</b> est la norme : collègues, serveurs, vendeurs, voisins de ton âge, et souvent même ton chef.</li>
<li>Le <b>usted</b> se garde pour les personnes âgées, l'administration, parfois le médecin, et les situations très formelles.</li>
<li>Dans le doute, commence par <em>usted</em> : on te dira vite <em>¡Tutéame, por favor!</em> (tutoie-moi).</li>
</ul>
<div class="tip">💡 En Amérique latine, <em>ustedes</em> remplace <em>vosotros</em>, même entre amis. En Espagne, à des amis, on dit <em>vosotros</em> : <em>¿Venís esta noche?</em></div>`,
  ex: [
    ['¿Cómo ___ usted? (estar)', 'está'],
    ['¿___ hora? (usted, tener)', 'Tiene'],
    ['Perdone, ¿___ inglés? (usted, hablar)', 'habla'],
    ['¿De dónde ___ ustedes? (ser)', 'son'],
    ['¿___ esta noche? (vosotros, venir)', 'Venís'],
    ['¿Me deja ___ pasaporte, por favor? (votre)', 'su'],
    ['¿___ puedo ayudar? (vous, usted)', 'Le|La'],
    ['À tes amis, en Espagne, tu dis « vous » avec…', ['vosotros', 'ustedes', 'usted'], 0],
    ['À une dame âgée que tu ne connais pas, tu dis plutôt…', ['usted', 'tú', 'vosotros'], 0],
    ['« ¡Tutéame! » veut dire…', ['Tutoie-moi !', 'Vouvoie-moi !', 'Tais-toi !'], 0],
  ] },

{ id: 'serestar', icon: '⚖️', level: 'A1', title: 'Ser ou estar ?',
  summary: 'Les deux verbes « être » : identité vs état.',
  html: `
<table class="tbl"><tr><th></th><th>ser</th><th>estar</th></tr>
<tr><td>yo</td><td><em>soy</em></td><td><em>estoy</em></td></tr>
<tr><td>tú</td><td><em>eres</em></td><td><em>estás</em></td></tr>
<tr><td>él / ella / usted</td><td><em>es</em></td><td><em>está</em></td></tr>
<tr><td>nosotros</td><td><em>somos</em></td><td><em>estamos</em></td></tr>
<tr><td>vosotros</td><td><em>sois</em></td><td><em>estáis</em></td></tr>
<tr><td>ellos / ustedes</td><td><em>son</em></td><td><em>están</em></td></tr></table>
<h3>SER = ce que l'on est (identité, définition)</h3>
<p>Nationalité, origine, profession, caractère, description, matière, heure, date, et lieu d'un <b>événement</b>.</p>
<p><em>Soy francés.</em> · <em>Es profesora.</em> · <em>Somos de Lyon.</em> · <em>Son las tres.</em> · <em>La fiesta es en mi casa.</em></p>
<h3>ESTAR = comment / où l'on est (état, situation)</h3>
<p>Localisation, état temporaire, humeur, santé, résultat, et <em>estar + gérondif</em>.</p>
<p><em>Estoy en Barcelona.</em> · <em>Estoy cansada.</em> · <em>La sopa está fría.</em> · <em>¿Dónde está el metro?</em> · <em>Estoy comiendo.</em></p>
<h3>Le sens change !</h3>
<ul>
<li><em>ser listo</em> = être intelligent · <em>estar listo</em> = être prêt</li>
<li><em>ser aburrido</em> = être ennuyeux · <em>estar aburrido</em> = s'ennuyer</li>
<li><em>ser rico</em> = être riche · <em>estar rico</em> = être délicieux</li>
<li><em>ser malo</em> = être méchant / mauvais · <em>estar malo</em> = être malade</li>
</ul>`,
  ex: [
    ['Yo ___ francés.', 'soy'],
    ['Barcelona ___ en Cataluña.', 'está'],
    ['Hoy ___ muy cansada. (yo)', 'estoy'],
    ['Mi compañero de piso ___ muy simpático.', 'es'],
    ['¿Dónde ___ el metro?', 'está'],
    ['___ las ocho de la tarde.', 'son'],
    ['Nosotros ___ estudiantes.', 'somos'],
    ['La sopa ___ fría.', 'está'],
    ['¡Esta paella ___ muy rica!', 'está'],
    ['Mis padres ___ de Lyon.', 'son'],
    ['¿___ listo? Nos vamos. (tú)', 'estás'],
    ['La fiesta ___ en casa de Marta.', 'es'],
  ] },

{ id: 'hayestar', icon: '📍', level: 'A1', title: 'Hay ou está ?',
  summary: '« Il y a » ou « se trouve » : le piège classique.',
  html: `
<p><b>hay</b> = il y a. Invariable, suivi d'un nom <b>sans article défini</b> (un, una, des nombres, rien, mucho…).</p>
<p><em>Hay un bar en la esquina.</em> · <em>Hay muchos turistas.</em> · <em>¿Hay wifi?</em> · <em>No hay agua caliente.</em></p>
<p><b>estar</b> = se trouver. Pour quelque chose de <b>précis, déjà connu</b> (el, la, mi, este…).</p>
<p><em>El bar está en la esquina.</em> · <em>Los baños están al fondo.</em> · <em>Mis llaves están en la mesa.</em></p>
<div class="tip">💡 Pour demander : <em>¿Hay una farmacia por aquí?</em> (y en a-t-il une ?) mais <em>¿Dónde está la farmacia?</em> (où est-elle ?)</div>
<p>Au passé : <em>había</em> (il y avait), <em>hubo</em> (il y a eu), <em>ha habido</em>. Au futur : <em>habrá</em>.</p>`,
  ex: [
    ['___ un supermercado cerca de mi piso.', ['Hay', 'Está'], 0],
    ['El supermercado ___ cerca de mi piso.', ['hay', 'está'], 1],
    ['¿___ wifi en el piso?', ['Hay', 'Está'], 0],
    ['¿Dónde ___ los baños?', 'están'],
    ['En Barcelona ___ muchas playas.', 'hay'],
    ['La Sagrada Familia ___ en el Eixample.', 'está'],
    ['No ___ agua caliente.', 'hay'],
    ['Mis llaves ___ en la mesa.', 'están'],
  ] },

{ id: 'muymucho', icon: '📏', level: 'A1', title: 'Muy, mucho, bueno, bien',
  summary: 'Très / beaucoup, bon / bien : les erreurs des francophones.',
  html: `
<h3>muy ou mucho ?</h3>
<ul>
<li><b>muy</b> (très) + adjectif ou adverbe, invariable : <em>muy bonito</em>, <em>muy bien</em>, <em>muy tarde</em>.</li>
<li><b>mucho</b> (beaucoup) après un verbe, invariable : <em>Me gusta mucho.</em> <em>Trabajo mucho.</em></li>
<li><b>mucho / mucha / muchos / muchas</b> (beaucoup de) + nom, accordé : <em>mucha gente</em>, <em>muchos amigos</em>, <em>mucho calor</em>.</li>
</ul>
<p>⚠️ On ne dit jamais « muy mucho ». Pour insister : <em>muchísimo</em>.</p>
<h3>bueno ou bien ?</h3>
<ul>
<li><b>bueno / buena</b> = bon (adjectif) : <em>un restaurante bueno</em>. Devant un nom masculin singulier : <b>buen</b> → <em>un buen restaurante</em>, <em>¡Buen día!</em></li>
<li><b>bien</b> = bien (adverbe) : <em>Hablas bien.</em> <em>Estoy bien.</em></li>
<li>Même chose avec <em>malo → mal</em> : <em>un mal día</em>, <em>Me siento mal.</em></li>
</ul>`,
  ex: [
    ['Barcelona es ___ bonita.', 'muy'],
    ['Me gusta ___ la playa.', 'mucho'],
    ['Hay ___ gente en la playa.', 'mucha'],
    ['Hablas ___ bien español.', 'muy'],
    ['Tengo ___ amigos aquí.', 'muchos'],
    ['Hace ___ calor.', 'mucho'],
    ['Este restaurante es muy ___. (bon)', 'bueno'],
    ['Es un ___ restaurante. (bon, devant le nom)', 'buen'],
    ['Estoy ___, gracias.', ['bien', 'bueno'], 0],
  ] },

{ id: 'irregulares', icon: '🌀', level: 'A1', title: 'Verbes irréguliers au présent',
  summary: 'quiero, puedo, tengo, hago, voy… les indispensables.',
  html: `
<h3>1. Les verbes « botte » (diphtongue)</h3>
<p>La voyelle du radical change à toutes les personnes <b>sauf nosotros et vosotros</b> :</p>
<table class="tbl"><tr><th></th><th>e → ie<br>querer</th><th>o → ue<br>poder</th><th>e → i<br>pedir</th></tr>
<tr><td>yo</td><td><em>quiero</em></td><td><em>puedo</em></td><td><em>pido</em></td></tr>
<tr><td>tú</td><td><em>quieres</em></td><td><em>puedes</em></td><td><em>pides</em></td></tr>
<tr><td>él / usted</td><td><em>quiere</em></td><td><em>puede</em></td><td><em>pide</em></td></tr>
<tr><td>nosotros</td><td><em>queremos</em></td><td><em>podemos</em></td><td><em>pedimos</em></td></tr>
<tr><td>vosotros</td><td><em>queréis</em></td><td><em>podéis</em></td><td><em>pedís</em></td></tr>
<tr><td>ellos</td><td><em>quieren</em></td><td><em>pueden</em></td><td><em>piden</em></td></tr></table>
<p>Comme <b>querer</b> : pensar, empezar, preferir, entender, cerrar. Comme <b>poder</b> : volver, dormir, encontrar, costar, jugar (<em>juego</em>). Comme <b>pedir</b> : repetir, servir.</p>
<h3>2. Irréguliers seulement à « yo »</h3>
<p><em>hacer → hago</em>, <em>poner → pongo</em>, <em>salir → salgo</em>, <em>traer → traigo</em>, <em>conocer → conozco</em>, <em>saber → sé</em>, <em>dar → doy</em>, <em>ver → veo</em>.</p>
<h3>3. Les deux à la fois</h3>
<p><em>tener → tengo, tienes</em> · <em>venir → vengo, vienes</em> · <em>decir → digo, dices</em>.</p>
<h3>4. Totalement irréguliers</h3>
<p><b>ir</b> : <em>voy, vas, va, vamos, vais, van</em> — plus <em>ser</em> et <em>estar</em> (voir leçon dédiée).</p>
<div class="tip">💡 Tous ces verbes sont dans l'onglet <b>Conjugaison</b>, avec un entraînement ciblé.</div>`,
  ex: [
    ['Yo ___ un café. (querer)', 'quiero'],
    ['¿___ abrir la ventana? (poder, tú)', 'puedes'],
    ['Nosotros ___ ir a la playa. (querer)', 'queremos'],
    ['Yo ___ los deberes. (hacer)', 'hago'],
    ['Yo no ___ la respuesta. (saber)', 'sé'],
    ['Ella ___ ocho horas. (dormir)', 'duerme'],
    ['Yo ___ veinte años. (tener)', 'tengo'],
    ['¿A qué hora ___ el concierto? (empezar)', 'empieza'],
    ['Yo ___ a Marta desde hace años. (conocer)', 'conozco'],
    ['Vosotros ___ al cine esta noche. (ir)', 'vais'],
    ['Yo ___ de casa a las ocho. (salir)', 'salgo'],
    ['Ellos ___ una pizza. (pedir)', 'piden'],
    ['¿Cuánto ___ el billete? (costar)', 'cuesta'],
  ] },

{ id: 'gustar', icon: '❤️', level: 'A1', title: 'Gustar & compagnie',
  summary: 'me gusta, me encanta, me duele, me apetece…',
  html: `
<p><b>gustar</b> fonctionne « à l'envers » : littéralement « X me plaît ». Le verbe s'accorde avec <b>ce qui plaît</b>, pas avec la personne.</p>
<table class="tbl"><tr><th>(à qui)</th><th>+ singulier / infinitif</th><th>+ pluriel</th></tr>
<tr><td>(a mí) me</td><td><em>me gusta Barcelona</em></td><td><em>me gustan las tapas</em></td></tr>
<tr><td>(a ti) te</td><td><em>te gusta bailar</em></td><td><em>te gustan los gatos</em></td></tr>
<tr><td>(a él / ella / usted) le</td><td><em>le gusta el fútbol</em></td><td><em>le gustan los museos</em></td></tr>
<tr><td>(a nosotros) nos</td><td><em>nos gusta el mar</em></td><td><em>nos gustan las fiestas</em></td></tr>
<tr><td>(a vosotros) os</td><td><em>os gusta el vermut</em></td><td><em>os gustan las croquetas</em></td></tr>
<tr><td>(a ellos / ustedes) les</td><td><em>les gusta salir</em></td><td><em>les gustan los conciertos</em></td></tr></table>
<p>On ajoute <em>a mí, a ti, a Marta…</em> pour insister ou préciser : <em>A Marta le gusta el vermut.</em></p>
<h3>Même construction</h3>
<p><em>encantar</em> (adorer) : <em>me encanta</em> · <em>doler</em> (faire mal) : <em>me duele la cabeza</em>, <em>me duelen los pies</em> · <em>apetecer</em> (avoir envie) : <em>¿Te apetece un café?</em> · <em>interesar</em>, <em>importar</em>, <em>molestar</em>, <em>quedar</em> (aller bien) : <em>me queda bien</em> · <em>molar</em> (familier) : <em>me mola</em>.</p>
<h3>Réagir</h3>
<p>— <em>Me gusta el café.</em> — <em>A mí también.</em> (moi aussi) / <em>A mí no.</em> (pas moi)<br>— <em>No me gusta el café.</em> — <em>A mí tampoco.</em> (moi non plus) / <em>A mí sí.</em> (moi si)</p>`,
  ex: [
    ['Me ___ la playa.', 'gusta'],
    ['Me ___ las croquetas.', 'gustan'],
    ['¿___ gusta bailar? (à toi)', 'te'],
    ['A Pedro ___ gusta el fútbol.', 'le'],
    ['Nos ___ los museos. (encantar)', 'encantan'],
    ['Me ___ la cabeza. (doler)', 'duele'],
    ['Me ___ los pies. (doler)', 'duelen'],
    ['¿Os ___ un café? (apetecer)', 'apetece'],
    ['— No me gusta el café. — A mí ___. (moi non plus)', 'tampoco'],
    ['— Me encanta Barcelona. — ¡A mí ___! (moi aussi)', 'también'],
    ['A mis amigos ___ gusta salir.', 'les'],
  ] },

{ id: 'preguntas', icon: '❓', level: 'A1', title: 'Questions & négation',
  summary: '¿Qué? ¿Dónde? ¿Cuánto?… et no, nunca, nada, nadie.',
  html: `
<p>À l'écrit, les questions et exclamations s'ouvrent avec <b>¿</b> et <b>¡</b>. À l'oral, l'intonation suffit : <em>¿Hablas francés?</em></p>
<table class="tbl"><tr><th>Mot</th><th>Sens</th><th>Exemple</th></tr>
<tr><td><em>¿qué?</em></td><td>quoi, que, quel</td><td><em>¿Qué quieres?</em></td></tr>
<tr><td><em>¿quién? / ¿quiénes?</em></td><td>qui</td><td><em>¿Quién es?</em></td></tr>
<tr><td><em>¿dónde?</em></td><td>où</td><td><em>¿Dónde vives?</em></td></tr>
<tr><td><em>¿adónde?</em></td><td>où (direction)</td><td><em>¿Adónde vas?</em></td></tr>
<tr><td><em>¿de dónde?</em></td><td>d'où</td><td><em>¿De dónde eres?</em></td></tr>
<tr><td><em>¿cuándo?</em></td><td>quand</td><td><em>¿Cuándo llegas?</em></td></tr>
<tr><td><em>¿cuánto? / ¿cuánta? / ¿cuántos? / ¿cuántas?</em></td><td>combien</td><td><em>¿Cuántos años tienes?</em></td></tr>
<tr><td><em>¿cómo?</em></td><td>comment</td><td><em>¿Cómo estás?</em></td></tr>
<tr><td><em>¿por qué?</em></td><td>pourquoi</td><td><em>¿Por qué no vienes?</em> — <em>Porque…</em></td></tr>
<tr><td><em>¿cuál? / ¿cuáles?</em></td><td>lequel, quel (choix)</td><td><em>¿Cuál prefieres?</em></td></tr></table>
<h3>La négation</h3>
<p>Simple : <b>no</b> devant le verbe. <em>No hablo catalán.</em></p>
<p>Avec <em>nunca</em> (jamais), <em>nada</em> (rien), <em>nadie</em> (personne), <em>tampoco</em> (non plus), <em>ninguno</em> (aucun) : soit devant le verbe <b>sans no</b>, soit après le verbe <b>avec no</b> (double négation obligatoire).</p>
<p><em>Nunca como carne.</em> = <em>No como carne nunca.</em> · <em>No conozco a nadie.</em> · <em>No quiero nada.</em></p>`,
  ex: [
    ['¿___ te llamas?', 'cómo'],
    ['¿De ___ eres? — Soy de Francia.', 'dónde'],
    ['¿___ cuesta? — Diez euros.', 'cuánto'],
    ['¿___ es tu cumpleaños? — En marzo.', 'cuándo'],
    ['¿___ estudias español? — Porque voy a vivir en Barcelona.', 'por qué'],
    ['¿___ es ese chico? — Es mi compañero de piso.', 'quién'],
    ['¿___ prefieres, el rojo o el azul?', 'cuál'],
    ['No conozco a ___ aquí. (personne)', 'nadie'],
    ['No quiero ___, gracias. (rien)', 'nada'],
    ['___ llego tarde. (jamais)', 'nunca'],
    ['Traduis : Je ne parle pas catalan.', 'no hablo catalán'],
  ] },

{ id: 'perifrasis', icon: '🧭', level: 'A1', title: 'Futur proche & obligation',
  summary: 'voy a…, tengo que…, hay que…, acabo de…',
  html: `
<h3>Futur proche : ir a + infinitif</h3>
<p><em>Voy a vivir en Barcelona.</em> · <em>¿Qué vas a hacer esta noche?</em> · <em>Vamos a cenar fuera.</em></p>
<h3>Obligation</h3>
<ul>
<li><b>tener que</b> + infinitif (obligation personnelle) : <em>Tengo que buscar piso.</em></li>
<li><b>hay que</b> + infinitif (« il faut », en général) : <em>Hay que pedir cita previa.</em></li>
<li><b>deber</b> + infinitif (devoir moral, conseil) : <em>Debes descansar.</em></li>
<li><b>necesitar</b> + infinitif : <em>Necesito hablar contigo.</em></li>
</ul>
<h3>Autres tournures utiles</h3>
<ul>
<li><b>acabar de</b> + inf. = venir de : <em>Acabo de llegar.</em></li>
<li><b>volver a</b> + inf. = refaire : <em>Vuelvo a llamar mañana.</em></li>
<li><b>empezar a</b> + inf. = commencer à : <em>Empiezo a entender.</em></li>
<li><b>dejar de</b> + inf. = arrêter de : <em>Quiero dejar de fumar.</em></li>
</ul>`,
  ex: [
    ['Mañana ___ a visitar un piso. (yo)', 'voy'],
    ['¿Qué ___ a hacer el fin de semana? (tú)', 'vas'],
    ['Nosotros ___ a cenar en la Barceloneta.', 'vamos'],
    ['___ que buscar trabajo. (yo, obligation)', 'tengo'],
    ['Para el NIE, ___ que pedir cita previa. (en général)', 'hay'],
    ['___ de llegar a Barcelona. (yo : je viens d’arriver)', 'acabo'],
    ['Ellos ___ que estudiar mucho.', 'tienen'],
    ['Quiero dejar ___ fumar.', 'de'],
    ['Traduis : Je vais apprendre l’espagnol.', 'voy a aprender español|voy a aprender el español'],
  ] },

{ id: 'reflexivos', icon: '🪞', level: 'A2', title: 'Verbes pronominaux',
  summary: 'me llamo, me levanto, me quedo… et quedar vs quedarse.',
  html: `
<p>Les verbes en <b>-se</b> se conjuguent avec <em>me, te, se, nos, os, se</em> :</p>
<table class="tbl"><tr><th></th><th>levantarse (se lever)</th></tr>
<tr><td>yo</td><td><em>me levanto</em></td></tr><tr><td>tú</td><td><em>te levantas</em></td></tr>
<tr><td>él / usted</td><td><em>se levanta</em></td></tr><tr><td>nosotros</td><td><em>nos levantamos</em></td></tr>
<tr><td>vosotros</td><td><em>os levantáis</em></td></tr><tr><td>ellos / ustedes</td><td><em>se levantan</em></td></tr></table>
<p>Courants : <em>llamarse</em>, <em>despertarse</em>, <em>ducharse</em>, <em>vestirse</em>, <em>acostarse</em>, <em>quedarse</em>, <em>irse</em>, <em>sentirse</em>, <em>equivocarse</em> (se tromper).</p>
<h3>Place du pronom</h3>
<p>Devant le verbe conjugué, ou <b>collé</b> à l'infinitif / au gérondif / à l'impératif : <em>Me voy a duchar</em> = <em>Voy a ducharme</em>. <em>¡Levántate!</em></p>
<h3>Le sens change</h3>
<ul>
<li><em>ir</em> (aller) / <em>irse</em> (s'en aller) : <em>Me voy.</em> = je m'en vais.</li>
<li><em>quedar</em> (se donner rendez-vous) / <em>quedarse</em> (rester) : <em>¿Quedamos a las ocho?</em> vs <em>Me quedo en casa.</em></li>
<li><em>dormir</em> / <em>dormirse</em> (s'endormir) · <em>llamar</em> (appeler) / <em>llamarse</em> (s'appeler).</li>
</ul>`,
  ex: [
    ['Yo ___ llamo Lucas.', 'me'],
    ['¿A qué hora ___ levantas?', 'te'],
    ['Nosotros ___ duchamos por la mañana.', 'nos'],
    ['Ella ___ acuesta tarde.', 'se'],
    ['¿Vosotros ___ quedáis en casa?', 'os'],
    ['Mañana voy a levantar___ temprano.', 'me'],
    ['Ya es tarde, ___ voy. (je m’en vais)', 'me'],
    ['« On se retrouve à 8 h ? » se dit…', ['¿Quedamos a las ocho?', '¿Nos quedamos a las ocho?'], 0],
    ['Mis amigos ___ en un hotel. (quedarse, présent)', 'se quedan'],
  ] },

{ id: 'posesivos', icon: '👉', level: 'A2', title: 'Possessifs & démonstratifs',
  summary: 'mi, tu, su… este, ese, aquel.',
  html: `
<table class="tbl"><tr><th>Français</th><th>Singulier</th><th>Pluriel</th></tr>
<tr><td>mon, ma</td><td><em>mi</em></td><td><em>mis</em></td></tr>
<tr><td>ton, ta</td><td><em>tu</em></td><td><em>tus</em></td></tr>
<tr><td>son, sa, votre (usted)</td><td><em>su</em></td><td><em>sus</em></td></tr>
<tr><td>notre</td><td><em>nuestro / nuestra</em></td><td><em>nuestros / nuestras</em></td></tr>
<tr><td>votre (vosotros)</td><td><em>vuestro / vuestra</em></td><td><em>vuestros / vuestras</em></td></tr>
<tr><td>leur, votre (ustedes)</td><td><em>su</em></td><td><em>sus</em></td></tr></table>
<p>Formes toniques (« à moi ») : <em>mío, tuyo, suyo, nuestro, vuestro</em> → <em>Es mío.</em> · <em>un amigo mío</em> (un de mes amis).</p>
<h3>Démonstratifs : trois distances</h3>
<table class="tbl"><tr><th>Distance</th><th>Masc.</th><th>Fém.</th><th>Neutre</th></tr>
<tr><td>ici (près de moi)</td><td><em>este / estos</em></td><td><em>esta / estas</em></td><td><em>esto</em></td></tr>
<tr><td>là (près de toi)</td><td><em>ese / esos</em></td><td><em>esa / esas</em></td><td><em>eso</em></td></tr>
<tr><td>là-bas (loin)</td><td><em>aquel / aquellos</em></td><td><em>aquella / aquellas</em></td><td><em>aquello</em></td></tr></table>
<p><em>¿Qué es esto?</em> (qu'est-ce que c'est ?) · <em>¡Eso es!</em> (exactement !) · <em>Por eso.</em> (c'est pour ça.)</p>`,
  ex: [
    ['___ piso es muy grande. (mon)', 'mi'],
    ['___ amigos son simpáticos. (tes)', 'tus'],
    ['¿Es ___ móvil, señora? (votre, usted)', 'su'],
    ['___ casa está en Gràcia. (notre)', 'nuestra'],
    ['¿Vivís con ___ padres? (vos, vosotros)', 'vuestros'],
    ['___ chaqueta es bonita. (cette, près de moi)', 'esta'],
    ['¿Qué es ___? (ça, près de toi)', 'eso'],
    ['___ montañas de allí son preciosas. (ces, là-bas)', 'aquellas'],
    ['Este libro es ___. (à moi)', 'mío'],
  ] },

{ id: 'indefinidos', icon: '🔍', level: 'A2', title: 'Quelqu’un, personne, quelque chose, rien',
  summary: 'algo, nada, alguien, nadie, algún, ningún… et la double négation.',
  html: `
<table class="tbl"><tr><th>Positif</th><th>Négatif</th></tr>
<tr><td><em>algo</em> (quelque chose)</td><td><em>nada</em> (rien)</td></tr>
<tr><td><em>alguien</em> (quelqu'un)</td><td><em>nadie</em> (personne)</td></tr>
<tr><td><em>alguno, alguna, algunos, algunas</em> (un, quelques)</td><td><em>ninguno, ninguna</em> (aucun, aucune)</td></tr>
<tr><td><em>siempre</em> (toujours)</td><td><em>nunca</em> (jamais)</td></tr>
<tr><td><em>también</em> (aussi)</td><td><em>tampoco</em> (non plus)</td></tr></table>
<h3>La double négation</h3>
<p>Si le mot négatif est <b>après</b> le verbe, il faut <b>no</b> devant : <em>No hay nadie.</em> · <em>No quiero nada.</em> · <em>No voy nunca a la playa.</em><br>S'il est <b>devant</b> le verbe, pas de « no » : <em>Nadie lo sabe.</em> · <em>Nunca voy a la playa.</em></p>
<h3>algún, ningún</h3>
<ul>
<li>Devant un nom masculin singulier, <em>alguno</em> devient <b>algún</b> et <em>ninguno</em> devient <b>ningún</b> : <em>¿Hay algún bar por aquí?</em> · <em>No tengo ningún problema.</em></li>
<li><em>Ninguno</em> s'emploie presque toujours au singulier : <em>No tengo ninguna duda.</em> (je n'ai aucun doute)</li>
<li>Seul, sans nom : <em>¿Tienes alguna pregunta? — No, ninguna.</em></li>
</ul>
<h3>Réagir : también, tampoco</h3>
<p><em>Me gusta el vermut. — A mí también.</em> · <em>No me gusta el fútbol. — A mí tampoco.</em> · <em>No hablo catalán. — Yo tampoco.</em></p>
<div class="tip">💡 <em>Algo</em> veut aussi dire « un peu » devant un adjectif : <em>Estoy algo cansado.</em> Et dans les magasins, <em>¿Algo más?</em> = « Autre chose ? ».</div>`,
  ex: [
    ['No hay ___ en casa. (personne)', 'nadie'],
    ['¿Quieres ___ de beber? (quelque chose)', 'algo'],
    ['No quiero ___, gracias. (rien)', 'nada'],
    ['¿Hay ___ farmacia por aquí? (une)', 'alguna'],
    ['¿Hay ___ bar abierto? (un)', 'algún'],
    ['No tengo ___ problema. (aucun)', 'ningún'],
    ['___ lo sabe. (personne)', 'Nadie'],
    ['— No me gusta el fútbol. — A mí ___.', 'tampoco'],
    ['— Me encanta la playa. — A mí ___.', 'también'],
    ['« Je ne vais jamais au cinéma » se dit…', ['No voy nunca al cine', 'Voy nunca al cine', 'No voy jamás nada al cine'], 0],
  ] },

{ id: 'preposiciones', icon: '📌', level: 'A2', title: 'Les prépositions a, en, de, con…',
  summary: 'voy a, estoy en, en tren, a pie, de… a… et la « a » devant les personnes.',
  html: `
<h3>a, en, de : les trois pièges</h3>
<ul>
<li><b>a</b> = direction (aller à) : <em>Voy a Barcelona.</em> · <em>Vamos a la playa.</em> · et l'heure : <em>a las ocho</em>.</li>
<li><b>en</b> = sans mouvement (être à, dans) : <em>Vivo en Barcelona.</em> · <em>Estoy en casa.</em> · et les mois, les saisons : <em>en enero</em>, <em>en verano</em>.</li>
<li><b>de</b> = origine, matière, appartenance : <em>Soy de Lyon.</em> · <em>una camiseta de algodón</em> · <em>el piso de Laura</em>.</li>
</ul>
<h3>Les transports</h3>
<p><b>en</b> + moyen de transport : <em>en metro</em>, <em>en bici</em>, <em>en coche</em>, <em>en avión</em>… mais <b>a pie</b> (à pied).</p>
<h3>Le temps et l'espace</h3>
<ul>
<li><em>de… a…</em> ou <em>desde… hasta…</em> (de… à…) : <em>Trabajo de nueve a cinco.</em> · <em>Fuimos andando desde la playa hasta Gràcia.</em></li>
<li><em>por la mañana, por la tarde, por la noche</em> (le matin, l'après-midi, le soir), mais <em>a las diez de la mañana</em>.</li>
<li><em>los lunes</em> (le lundi, chaque lundi) : pas de préposition ! <em>El sábado voy al mercado.</em></li>
</ul>
<h3>La « a » devant les personnes ⚠️</h3>
<p>Quand le complément direct est une <b>personne</b> (ou un animal qu'on aime), on ajoute <b>a</b> : <em>Veo a Marta.</em> · <em>Conozco a tu hermano.</em> · <em>Busco a mi perro.</em><br>Mais pas pour les choses : <em>Veo la playa.</em> · <em>Busco piso.</em></p>
<h3>con</h3>
<p><em>con</em> (avec) : <em>café con leche</em>. Avec les pronoms : <b>conmigo</b> (avec moi), <b>contigo</b> (avec toi) : <em>¿Vienes conmigo?</em></p>`,
  ex: [
    ['Mañana voy ___ Girona.', 'a'],
    ['Vivo ___ Barcelona desde enero.', 'en'],
    ['Soy ___ Francia.', 'de'],
    ['Voy al trabajo ___ metro.', 'en'],
    ['Hoy voy ___ pie.', 'a'],
    ['Conozco ___ tu hermana.', 'a'],
    ['La tienda abre ___ las nueve.', 'a'],
    ['¿Vienes ___ al cine? (avec moi)', 'conmigo'],
    ['« Je cherche un appartement » se dit…', ['Busco piso', 'Busco a piso', 'Busco de piso'], 0],
    ['« Le lundi, j’ai cours » se dit…', ['Los lunes tengo clase', 'En los lunes tengo clase', 'A los lunes tengo clase'], 0],
  ] },

{ id: 'porpara', icon: '🎯', level: 'A2', title: 'Por ou para ?',
  summary: 'Deux façons de dire « pour »… et « par ».',
  html: `
<h3>PARA → le but, la destination</h3>
<ul>
<li>But : <em>Estudio español para vivir en Barcelona.</em></li>
<li>Destinataire : <em>Este regalo es para ti.</em></li>
<li>Direction : <em>Salgo para Madrid.</em></li>
<li>Échéance : <em>Lo necesito para el lunes.</em></li>
<li>Opinion : <em>Para mí, es la mejor ciudad.</em></li>
</ul>
<h3>POR → la cause, le moyen, le passage</h3>
<ul>
<li>Cause : <em>Gracias por todo.</em> · <em>Por eso.</em></li>
<li>Moyen : <em>Te llamo por teléfono.</em></li>
<li>Lieu traversé : <em>Paseo por el barrio.</em></li>
<li>Moment de la journée : <em>por la mañana</em>, <em>por la noche</em></li>
<li>Prix, échange : <em>Lo compré por diez euros.</em></li>
</ul>
<p>Expressions : <em>por favor</em>, <em>por fin</em>, <em>por cierto</em>, <em>por supuesto</em>, <em>por ejemplo</em>, <em>por si acaso</em> (au cas où).</p>`,
  ex: [
    ['Gracias ___ tu ayuda.', 'por'],
    ['Este regalo es ___ ti.', 'para'],
    ['Estudio español ___ vivir en Barcelona.', 'para'],
    ['Me gusta pasear ___ el Born.', 'por'],
    ['Te llamo ___ teléfono.', 'por'],
    ['Necesito el informe ___ el viernes.', 'para'],
    ['Compré la bici ___ cien euros.', 'por'],
    ['Trabajo ___ la mañana.', 'por'],
    ['___ mí, Barcelona es la ciudad más bonita.', 'para'],
    ['¡___ fin es viernes!', 'por'],
    ['Salgo ___ Barcelona el 4 de enero.', 'para'],
  ] },

{ id: 'comparativos', icon: '📊', level: 'A2', title: 'Comparer',
  summary: 'más… que, tan… como, mejor, -ísimo.',
  html: `
<ul>
<li><b>más</b> + adj + <b>que</b> : <em>Barcelona es más grande que Lyon.</em></li>
<li><b>menos</b> + adj + <b>que</b> : <em>El bus es menos rápido que el metro.</em></li>
<li><b>tan</b> + adj + <b>como</b> : <em>Es tan caro como en París.</em></li>
<li><b>tanto / tanta / tantos / tantas</b> + nom + <b>como</b> : <em>Tengo tantos amigos como tú.</em></li>
<li>verbe + <b>tanto como</b> : <em>Trabajo tanto como tú.</em></li>
</ul>
<h3>Irréguliers</h3>
<p><em>mejor</em> (meilleur, mieux) · <em>peor</em> (pire) · <em>mayor</em> (plus âgé) · <em>menor</em> (plus jeune).</p>
<h3>Superlatifs</h3>
<p><em>Es la playa más bonita de Barcelona.</em> (le / la plus… <b>de</b>)<br>
Absolu avec <b>-ísimo</b> : <em>buenísimo</em>, <em>carísimo</em>, <em>muchísimo</em>, <em>riquísimo</em> (super bon !).</p>`,
  ex: [
    ['Barcelona es ___ grande que Lyon. (plus)', 'más'],
    ['El metro es ___ rápido como el coche. (aussi)', 'tan'],
    ['Esta paella es ___ que la otra. (meilleure)', 'mejor'],
    ['Mi hermana es ___ que yo. (plus âgée)', 'mayor'],
    ['Tengo ___ amigos como tú. (autant de)', 'tantos'],
    ['Es la calle ___ bonita del barrio.', 'más'],
    ['La comida está ___. (très bonne, en -ísima)', 'buenísima'],
    ['El piso es ___ caro que el otro. (moins)', 'menos'],
    ['Este café es ___ que el de ayer. (pire)', 'peor'],
  ] },

{ id: 'exclamaciones', icon: '😮', level: 'A2', title: 'S’exclamer : ¡qué…!, ¡cuánto…!',
  summary: '¡Qué bonito!, ¡qué de gente!, ¡cuánto tiempo!… pour réagir comme un Espagnol.',
  html: `
<p>Les Espagnols réagissent beaucoup, et avec enthousiasme ! N'oublie pas le <b>¡</b> au début et l'<b>accent</b> sur <em>qué, cuánto, cómo</em>.</p>
<ul>
<li><b>¡Qué + adjectif ou adverbe!</b> (que c'est…, comme…) : <em>¡Qué bonito!</em> · <em>¡Qué rico!</em> · <em>¡Qué bien!</em> · <em>¡Qué tarde es!</em></li>
<li><b>¡Qué + nom!</b> (quel… !) : <em>¡Qué calor!</em> · <em>¡Qué suerte!</em> · <em>¡Qué pena!</em> · <em>¡Qué rollo!</em></li>
<li><b>¡Qué + nom + tan / más + adjectif!</b> : <em>¡Qué piso tan bonito!</em> · <em>¡Qué día más bueno!</em></li>
<li><b>¡Qué de + nom!</b> (que de… !, familier) : <em>¡Qué de gente!</em></li>
<li><b>¡Cuánto, cuánta, cuántos, cuántas + nom!</b> (que de… !) : <em>¡Cuánto tiempo!</em> (ça fait longtemps !) · <em>¡Cuánta gente!</em> · <em>¡Cuántos turistas!</em></li>
<li><b>¡Cómo + verbe!</b> (comme… !) : <em>¡Cómo llueve!</em> · <em>¡Cómo me gusta este barrio!</em></li>
<li><b>¡Qué + adverbe + verbe!</b> : <em>¡Qué bien cocinas!</em></li>
</ul>
<h3>Les petits mots de réaction</h3>
<p><em>¡Vaya!</em> (eh bien ! mince !) · <em>¡Anda!</em> (tiens !) · <em>¡No me digas!</em> (sans blague !) · <em>¡Qué fuerte!</em> (c'est dingue !) · <em>¡Menos mal!</em> (heureusement !) · <em>¡Ojalá!</em> (pourvu que oui !)</p>
<div class="tip">💡 <em>¡Qué guay!</em> est très espagnol (trop bien !), mais à éviter dans un mail formel.</div>`,
  ex: [
    ['¡___ bonito es tu barrio!', 'Qué'],
    ['¡___ tiempo sin verte! (ça fait longtemps)', 'Cuánto'],
    ['¡___ gente hay en la playa! (que de)', 'Cuánta'],
    ['¡___ llueve hoy! (comme)', 'Cómo'],
    ['¡Qué piso ___ bonito!', 'tan|más'],
    ['¡Qué ___ gente! (que de monde, familier)', 'de'],
    ['« Quelle chance ! » se dit…', ['¡Qué suerte!', '¡Cuánta suerte es!', '¡Cómo suerte!'], 0],
    ['Quelqu’un t’annonce une nouvelle incroyable. Tu réponds…', ['¡No me digas!', '¡Menos mal!', '¡Que aproveche!'], 0],
    ['Tu avais peur de rater le train, mais il a du retard. Tu dis…', ['¡Menos mal!', '¡Qué pena!', '¡Qué rollo!'], 0],
    ['« ¡Cuántos turistas! » veut dire…', ['Que de touristes !', 'Combien de touristes ?', 'Quels touristes ?'], 0],
  ] },

{ id: 'diminutivos', icon: '🐣', level: 'A2', title: 'Les diminutifs : un momentito, un poquito',
  summary: '-ito, -cito, -illo : rendre les mots plus petits, plus tendres… ou plus polis.',
  html: `
<p>Les Espagnols adorent les diminutifs. Ils servent à dire que c'est petit, mais surtout à <b>adoucir</b> une phrase et à montrer de l'<b>affection</b>.</p>
<h3>Formation</h3>
<ul>
<li>Mot en <b>-o / -a</b> → on remplace par <b>-ito / -ita</b> : <em>momento → momentito</em>, <em>casa → casita</em>, <em>poco → poquito</em> (c → qu), <em>amiga → amiguita</em> (g → gu).</li>
<li>Mot en <b>-e, -n, -r</b> → <b>-cito / -cita</b> : <em>café → cafecito</em>, <em>joven → jovencito</em>, <em>amor → amorcito</em>.</li>
<li>Mot en <b>autre consonne</b> → <b>-ito</b> : <em>árbol → arbolito</em>, <em>papel → papelito</em>.</li>
<li>Les adverbes aussi : <em>cerca → cerquita</em>, <em>despacio → despacito</em>, <em>ahora → ahorita</em> (plutôt en Amérique latine).</li>
</ul>
<h3>Pourquoi on les utilise</h3>
<ul>
<li><b>Adoucir une demande</b> : <em>Un momentito, por favor.</em> · <em>¿Me das un poquito de agua?</em></li>
<li><b>Montrer de l'affection</b> : <em>abuelita</em>, <em>Juanito</em>, <em>mi niña → mi niñita</em>.</li>
<li><b>Minimiser</b> : <em>Es un problemilla.</em> (un petit souci) · <em>Espera un ratito.</em></li>
</ul>
<h3>-illo, -ín</h3>
<p>On entend aussi <em>-illo</em> (surtout dans le sud) : <em>un ratillo</em>, <em>un poquillo</em> ; et <em>-ín</em> : <em>pequeñín</em>. Certains sont devenus des mots à part entière : <em>la bombilla</em> (l'ampoule), <em>el bocadillo</em> (le sandwich), <em>la mantequilla</em> (le beurre).</p>
<div class="tip">💡 Entre collègues, <em>¿Nos tomamos un cafelito?</em> sonne très chaleureux.</div>`,
  ex: [
    ['Un ___, por favor. (momento)', 'momentito'],
    ['¿Me pones un ___ de agua? (poco)', 'poquito'],
    ['Vivimos en una ___ cerca de la playa. (casa)', 'casita'],
    ['¿Tomamos un ___? (café)', 'cafecito|cafelito'],
    ['Habla más ___, por favor. (despacio)', 'despacito'],
    ['La farmacia está muy ___. (cerca)', 'cerquita'],
    ['Mi ___ tiene noventa años. (abuela)', 'abuelita'],
    ['« Un problemilla », c’est…', ['un petit souci', 'un gros problème', 'un problème de maths'], 0],
    ['« El bocadillo » veut dire…', ['le sandwich', 'la petite bouche', 'le petit bocal'], 0],
    ['Pourquoi dit-on « Un momentito, por favor » ?', ['Pour être plus gentil et poli', 'Parce que ça dure moins d’une seconde', 'Parce que c’est du catalan'], 0],
  ] },

{ id: 'perfecto', icon: '✅', level: 'A2', title: 'Le passé composé (pretérito perfecto)',
  summary: 'he comido, has visto… pour aujourd’hui et les expériences.',
  html: `
<p>Formation : <b>haber</b> au présent + <b>participe passé</b>.</p>
<table class="tbl"><tr><th></th><th>haber</th><th>+ participe</th></tr>
<tr><td>yo</td><td><em>he</em></td><td rowspan="6"><em>hablado</em> (-ar → -ado)<br><em>comido</em> (-er → -ido)<br><em>vivido</em> (-ir → -ido)</td></tr>
<tr><td>tú</td><td><em>has</em></td></tr><tr><td>él / usted</td><td><em>ha</em></td></tr>
<tr><td>nosotros</td><td><em>hemos</em></td></tr><tr><td>vosotros</td><td><em>habéis</em></td></tr><tr><td>ellos</td><td><em>han</em></td></tr></table>
<p><b>Participes irréguliers</b> : <em>hecho</em> (hacer), <em>dicho</em> (decir), <em>visto</em> (ver), <em>puesto</em> (poner), <em>vuelto</em> (volver), <em>escrito</em> (escribir), <em>abierto</em> (abrir), <em>roto</em> (romper), <em>muerto</em> (morir).</p>
<h3>Quand l'utiliser (en Espagne)</h3>
<ul>
<li>Période <b>pas encore terminée</b> : <em>hoy</em>, <em>esta mañana</em>, <em>esta semana</em>, <em>este año</em> → <em>Hoy he comido paella.</em></li>
<li><b>Expérience</b> de vie : <em>¿Has estado en Barcelona?</em> · <em>Nunca he comido calçots.</em></li>
<li>Avec <em>ya</em> (déjà) et <em>todavía no</em> (pas encore) : <em>Ya he pedido cita.</em></li>
</ul>
<div class="tip">⚠️ Toujours <b>haber</b>, jamais « être » : <em>He ido</em> = je suis allé(e). Le participe ne s'accorde jamais et ne se sépare jamais de haber : <em>Las he visto.</em></div>`,
  ex: [
    ['Hoy ___ comido paella. (yo)', 'he'],
    ['¿___ estado en Barcelona? (tú)', 'has'],
    ['Esta semana nosotros ___ trabajado mucho.', 'hemos'],
    ['Ella ha ___ una carta. (escribir)', 'escrito'],
    ['¿Qué has ___ hoy? (hacer)', 'hecho'],
    ['Todavía no he ___ la Sagrada Familia. (ver)', 'visto'],
    ['¿Habéis ___ a casa? (volver)', 'vuelto'],
    ['Ellos ya han ___ el piso. (alquilar)', 'alquilado'],
    ['Je suis allé(e) au marché ce matin → Esta mañana ___ ido al mercado.', 'he'],
    ['Traduis : Je n’ai jamais mangé de calçots.', 'nunca he comido calçots|no he comido nunca calçots'],
  ] },

{ id: 'indefinido', icon: '⏮️', level: 'A2', title: 'Le passé simple (pretérito indefinido)',
  summary: 'hablé, comí, fui… pour hier et les actions terminées.',
  html: `
<p>Pour une action <b>terminée dans une période terminée</b> : <em>ayer</em>, <em>anoche</em>, <em>la semana pasada</em>, <em>el año pasado</em>, <em>en 2020</em>, <em>hace dos días</em>. À l'oral, c'est l'équivalent de notre passé composé.</p>
<table class="tbl"><tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
<tr><td>yo</td><td><em>hablé</em></td><td><em>comí</em></td><td><em>viví</em></td></tr>
<tr><td>tú</td><td><em>hablaste</em></td><td><em>comiste</em></td><td><em>viviste</em></td></tr>
<tr><td>él / usted</td><td><em>habló</em></td><td><em>comió</em></td><td><em>vivió</em></td></tr>
<tr><td>nosotros</td><td><em>hablamos</em></td><td><em>comimos</em></td><td><em>vivimos</em></td></tr>
<tr><td>vosotros</td><td><em>hablasteis</em></td><td><em>comisteis</em></td><td><em>vivisteis</em></td></tr>
<tr><td>ellos</td><td><em>hablaron</em></td><td><em>comieron</em></td><td><em>vivieron</em></td></tr></table>
<h3>Irréguliers fréquents (sans accent !)</h3>
<p><b>ser / ir</b> (identiques) : <em>fui, fuiste, fue, fuimos, fuisteis, fueron</em><br>
Radical spécial + <em>-e, -iste, -o, -imos, -isteis, -ieron</em> : <em>tener → tuve</em>, <em>estar → estuve</em>, <em>poder → pude</em>, <em>poner → puse</em>, <em>saber → supe</em>, <em>querer → quise</em>, <em>venir → vine</em>, <em>hacer → hice, hizo</em>, <em>decir → dije, dijeron</em>.<br>
<em>dar → di, dio</em> · <em>ver → vi, vio</em> · <em>hay → hubo</em>.</p>
<p>Verbes en -ir à diphtongue, à la 3<sup>e</sup> personne : <em>pidió</em>, <em>durmió</em>, <em>sintió</em>. Orthographe à « yo » : <em>busqué</em>, <em>llegué</em>, <em>empecé</em>.</p>
<div class="tip">💡 <em>Hoy he comido</em> (aujourd'hui) mais <em>Ayer comí</em> (hier).</div>`,
  ex: [
    ['Ayer ___ con mis amigos. (cenar, yo)', 'cené'],
    ['El año pasado ___ a Barcelona. (ir, yo)', 'fui'],
    ['¿Qué ___ anoche? (hacer, tú)', 'hiciste'],
    ['Ella ___ a las diez. (llegar)', 'llegó'],
    ['Nosotros ___ en la playa todo el día. (estar)', 'estuvimos'],
    ['Ellos ___ una casa en la montaña. (alquilar)', 'alquilaron'],
    ['¿___ la película? (ver, vosotros)', 'visteis'],
    ['Yo ___ el autobús a las ocho. (coger)', 'cogí'],
    ['Mi hermano ___ diez horas. (dormir)', 'durmió'],
    ['Yo ___ las llaves por todas partes. (buscar)', 'busqué'],
    ['___ he visto a Marta.', ['Hoy', 'Ayer'], 0],
    ['___ vi a Marta.', ['Esta mañana', 'Ayer'], 1],
  ] },

{ id: 'duracion', icon: '⏳', level: 'A2', title: 'Dire quand : hace, desde, dentro de, durante',
  summary: 'il y a, depuis, dans, pendant… sans se tromper.',
  html: `
<table class="tbl"><tr><th>Français</th><th>Espagnol</th><th>Exemple</th></tr>
<tr><td>il y a (passé)</td><td><b>hace</b> + durée</td><td><em>Llegué hace dos semanas.</em></td></tr>
<tr><td>depuis + date</td><td><b>desde</b></td><td><em>Vivo aquí desde enero.</em></td></tr>
<tr><td>depuis + durée</td><td><b>desde hace</b></td><td><em>Vivo aquí desde hace tres meses.</em></td></tr>
<tr><td>ça fait… que</td><td><b>hace</b> + durée + <b>que</b></td><td><em>Hace tres meses que vivo aquí.</em></td></tr>
<tr><td>dans (futur)</td><td><b>dentro de</b></td><td><em>Vuelvo dentro de una hora.</em></td></tr>
<tr><td>en (temps mis)</td><td><b>en</b></td><td><em>Lo hice en diez minutos.</em></td></tr>
<tr><td>pendant</td><td><b>durante</b></td><td><em>Viví en Madrid durante un año.</em></td></tr>
<tr><td>au bout de</td><td><b>al cabo de</b>, <b>a los…</b></td><td><em>A los dos días, me llamó.</em></td></tr>
<tr><td>jusqu'à</td><td><b>hasta</b></td><td><em>Me quedo hasta junio.</em></td></tr></table>
<h3>Les pièges</h3>
<ul>
<li>« Dans une heure » se dit en principe <em>dentro de una hora</em>, alors que <em>en una hora</em> = le temps mis : <em>Llego en una hora</em> (je mets une heure à arriver). À l'oral, beaucoup d'Espagnols disent quand même <em>en una hora</em> pour « dans une heure ».</li>
<li>Comme en français, « depuis » se construit avec le <b>présent</b> : <em>Estudio español desde hace un año.</em></li>
<li>On dit aussi <em>Llevo tres meses aquí</em> (voir la leçon « Durée, reprise, arrêt »).</li>
<li>Pour poser la question : <em>¿Desde cuándo vives aquí?</em> · <em>¿Cuánto tiempo hace que estudias español?</em> · <em>¿Hace cuánto llegaste?</em></li>
</ul>`,
  ex: [
    ['Llegué a Barcelona ___ dos semanas. (il y a)', 'hace'],
    ['Vivo aquí ___ enero.', 'desde'],
    ['Estudio español desde ___ un año.', 'hace'],
    ['___ tres meses que vivo aquí.', 'Hace'],
    ['Vuelvo ___ de una hora. (dans)', 'dentro'],
    ['Viví en Madrid ___ un año. (pendant)', 'durante'],
    ['Me quedo ___ junio. (jusqu’à)', 'hasta'],
    ['¿Desde ___ vives en Gràcia?', 'cuándo'],
    ['« J’ai fait le trajet en vingt minutes » se dit…', ['Hice el trayecto en veinte minutos', 'Hice el trayecto dentro de veinte minutos', 'Hice el trayecto desde veinte minutos'], 0],
    ['« J’apprends l’espagnol depuis six mois » se dit…', ['Aprendo español desde hace seis meses', 'Aprendo español hace seis meses', 'Aprendí español desde seis meses'], 0],
  ] },

{ id: 'imperfecto', icon: '🎞️', level: 'B1', title: 'L’imparfait (pretérito imperfecto)',
  summary: 'Décrire le passé, les habitudes… et le contraster avec l’indefinido.',
  html: `
<table class="tbl"><tr><th></th><th>hablar</th><th>comer / vivir</th></tr>
<tr><td>yo</td><td><em>hablaba</em></td><td><em>comía</em></td></tr>
<tr><td>tú</td><td><em>hablabas</em></td><td><em>comías</em></td></tr>
<tr><td>él / usted</td><td><em>hablaba</em></td><td><em>comía</em></td></tr>
<tr><td>nosotros</td><td><em>hablábamos</em></td><td><em>comíamos</em></td></tr>
<tr><td>vosotros</td><td><em>hablabais</em></td><td><em>comíais</em></td></tr>
<tr><td>ellos</td><td><em>hablaban</em></td><td><em>comían</em></td></tr></table>
<p>Seulement 3 irréguliers : <em>ser → era</em>, <em>ir → iba</em>, <em>ver → veía</em>.</p>
<h3>Utilisation (comme en français)</h3>
<ul>
<li>Description, contexte : <em>Hacía sol y había mucha gente.</em></li>
<li>Habitude passée : <em>De pequeño, iba a la playa todos los veranos.</em></li>
<li>Action en cours, interrompue : <em>Estaba en la ducha cuando sonó el teléfono.</em></li>
</ul>
<div class="tip">💡 Imparfait = le décor (ce qui durait). Indefinido = l'événement (ce qui s'est passé, d'un coup). <em>Mientras cocinaba, llegó Pablo.</em></div>`,
  ex: [
    ['Cuando era pequeño, ___ en Lyon. (vivir)', 'vivía'],
    ['Antes yo ___ mucho al cine. (ir)', 'iba'],
    ['De pequeña, ___ muy tímida. (ser)', 'era'],
    ['Todos los veranos ___ a la playa. (ir, nosotros)', 'íbamos'],
    ['Hacía sol y la gente ___ en la terraza. (estar)', 'estaba'],
    ['Yo ___ la tele cuando llamaste. (ver)', 'veía'],
    ['Mientras cocinaba, ___ el teléfono.', ['sonaba', 'sonó'], 1],
    ['Antes no ___ hablar español. (saber, yo)', 'sabía'],
    ['Ayer ___ a Marta en el metro.', ['vi', 'veía'], 0],
    ['Mis abuelos ___ en el campo. (trabajar)', 'trabajaban'],
  ] },

{ id: 'gerundio', icon: '⏳', level: 'A2', title: 'Estar + gérondif',
  summary: 'Estoy aprendiendo : « être en train de ».',
  html: `
<p>Gérondif : <b>-ar → -ando</b> (<em>hablando</em>), <b>-er / -ir → -iendo</b> (<em>comiendo</em>, <em>viviendo</em>).</p>
<p>Irréguliers : <em>leyendo</em> (leer), <em>oyendo</em> (oír), <em>yendo</em> (ir), <em>durmiendo</em> (dormir), <em>pidiendo</em> (pedir), <em>diciendo</em> (decir), <em>sintiendo</em> (sentir), <em>viniendo</em> (venir).</p>
<h3>Utilisations</h3>
<ul>
<li><b>estar + gérondif</b> = être en train de : <em>Estoy aprendiendo español.</em> · <em>¿Qué estás haciendo?</em></li>
<li><b>seguir + gérondif</b> = continuer à : <em>Sigo buscando piso.</em></li>
<li><b>llevar + durée + gérondif</b> = ça fait… que : <em>Llevo dos meses estudiando español.</em></li>
</ul>`,
  ex: [
    ['Estoy ___ español. (aprender)', 'aprendiendo'],
    ['¿Qué estás ___? (hacer)', 'haciendo'],
    ['Está ___. (llover)', 'lloviendo'],
    ['Nosotros estamos ___ la cena. (preparar)', 'preparando'],
    ['Mi compañero está ___. (dormir)', 'durmiendo'],
    ['Estoy ___ un libro. (leer)', 'leyendo'],
    ['Llevo dos meses ___ español. (estudiar)', 'estudiando'],
    ['Ellos ___ hablando. (estar)', 'están'],
    ['Sigo ___ piso. (buscar)', 'buscando'],
  ] },

{ id: 'pronombres', icon: '🔄', level: 'A2', title: 'Pronoms compléments (lo, la, le, se lo)',
  summary: 'Lo tengo, te lo doy, dímelo…',
  html: `
<table class="tbl"><tr><th></th><th>COD (le, la, les)</th><th>COI (lui, leur)</th></tr>
<tr><td>moi</td><td><em>me</em></td><td><em>me</em></td></tr>
<tr><td>toi</td><td><em>te</em></td><td><em>te</em></td></tr>
<tr><td>lui, elle, vous (usted)</td><td><em>lo / la</em></td><td><em>le</em></td></tr>
<tr><td>nous</td><td><em>nos</em></td><td><em>nos</em></td></tr>
<tr><td>vous (vosotros)</td><td><em>os</em></td><td><em>os</em></td></tr>
<tr><td>eux, elles, vous (ustedes)</td><td><em>los / las</em></td><td><em>les</em></td></tr></table>
<p><em>¿Tienes las llaves? — Sí, las tengo.</em> · <em>Le escribo a Marta.</em> (je lui écris)</p>
<h3>Place</h3>
<p>Devant le verbe conjugué, mais <b>collé</b> à l'infinitif, au gérondif et à l'impératif affirmatif : <em>Lo voy a comprar</em> = <em>Voy a comprarlo</em>. <em>¡Dímelo!</em> · <em>No me lo digas.</em></p>
<h3>Deux pronoms ensemble</h3>
<p>Ordre : COI puis COD → <em>me lo</em>, <em>te la</em>, <em>nos los</em>. Et <b>le / les + lo / la → se lo / se la</b> : <em>Le doy el regalo → Se lo doy.</em></p>
<div class="tip">💡 À Madrid on entend souvent <em>le</em> pour un homme en COD (<em>le veo</em> = je le vois) : c'est accepté.</div>`,
  ex: [
    ['¿Tienes el billete? — Sí, ___ tengo.', 'lo'],
    ['¿Conoces a Marta? — Sí, ___ conozco.', 'la'],
    ['¿Compras las entradas? — Sí, ___ compro.', 'las'],
    ['¿Me llamas mañana? — Sí, ___ llamo.', 'te'],
    ['Doy el regalo a Pedro → ___ doy el regalo.', 'le'],
    ['Doy el regalo a Pedro → ___ doy.', 'se lo'],
    ['¿Me pasas la sal? — Sí, te ___ paso.', 'la'],
    ['Voy a comprar___. (le pain)', 'lo'],
    ['Traduis : Dis-le-moi ! (tú)', 'dímelo'],
  ] },

{ id: 'futuro', icon: '🔮', level: 'B1', title: 'Futur & conditionnel',
  summary: 'hablaré, podría, me gustaría… et la politesse.',
  html: `
<p>Les deux se forment sur <b>l'infinitif entier</b> :</p>
<table class="tbl"><tr><th></th><th>Futur</th><th>Conditionnel</th></tr>
<tr><td>yo</td><td><em>hablaré</em></td><td><em>hablaría</em></td></tr>
<tr><td>tú</td><td><em>hablarás</em></td><td><em>hablarías</em></td></tr>
<tr><td>él / usted</td><td><em>hablará</em></td><td><em>hablaría</em></td></tr>
<tr><td>nosotros</td><td><em>hablaremos</em></td><td><em>hablaríamos</em></td></tr>
<tr><td>vosotros</td><td><em>hablaréis</em></td><td><em>hablaríais</em></td></tr>
<tr><td>ellos</td><td><em>hablarán</em></td><td><em>hablarían</em></td></tr></table>
<p><b>Radicaux irréguliers</b> (les mêmes pour les deux) : <em>tendr-</em> (tener), <em>podr-</em> (poder), <em>querr-</em> (querer), <em>sabr-</em> (saber), <em>har-</em> (hacer), <em>dir-</em> (decir), <em>vendr-</em> (venir), <em>pondr-</em> (poner), <em>saldr-</em> (salir), <em>habr-</em> (haber).</p>
<h3>Le futur sert aussi à faire une supposition</h3>
<p><em>¿Dónde está Marta? — Estará en clase.</em> (elle doit être en cours)</p>
<h3>Le conditionnel = politesse et conseils</h3>
<p><em>Me gustaría un café.</em> · <em>¿Podrías ayudarme?</em> · <em>Yo que tú, cogería el metro.</em> (à ta place…)</p>`,
  ex: [
    ['Mañana ___ calor. (hacer)', 'hará'],
    ['El año que viene ___ en Barcelona. (vivir, yo)', 'viviré'],
    ['¿___ tiempo esta tarde? (tener, tú)', 'tendrás'],
    ['Nosotros ___ el lunes. (salir)', 'saldremos'],
    ['Te lo ___ mañana. (decir, yo)', 'diré'],
    ['¿Dónde está Marta? — No sé, ___ en clase. (estar, supposition)', 'estará'],
    ['Me ___ un café con leche, por favor. (gustar, conditionnel)', 'gustaría'],
    ['¿___ ayudarme? (poder, tú, conditionnel)', 'podrías'],
    ['Yo que tú, ___ el metro. (coger, conditionnel)', 'cogería'],
    ['¿Qué ___ tú en mi lugar? (hacer, conditionnel)', 'harías'],
  ] },

{ id: 'imperativo', icon: '👆', level: 'B1', title: 'L’impératif',
  summary: 'Sigue recto, ven, dime, no te preocupes…',
  html: `
<table class="tbl"><tr><th></th><th>hablar</th><th>comer</th><th>escribir</th></tr>
<tr><td>tú</td><td><em>habla</em></td><td><em>come</em></td><td><em>escribe</em></td></tr>
<tr><td>usted</td><td><em>hable</em></td><td><em>coma</em></td><td><em>escriba</em></td></tr>
<tr><td>vosotros</td><td><em>hablad</em></td><td><em>comed</em></td><td><em>escribid</em></td></tr>
<tr><td>ustedes</td><td><em>hablen</em></td><td><em>coman</em></td><td><em>escriban</em></td></tr></table>
<ul>
<li><b>tú</b> = 3<sup>e</sup> personne du présent (<em>sigue</em>, <em>cierra</em>, <em>pide</em>). Irréguliers : <em>ten, ven, pon, sal, haz, di, ve, sé</em>.</li>
<li><b>vosotros</b> = infinitif avec <b>-d</b> au lieu de -r (<em>id</em> pour ir).</li>
<li><b>usted / ustedes</b> = subjonctif : <em>gire</em>, <em>venga</em>, <em>pasen</em>.</li>
<li><b>Négatif</b> = toujours le subjonctif : <em>no hables</em>, <em>no vengas</em>, <em>no habléis</em>.</li>
</ul>
<p>Les pronoms se collent à l'affirmatif, se placent devant au négatif : <em>Llámame</em> / <em>No me llames</em> · <em>Siéntate</em> / <em>No te sientes</em>.</p>
<h3>Très utiles à Barcelone</h3>
<p><em>Oye / Oiga</em> (dis / dites), <em>Mira / Mire</em> (regarde / regardez), <em>Perdona / Perdone</em>, <em>Sigue recto</em>, <em>Gira a la izquierda</em>, <em>Espera</em>, <em>Déjame pasar</em>, <em>No te preocupes</em>.</p>`,
  ex: [
    ['___ todo recto. (seguir, tú)', 'sigue'],
    ['___ aquí, por favor. (venir, tú)', 'ven'],
    ['___ la verdad. (decir, tú)', 'di'],
    ['___ los deberes. (hacer, tú)', 'haz'],
    ['Perdone, ___ a la derecha. (girar, usted)', 'gire'],
    ['No ___ tarde. (llegar, tú)', 'llegues'],
    ['¡___ la puerta! (cerrar, vosotros)', 'cerrad'],
    ['Traduis : Appelle-moi demain ! (tú)', 'llámame mañana'],
    ['No me ___ eso. (decir, tú)', 'digas'],
    ['___ por aquí. (pasar, ustedes)', 'pasen'],
  ] },

{ id: 'subjuntivo', icon: '🌈', level: 'B1', title: 'Le subjonctif présent (les bases)',
  summary: 'Quiero que vengas, ojalá, cuando llegues…',
  html: `
<p><b>Formation</b> : on part du « yo » au présent, on enlève le -o, et on « inverse » les voyelles : <b>-ar → -e</b>, <b>-er / -ir → -a</b>.</p>
<table class="tbl"><tr><th></th><th>hablar</th><th>comer</th><th>tener (tengo)</th></tr>
<tr><td>yo</td><td><em>hable</em></td><td><em>coma</em></td><td><em>tenga</em></td></tr>
<tr><td>tú</td><td><em>hables</em></td><td><em>comas</em></td><td><em>tengas</em></td></tr>
<tr><td>él / usted</td><td><em>hable</em></td><td><em>coma</em></td><td><em>tenga</em></td></tr>
<tr><td>nosotros</td><td><em>hablemos</em></td><td><em>comamos</em></td><td><em>tengamos</em></td></tr>
<tr><td>vosotros</td><td><em>habléis</em></td><td><em>comáis</em></td><td><em>tengáis</em></td></tr>
<tr><td>ellos</td><td><em>hablen</em></td><td><em>coman</em></td><td><em>tengan</em></td></tr></table>
<p>Irréguliers : <em>ser → sea</em>, <em>estar → esté</em>, <em>ir → vaya</em>, <em>saber → sepa</em>, <em>haber → haya</em>, <em>dar → dé</em>.</p>
<h3>Quand l'utiliser</h3>
<ul>
<li>Volonté sur quelqu'un d'autre : <em>Quiero que vengas.</em></li>
<li>Souhait : <em>Espero que te guste.</em> · <em>Ojalá haga sol.</em></li>
<li>Jugement : <em>Es importante que pidas cita.</em> · <em>Es mejor que…</em></li>
<li>But : <em>Te lo explico para que lo entiendas.</em></li>
<li>⚠️ <b>cuando + futur</b> : <em>Cuando llegues, llámame.</em> (en français : « quand tu arriveras »)</li>
<li>Vœux : <em>¡Que te vaya bien!</em> · <em>¡Que lo pases bien!</em> · <em>¡Que te mejores!</em></li>
</ul>
<p><em>Creo que está en casa</em> (indicatif) mais <em>No creo que esté en casa</em> (subjonctif).</p>`,
  ex: [
    ['Quiero que ___ a la fiesta. (venir, tú)', 'vengas'],
    ['Espero que ___ buen tiempo. (hacer)', 'haga'],
    ['Ojalá ___ un piso pronto. (encontrar, yo)', 'encuentre'],
    ['Cuando ___ a Barcelona, llámame. (llegar, tú)', 'llegues'],
    ['Es importante que ___ cita previa. (pedir, tú)', 'pidas'],
    ['¡Que lo ___ bien! (pasar, tú)', 'pases'],
    ['No creo que ___ abierto hoy. (estar)', 'esté'],
    ['Te llamo para que me ___. (ayudar, tú)', 'ayudes'],
    ['Creo que Marta ___ en casa.', ['está', 'esté'], 0],
    ['Mis padres quieren que ___ más. (estudiar, yo)', 'estudie'],
    ['¡Que te ___ bien! (ir)', 'vaya'],
  ] },

/* ---------- Pour continuer à progresser sur place (B1 → B2) ---------- */

{ id: 'relato', icon: '📚', level: 'B1', title: 'Raconter au passé : les trois temps',
  summary: 'Perfecto, indefinido ou imperfecto ? Raconter une histoire sans hésiter.',
  html: `
<p>Pour raconter, l'espagnol d'Espagne utilise trois temps du passé. Le choix dépend du <b>moment</b> et du <b>rôle</b> de l'action dans l'histoire.</p>
<table class="tbl"><tr><th>Temps</th><th>Quand l'utiliser</th><th>Exemple</th></tr>
<tr><td>Perfecto<br><em>he comido</em></td><td>Période pas encore terminée : <em>hoy</em>, <em>esta mañana</em>, <em>esta semana</em>, <em>este año</em> · expérience : <em>alguna vez</em>, <em>nunca</em>, <em>ya</em>, <em>todavía no</em></td><td><em>Hoy he comido paella.</em></td></tr>
<tr><td>Indefinido<br><em>comí</em></td><td>Moment terminé : <em>ayer</em>, <em>el lunes</em>, <em>la semana pasada</em>, <em>en 2020</em>, <em>hace dos días</em></td><td><em>Ayer comí paella.</em></td></tr>
<tr><td>Imperfecto<br><em>comía</em></td><td>Décor, description, habitude</td><td><em>De niño, comía paella los domingos.</em></td></tr></table>
<h3>Une histoire = un décor + des événements</h3>
<p><em>Era sábado y hacía mucho calor.</em> (décor) <em>Fuimos a la playa y nos bañamos.</em> (événements) <em>Había mucha gente y el agua estaba fría.</em> (description) <em>De repente, empezó a llover.</em> (événement)</p>
<h3>Les petits mots qui aident</h3>
<ul>
<li>Pour enchaîner : <em>primero</em>, <em>luego</em>, <em>después</em>, <em>al final</em>, <em>de repente</em> (tout à coup).</li>
<li>Pour situer : <em>hace dos años</em> (il y a deux ans), <em>al día siguiente</em> (le lendemain), <em>esa noche</em> (ce soir-là).</li>
</ul>
<div class="tip">💡 En Espagne, ce qui s'est passé <b>aujourd'hui</b> se dit au perfecto : <em>Esta mañana me he levantado tarde.</em> En Amérique latine, on dirait plutôt <em>me levanté</em>.</div>`,
  ex: [
    ['Esta mañana ___ tarde. (levantarse, yo)', 'me he levantado'],
    ['Ayer ___ al cine con Marta. (ir, yo)', 'fui'],
    ['Cuando ___ pequeña, vivía en Lyon. (ser, yo)', 'era'],
    ['¿___ alguna vez la paella? (probar, tú)', 'has probado'],
    ['El año pasado ___ a Madrid. (viajar, nosotros)', 'viajamos'],
    ['___ sol y la playa estaba llena. (hacer)', 'hacía'],
    ['De repente, ___ a llover. (empezar)', 'empezó'],
    ['Esta semana ___ mucho. (trabajar, yo)', 'he trabajado'],
    ['Esa noche, mientras ___, llamó mi madre. (cenar, nosotros)', 'cenábamos'],
    ['Todavía no ___ el NIE. (recibir, yo)', 'he recibido'],
    ['Ayer ___ en un restaurante muy bueno.', ['he cenado', 'cené', 'cenaba'], 1],
  ] },

{ id: 'pluscuamperfecto', icon: '⏪', level: 'B1', title: 'Le plus-que-parfait',
  summary: 'Había hecho, había visto… l’action d’avant dans un récit.',
  html: `
<p>Il se forme avec l'imparfait de <b>haber</b> + le participe passé, exactement comme « j'avais fait » :</p>
<table class="tbl"><tr><th></th><th>haber</th><th>+ participe</th></tr>
<tr><td>yo</td><td><em>había</em></td><td rowspan="6">hablado, comido, vivido…</td></tr>
<tr><td>tú</td><td><em>habías</em></td></tr>
<tr><td>él / usted</td><td><em>había</em></td></tr>
<tr><td>nosotros</td><td><em>habíamos</em></td></tr>
<tr><td>vosotros</td><td><em>habíais</em></td></tr>
<tr><td>ellos</td><td><em>habían</em></td></tr></table>
<p>Participes irréguliers : <em>hecho</em> (hacer), <em>dicho</em> (decir), <em>visto</em> (ver), <em>puesto</em> (poner), <em>vuelto</em> (volver), <em>escrito</em> (escribir), <em>abierto</em> (abrir), <em>roto</em> (romper), <em>muerto</em> (morir).</p>
<h3>Quand l'utiliser</h3>
<ul>
<li>Une action antérieure à une autre, dans le passé : <em>Cuando llegué, la película ya había empezado.</em></li>
<li>Une première fois : <em>Nunca había visto el mar.</em> (je n'avais jamais vu la mer)</li>
<li>Pour rapporter des paroles : <em>Me dijo que había perdido las llaves.</em></li>
</ul>
<div class="tip">💡 Comme pour le passé composé, on ne sépare jamais <em>haber</em> du participe : <em>ya lo había hecho</em>, jamais « había ya hecho ».</div>`,
  ex: [
    ['Cuando llegué, la película ya ___. (empezar)', 'había empezado'],
    ['Nunca ___ el mar antes de ese viaje. (ver, yo)', 'había visto'],
    ['Me dijo que ___ las llaves. (perder, él)', 'había perdido'],
    ['¿___ estado antes en Barcelona? (haber, tú)', 'habías'],
    ['Cuando llamaste, ya ___ la cena. (hacer, nosotros)', 'habíamos hecho'],
    ['No sabía que ___ a vivir a España. (volver, vosotros)', 'habíais vuelto'],
    ['Ellos ya ___ cuando llegó el tren. (salir)', 'habían salido'],
    ['Le participe de « escribir » est…', ['escribido', 'escrito'], 1],
    ['Le participe de « romper » est…', ['roto', 'rompido'], 0],
    ['Me di cuenta de que ___ la puerta abierta. (dejar, yo)', 'había dejado'],
  ] },

{ id: 'perifrasis2', icon: '🔄', level: 'B1', title: 'Durée, reprise, arrêt : llevar, seguir, volver a…',
  summary: 'Llevo tres meses aquí, sigo buscando, vuelve a llamar…',
  html: `
<ul>
<li><b>llevar + durée + gérondif</b> = ça fait … que : <em>Llevo tres meses viviendo en Barcelona.</em> · <em>¿Cuánto tiempo llevas estudiando español?</em></li>
<li><b>seguir + gérondif</b> = continuer à, être toujours en train de : <em>Sigo buscando piso.</em> · <em>¿Sigues trabajando allí?</em></li>
<li><b>volver a + infinitif</b> = refaire, re- : <em>Vuelve a llamar más tarde.</em> · <em>No lo volveré a hacer.</em></li>
<li><b>dejar de + infinitif</b> = arrêter de : <em>He dejado de fumar.</em></li>
<li><b>ponerse a + infinitif</b> = se mettre à : <em>Se puso a llover.</em></li>
<li><b>estar a punto de + infinitif</b> = être sur le point de : <em>El tren está a punto de salir.</em></li>
<li><b>soler + infinitif</b> = avoir l'habitude de : <em>Suelo comer a las dos.</em></li>
<li><b>acabar de + infinitif</b> = venir de (rappel) : <em>Acabo de llegar.</em></li>
</ul>
<div class="tip">💡 « Ça fait deux ans que j'habite ici » : <em>Llevo dos años viviendo aquí</em> ou <em>Hace dos años que vivo aquí</em>. Les deux sont corrects et très courants.</div>`,
  ex: [
    ['___ tres meses viviendo en Barcelona. (llevar, yo)', 'llevo'],
    ['¿Cuánto tiempo llevas ___ español? (estudiar)', 'estudiando'],
    ['Sigo ___ piso. (buscar)', 'buscando'],
    ['He dejado ___ fumar.', 'de'],
    ['No lo ___ a hacer nunca más. (volver, yo, futur)', 'volveré'],
    ['El tren está a punto ___ salir.', 'de'],
    ['___ comer a las dos. (soler, yo)', 'suelo'],
    ['De repente se puso ___ llover.', 'a'],
    ['« Je viens d’arriver » se dit…', ['Vengo de llegar', 'Acabo de llegar', 'Llevo llegando'], 1],
    ['« Il continue à pleuvoir » se dit…', ['Sigue lloviendo', 'Vuelve a llover', 'Deja de llover'], 0],
  ] },

{ id: 'devenir', icon: '🦋', level: 'B1', title: 'Devenir : ponerse, volverse, hacerse, quedarse',
  summary: 'Il n’y a pas un seul verbe pour « devenir » : tout dépend du changement.',
  html: `
<p>Le français dit « devenir » à tout bout de champ. L'espagnol choisit le verbe selon le <b>type de changement</b> :</p>
<table class="tbl"><tr><th>Verbe</th><th>Changement</th><th>Exemples</th></tr>
<tr><td><b>ponerse</b> + adjectif</td><td>rapide, passager (humeur, santé, couleur)</td><td><em>Me pongo nervioso.</em> · <em>Se puso rojo.</em> · <em>Se ha puesto enfermo.</em></td></tr>
<tr><td><b>volverse</b> + adjectif</td><td>profond, durable, souvent négatif (caractère)</td><td><em>Se ha vuelto muy egoísta.</em> · <em>¿Te has vuelto loco?</em></td></tr>
<tr><td><b>hacerse</b> + nom ou adjectif</td><td>par effort, par choix (métier, idées, argent)</td><td><em>Se hizo médica.</em> · <em>Me he hecho vegetariano.</em> · <em>Se hicieron ricos.</em> · <em>Se hace tarde.</em></td></tr>
<tr><td><b>quedarse</b> + adjectif</td><td>état qui résulte d'un événement (souvent subi)</td><td><em>Se quedó sorprendida.</em> · <em>Me quedé sin batería.</em> · <em>Se quedó embarazada.</em></td></tr>
<tr><td><b>convertirse en</b> + nom</td><td>transformation complète</td><td><em>El barrio se ha convertido en una zona de moda.</em></td></tr>
<tr><td><b>llegar a ser</b></td><td>au bout d'un long parcours</td><td><em>Llegó a ser alcaldesa de Barcelona.</em></td></tr></table>
<h3>Souvent, un seul verbe suffit</h3>
<p>Beaucoup d'adjectifs ont leur propre verbe : <em>enfadarse</em> (se fâcher), <em>cansarse</em> (se fatiguer), <em>aburrirse</em> (s'ennuyer), <em>enamorarse</em> (tomber amoureux), <em>envejecer</em> (vieillir), <em>adelgazar</em> (maigrir), <em>engordar</em> (grossir).</p>
<div class="tip">💡 « Qu'est-ce que tu deviens ? » se dit <em>¿Qué es de tu vida?</em></div>`,
  ex: [
    ['Cuando hablo en público, me ___ nervioso. (ponerse, présent)', 'pongo'],
    ['Con el dinero, se ha ___ muy arrogante. (volverse)', 'vuelto'],
    ['Mi hermana se ___ abogada en 2020. (hacerse, indefinido)', 'hizo'],
    ['Me ___ sin batería en el metro. (quedarse, indefinido)', 'quedé'],
    ['Poblenou se ha convertido ___ un barrio tecnológico.', 'en'],
    ['Vámonos, que se ___ tarde. (hacerse, présent)', 'hace'],
    ['« Il est devenu tout rouge » se dit…', ['Se puso muy rojo', 'Se hizo muy rojo', 'Se convirtió en rojo'], 0],
    ['« Je suis devenu végétarien » (par choix) se dit…', ['Me he hecho vegetariano', 'Me he puesto vegetariano', 'Me he quedado vegetariano'], 0],
    ['« Elle est restée bouche bée » se dit…', ['Se quedó con la boca abierta', 'Se puso con la boca abierta', 'Se volvió con la boca abierta'], 0],
    ['« Qu’est-ce que tu deviens ? » se dit…', ['¿Qué es de tu vida?', '¿En qué te conviertes?', '¿Qué te vuelves?'], 0],
  ] },

{ id: 'relativos', icon: '🔗', level: 'B1', title: 'Les pronoms relatifs',
  summary: 'que, donde, lo que, quien, el que… et comment traduire « dont ».',
  html: `
<ul>
<li><b>que</b> (qui, que) : le plus courant, pour les personnes et les choses : <em>El chico que vive arriba es muy majo.</em> · <em>El piso que he visto es caro.</em></li>
<li><b>donde</b> (où, pour un lieu) : <em>El bar donde nos conocimos.</em></li>
<li><b>lo que</b> (ce qui, ce que) : <em>No entiendo lo que dices.</em> · <em>Lo que más me gusta es la playa.</em></li>
<li><b>quien, quienes</b> (qui, pour des personnes, souvent après une préposition) : <em>La chica con quien hablé.</em></li>
<li><b>el que, la que, los que, las que</b> (lequel, celui qui) : <em>El amigo con el que vivo.</em> · <em>Los que quieran venir, que vengan.</em></li>
<li><b>cuyo, cuya</b> (dont, possession — plutôt à l'écrit) : <em>Una ciudad cuya historia es fascinante.</em></li>
</ul>
<h3>Attention au « dont » français</h3>
<p>Il n'a pas d'équivalent unique : <em>el libro del que te hablé</em> (le livre dont je t'ai parlé) · <em>lo que necesito</em> (ce dont j'ai besoin) · <em>la chica de la que te hablé</em> (la fille dont je t'ai parlé).</p>`,
  ex: [
    ['El chico ___ vive arriba es muy majo.', 'que'],
    ['Este es el bar ___ nos conocimos.', 'donde'],
    ['No entiendo ___ dices.', 'lo que'],
    ['___ más me gusta de Barcelona es el mar.', 'lo que'],
    ['La chica con ___ hablé es de Sevilla.', 'quien|la que'],
    ['El libro del ___ te hablé está aquí.', 'que'],
    ['Es todo ___ necesito.', 'lo que'],
    ['Los amigos con los ___ vivo son catalanes.', 'que'],
    ['« ce dont j’ai besoin » se dit…', ['lo que necesito', 'el que necesito', 'cuyo necesito'], 0],
    ['La ciudad ___ nací es pequeña.', ['donde', 'lo que', 'cuya'], 0],
  ] },

{ id: 'discurso', icon: '🧱', level: 'B1', title: 'Structurer ce qu’on dit : les connecteurs',
  summary: 'además, sin embargo, por eso, así que, ya que… pour parler et écrire plus naturellement.',
  html: `
<table class="tbl"><tr><th>Pour…</th><th>Connecteurs</th></tr>
<tr><td>ordonner</td><td><em>primero, luego, después, al final, por último</em></td></tr>
<tr><td>ajouter</td><td><em>además</em> (en plus), <em>también</em>, <em>incluso</em> (même), <em>encima</em> (en plus, familier, souvent pour un reproche)</td></tr>
<tr><td>opposer</td><td><em>pero</em>, <em>sin embargo</em> (cependant), <em>en cambio</em> (en revanche), <em>aunque</em> (bien que, même si)</td></tr>
<tr><td>donner la cause</td><td><em>porque</em>, <em>como</em> (comme, en début de phrase), <em>ya que</em>, <em>puesto que</em> (puisque)</td></tr>
<tr><td>donner la conséquence</td><td><em>así que</em> (donc), <em>por eso</em> (c'est pour ça que), <em>por lo tanto</em> (par conséquent), <em>entonces</em></td></tr>
<tr><td>reformuler, illustrer</td><td><em>es decir</em>, <em>o sea</em> (c'est-à-dire), <em>por ejemplo</em></td></tr>
<tr><td>conclure</td><td><em>en resumen</em>, <em>en definitiva</em>, <em>total, que…</em> (bref, familier)</td></tr></table>
<h3>Les pièges</h3>
<ul>
<li><b>como</b> (cause) se met <b>en début de phrase</b> : <em>Como llovía, nos quedamos en casa.</em> Au milieu de la phrase, on dit <em>porque</em>.</li>
<li><b>aunque</b> + indicatif = un fait (bien que) : <em>Aunque hace frío, voy a la playa.</em> · + subjonctif = une hypothèse (même si) : <em>Aunque llueva, iré.</em></li>
<li><b>pero / sino</b> : après une négation qu'on corrige, on dit <em>sino</em> : <em>No es catalán, sino valenciano.</em></li>
<li><b>encima</b> ajoute souvent un reproche : <em>Llegó tarde y, encima, no pidió perdón.</em></li>
</ul>
<div class="tip">💡 À l'oral, <em>pues</em>, <em>bueno</em>, <em>a ver</em> et <em>o sea</em> te donnent le temps de réfléchir sans silence gênant.</div>`,
  ex: [
    ['___ llovía, nos quedamos en casa. (comme)', 'Como'],
    ['El piso es bonito; sin ___, es muy caro. (cependant)', 'embargo'],
    ['No tengo dinero, así ___ no salgo esta noche. (donc)', 'que'],
    ['No es catalán, ___ valenciano.', 'sino'],
    ['Es simpático y, ___, muy divertido. (en plus)', 'además'],
    ['Yo prefiero la montaña; mi novia, en ___, prefiere la playa.', 'cambio'],
    ['___ hace frío, voy a la playa. (bien que)', 'Aunque'],
    ['« Même s’il pleut, j’irai » se dit…', ['Aunque llueva, iré', 'Aunque llueve, iré', 'Sino llueve, iré'], 0],
    ['« Puisque tu es là, aide-moi » se dit…', ['Ya que estás aquí, ayúdame', 'Sino estás aquí, ayúdame', 'Aunque estés aquí, ayúdame'], 0],
    ['« Bref… » (familier, pour conclure une histoire) se dit…', ['Total, que…', 'Encima…', 'Es decir…'], 0],
  ] },

{ id: 'se', icon: '🪧', level: 'B1', title: 'Le « se » impersonnel : se alquila, se habla…',
  summary: 'Dire « on » comme sur les panneaux espagnols.',
  html: `
<p>Pour dire « on », ou une action sans préciser qui la fait, l'espagnol utilise souvent <b>se + verbe à la 3ᵉ personne</b>. Tu le verras partout sur les panneaux !</p>
<ul>
<li><b>En général</b> : <em>Aquí se vive bien.</em> · <em>¿Cómo se dice « clé » en español?</em> · <em>Se come muy bien en este barrio.</em></li>
<li><b>Avec une chose</b>, le verbe s'accorde avec elle : <em>Se alquila piso.</em> / <em>Se alquilan habitaciones.</em> · <em>Se vende coche.</em> · <em>Se habla inglés.</em></li>
<li><b>Interdictions</b> : <em>No se puede fumar.</em> · <em>Se prohíbe aparcar.</em></li>
</ul>
<h3>Autres façons de dire « on »</h3>
<ul>
<li>3ᵉ personne du pluriel (on = quelqu'un) : <em>Me han robado la cartera.</em> (on m'a volé mon portefeuille) · <em>Dicen que va a llover.</em></li>
<li><em>uno, una</em> (on = soi-même, n'importe qui) : <em>Uno nunca sabe.</em></li>
<li>« nous » (on = nous) : <em>¿Vamos a la playa?</em></li>
</ul>
<div class="tip">💡 Sur les panneaux : <em>Se busca camarero</em> (cherche serveur), <em>Se traspasa</em> (bail à céder), <em>Se ruega silencio</em> (silence, s'il vous plaît).</div>`,
  ex: [
    ['¿Cómo ___ dice « clé » en español?', 'se'],
    ['Se ___ habitaciones. (alquilar)', 'alquilan'],
    ['Se ___ piso en Gràcia. (vender)', 'vende'],
    ['Aquí no se ___ fumar. (poder)', 'puede'],
    ['En este barrio se ___ muy bien. (comer)', 'come'],
    ['Se ___ inglés y francés. (hablar)', 'habla'],
    ['Se ___ camareros con experiencia. (buscar)', 'buscan'],
    ['« On m’a volé mon portefeuille » se dit…', ['Me han robado la cartera', 'Me roban la cartera', 'He robado la cartera'], 0],
    ['« On dit qu’il va pleuvoir » se dit…', ['Dicen que va a llover', 'Dice que va a llover', 'Se dicen que va a llover'], 0],
    ['Sur un panneau, « Se ruega silencio » veut dire…', ['Silence, s’il vous plaît', 'On cherche le silence', 'Bruit autorisé'], 0],
  ] },

{ id: 'subjuntivo2', icon: '💭', level: 'B1', title: 'Subjonctif : émotions, doutes et opinions',
  summary: 'Me alegra que…, dudo que…, no creo que…',
  html: `
<p>Rappel : le subjonctif s'emploie quand on ne présente pas quelque chose comme un fait sûr, mais comme un souhait, une émotion, un doute… (voir d'abord la leçon « Le subjonctif présent »).</p>
<h3>Émotions et réactions + que + subjonctif</h3>
<p><em>Me alegra que estés aquí.</em> · <em>Me molesta que lleguen tarde.</em> · <em>Me encanta que haga sol.</em> · <em>Siento que no puedas venir.</em> · <em>¡Qué pena que te vayas!</em></p>
<h3>Doute et probabilité</h3>
<p><em>Dudo que abran hoy.</em> · <em>Puede que llueva.</em> · <em>Es posible que llegue tarde.</em> · <em>Quizás venga mañana.</em></p>
<h3>Opinion : affirmative = indicatif, négative = subjonctif</h3>
<table class="tbl"><tr><th>Affirmatif (indicatif)</th><th>Négatif (subjonctif)</th></tr>
<tr><td><em>Creo que tiene razón.</em></td><td><em>No creo que tenga razón.</em></td></tr>
<tr><td><em>Pienso que es caro.</em></td><td><em>No pienso que sea caro.</em></td></tr>
<tr><td><em>Es verdad que hace frío.</em></td><td><em>No es verdad que haga frío.</em></td></tr>
<tr><td><em>Está claro que viene.</em></td><td><em>No está claro que venga.</em></td></tr></table>
<h3>Jugements : es + adjectif + que</h3>
<p><em>Es normal que estés cansado.</em> · <em>Es una pena que no hables catalán.</em> · <em>Es mejor que vayas en metro.</em></p>
<div class="tip">💡 Même sujet → infinitif : <em>Me alegra estar aquí</em> (je suis content d'être ici), mais <em>Me alegra que estés aquí</em> (que tu sois ici).</div>`,
  ex: [
    ['Me alegra que ___ aquí. (estar, tú)', 'estés'],
    ['Siento que no ___ venir. (poder, tú)', 'puedas'],
    ['Dudo que ___ hoy. (abrir, ellos)', 'abran'],
    ['Puede que ___ esta tarde. (llover)', 'llueva'],
    ['No creo que ___ razón. (tener, él)', 'tenga'],
    ['Creo que ___ razón. (tener, él)', 'tiene'],
    ['Es normal que ___ cansada. (estar, tú)', 'estés'],
    ['¡Qué pena que te ___! (ir, tú)', 'vayas'],
    ['Me molesta que la gente ___ tan alto. (hablar)', 'hable'],
    ['Es verdad que el metro ___ caro. (ser)', 'es'],
    ['Me alegra ___ aquí. (estar, yo — même sujet)', 'estar'],
  ] },

{ id: 'subjuntivo3', icon: '⏱️', level: 'B2', title: 'Subjonctif : quand, pour que, même si…',
  summary: 'Cuando tenga tiempo, para que, aunque, busco un piso que…',
  html: `
<h3>Un futur après « cuando » → subjonctif</h3>
<p>Quand l'action n'a pas encore eu lieu : <em>Cuando tenga tiempo, te llamo.</em> (quand j'aurai le temps). Mais une habitude ou un fait passé reste à l'indicatif : <em>Cuando tengo tiempo, voy a la playa.</em> · <em>Cuando llegué, estaba cerrado.</em></p>
<p>Même logique avec <em>en cuanto</em> (dès que), <em>hasta que</em> (jusqu'à ce que), <em>mientras</em> (tant que) : <em>Te espero hasta que vuelvas.</em> · <em>En cuanto sepa algo, te aviso.</em></p>
<h3>Toujours suivis du subjonctif</h3>
<ul>
<li><b>para que</b> (pour que) : <em>Te lo explico para que lo entiendas.</em></li>
<li><b>antes de que</b> (avant que) : <em>Vámonos antes de que llueva.</em></li>
<li><b>sin que</b> (sans que) : <em>Salió sin que nadie lo viera.</em></li>
<li><b>ojalá</b> : <em>Ojalá podamos vernos pronto.</em></li>
</ul>
<h3>aunque : « bien que » ou « même si »</h3>
<p><em>Aunque llueve, salgo.</em> (il pleut, c'est un fait) · <em>Aunque llueva, saldré.</em> (même s'il pleut — on ne sait pas encore)</p>
<h3>Ce qu'on cherche sans savoir s'il existe</h3>
<p><em>Busco un piso que tenga terraza.</em> (s'il en existe un) · mais <em>Vivo en un piso que tiene terraza.</em> (il existe) · <em>¿Hay alguien que hable francés?</em> · <em>No conozco a nadie que viva aquí.</em></p>`,
  ex: [
    ['Cuando ___ tiempo, te llamo. (tener, yo)', 'tenga'],
    ['Cuando ___ tiempo, voy a la playa. (tener, yo — habitude)', 'tengo'],
    ['Te espero hasta que ___. (volver, tú)', 'vuelvas'],
    ['En cuanto ___ algo, te aviso. (saber, yo)', 'sepa'],
    ['Te lo explico para que lo ___. (entender, tú)', 'entiendas'],
    ['Vámonos antes de que ___. (llover)', 'llueva'],
    ['Aunque ___ mañana, iremos a la playa. (llover — on ne sait pas)', 'llueva'],
    ['Busco un piso que ___ terraza. (tener)', 'tenga'],
    ['¿Hay alguien que ___ francés? (hablar)', 'hable'],
    ['Vivo en un piso que ___ mucha luz. (tener)', 'tiene'],
    ['Cuando ___ a Barcelona, hacía frío.', ['llegue', 'llegué', 'llegaba'], 1],
  ] },

{ id: 'subjperfecto', icon: '🕰️', level: 'B2', title: 'Le subjonctif passé : espero que hayas…',
  summary: 'haya + participe : souhaits, doutes et réactions sur ce qui s’est déjà passé.',
  html: `
<p>Il se forme avec <b>haber au subjonctif présent</b> + <b>participe passé</b>. C'est le « passé composé » du subjonctif.</p>
<table class="tbl"><tr><th></th><th>haber</th><th>+ participe</th></tr>
<tr><td>yo</td><td><em>haya</em></td><td rowspan="6"><em>hablado, comido, vivido, hecho, visto, dicho…</em></td></tr>
<tr><td>tú</td><td><em>hayas</em></td></tr>
<tr><td>él / ella / usted</td><td><em>haya</em></td></tr>
<tr><td>nosotros</td><td><em>hayamos</em></td></tr>
<tr><td>vosotros</td><td><em>hayáis</em></td></tr>
<tr><td>ellos / ustedes</td><td><em>hayan</em></td></tr></table>
<h3>Quand l'utiliser</h3>
<p>Dans les mêmes cas que le subjonctif présent, mais pour une action <b>passée</b> ou <b>déjà terminée</b> :</p>
<ul>
<li>Souhait : <em>Espero que hayas dormido bien.</em> · <em>Ojalá haya aprobado.</em> (pourvu qu'il ait réussi)</li>
<li>Réaction : <em>Me alegro de que hayáis venido.</em> · <em>Siento que no te haya gustado.</em></li>
<li>Doute : <em>No creo que haya llegado todavía.</em> · <em>Es posible que se hayan perdido.</em></li>
<li>Futur antérieur après <em>cuando</em>, <em>hasta que</em> : <em>Cuando hayas terminado, llámame.</em> (quand tu auras fini)</li>
</ul>
<h3>Comparer</h3>
<p><em>Espero que llegues bien.</em> (que tu arrives bien : tu n'es pas encore parti) · <em>Espero que hayas llegado bien.</em> (que tu sois bien arrivé : c'est déjà fait)</p>
<div class="tip">💡 Participes irréguliers à connaître : <em>hecho, dicho, visto, puesto, vuelto, escrito, abierto, roto, muerto</em>.</div>`,
  ex: [
    ['Espero que ___ dormido bien. (tú)', 'hayas'],
    ['Me alegro de que ___ venido. (vosotros)', 'hayáis'],
    ['No creo que ___ llegado todavía. (él)', 'haya'],
    ['Es posible que se ___ perdido. (ellos)', 'hayan'],
    ['Ojalá haya ___ el examen. (aprobar)', 'aprobado'],
    ['Siento que no te haya ___ la película. (gustar)', 'gustado'],
    ['Cuando hayas ___ los deberes, puedes salir. (hacer)', 'hecho'],
    ['No creo que lo haya ___ ella. (decir)', 'dicho'],
    ['« J’espère que tu es bien arrivé » se dit…', ['Espero que hayas llegado bien', 'Espero que llegues bien', 'Espero que has llegado bien'], 0],
    ['« Quand tu auras fini, appelle-moi » se dit…', ['Cuando hayas terminado, llámame', 'Cuando habrás terminado, llámame', 'Cuando has terminado, llámame'], 0],
  ] },

{ id: 'condicional', icon: '🤔', level: 'B2', title: 'Les hypothèses : si tuviera…, haría…',
  summary: 'Le subjonctif imparfait et les trois types de « si ».',
  html: `
<h3>Trois types de « si »</h3>
<table class="tbl"><tr><th>Hypothèse</th><th>Structure</th><th>Exemple</th></tr>
<tr><td>Probable</td><td>si + présent → présent, futur ou impératif</td><td><em>Si llueve, nos quedamos en casa.</em></td></tr>
<tr><td>Imaginaire</td><td>si + <b>subjonctif imparfait</b> → conditionnel</td><td><em>Si tuviera dinero, viajaría más.</em></td></tr>
<tr><td>Passé, impossible</td><td>si + <em>hubiera</em> + participe → <em>habría</em> + participe</td><td><em>Si hubiera sabido, habría venido.</em></td></tr></table>
<p>⚠️ Comme en français, jamais de conditionnel juste après « si » : <em>si tendría</em> ❌ → <em>si tuviera</em> ✅</p>
<h3>Former le subjonctif imparfait</h3>
<p>On prend la 3ᵉ personne du pluriel de l'indefinido, on enlève <b>-ron</b> et on ajoute <b>-ra, -ras, -ra, -ramos, -rais, -ran</b> :</p>
<p><em>hablaron → hablara</em> · <em>comieron → comiera</em> · <em>tuvieron → tuviera</em> · <em>fueron → fuera</em> · <em>pudieron → pudiera</em> · <em>hicieron → hiciera</em> · <em>dijeron → dijera</em></p>
<p>« Nosotros » prend un accent : <em>tuviéramos</em>, <em>fuéramos</em>, <em>habláramos</em>. Il existe aussi une forme en <b>-se</b> (<em>tuviese</em>, <em>hablase</em>), même sens, plus littéraire. Entraîne-toi dans Conjugaison → « Imperfecto de subjuntivo ».</p>
<h3>Expressions utiles</h3>
<p><em>Si yo fuera tú…</em> (si j'étais toi) · <em>Ojalá tuviera más tiempo.</em> (si seulement j'avais…) · <em>Me gustaría que vinieras.</em> (j'aimerais que tu viennes) · <em>Como si nada.</em> (comme si de rien n'était)</p>`,
  ex: [
    ['Si ___ dinero, viajaría más. (tener, yo)', 'tuviera|tuviese'],
    ['Si llueve, nos ___ en casa. (quedar, nosotros)', 'quedamos|quedaremos'],
    ['Si yo ___ tú, aceptaría el trabajo. (ser)', 'fuera|fuese'],
    ['Si tuviera tiempo, ___ catalán. (aprender, yo)', 'aprendería'],
    ['Si ___ más despacio, te entendería. (hablar, tú)', 'hablaras|hablases'],
    ['Ojalá ___ más tiempo. (tener, nosotros)', 'tuviéramos|tuviésemos'],
    ['Me gustaría que ___ a mi fiesta. (venir, tú)', 'vinieras|vinieses'],
    ['Si ___ en Barcelona, iríamos a la playa cada día. (vivir, nosotros)', 'viviéramos|viviésemos'],
    ['Si pudiera, ___ aquí para siempre. (quedarse, yo)', 'me quedaría'],
    ['« Si tendría tiempo, iría. » Cette phrase est…', ['correcte', 'incorrecte : si tuviera'], 1],
    ['Si hubiera sabido, ___ venido. (haber, yo)', 'habría|hubiera'],
  ] },

{ id: 'probabilidad', icon: '🎲', level: 'B2', title: 'Faire des suppositions : estará, habrá salido…',
  summary: 'Le futur et le conditionnel pour deviner, et tous les « peut-être ».',
  html: `
<p>En espagnol, on utilise le <b>futur</b> et le <b>conditionnel</b> pour dire ce qu'on <b>suppose</b>, sans en être sûr. Là où le français dit « il doit… » ou « sûrement ».</p>
<table class="tbl"><tr><th>Supposition sur…</th><th>Temps</th><th>Exemple</th></tr>
<tr><td>le présent</td><td>futur</td><td><em>¿Dónde está Pau? — Estará en el gimnasio.</em> (il doit être à la salle)</td></tr>
<tr><td>un passé récent</td><td>futur antérieur (<em>habrá</em> + participe)</td><td><em>No contesta. Se habrá quedado sin batería.</em> (il a dû…)</td></tr>
<tr><td>le passé</td><td>conditionnel</td><td><em>Cuando se fue, tendría unos veinte años.</em> (il devait avoir…) · <em>Serían las tres.</em></td></tr></table>
<h3>Le futur antérieur</h3>
<p><em>habré, habrás, habrá, habremos, habréis, habrán</em> + participe : <em>Ya habrán llegado.</em> (ils doivent être arrivés)</p>
<h3>Tous les « peut-être »</h3>
<ul>
<li><b>a lo mejor</b> + indicatif (très courant à l'oral) : <em>A lo mejor viene mañana.</em></li>
<li><b>quizás, tal vez</b> + subjonctif (plus de doute) ou indicatif : <em>Quizás venga.</em> · <em>Tal vez tengas razón.</em></li>
<li><b>puede que</b> + subjonctif : <em>Puede que llueva.</em></li>
<li><b>deber de</b> + infinitif : <em>Debe de ser muy caro.</em> (ça doit être très cher). Sans « de », <em>deber</em> exprime plutôt l'obligation.</li>
<li><b>seguramente, probablemente</b> : <em>Seguramente está en casa.</em></li>
</ul>`,
  ex: [
    ['¿Qué hora es? — No sé, ___ las diez. (ser, supposition)', 'serán'],
    ['Marta no viene... ___ enferma. (estar, supposition)', 'estará'],
    ['No contesta, se ___ dormido. (il a dû s’endormir)', 'habrá'],
    ['Cuando lo conocí, ___ unos treinta años. (tener, supposition passée)', 'tendría'],
    ['A lo mejor ___ mañana. (venir, él)', 'viene'],
    ['Puede que ___ esta tarde. (llover)', 'llueva'],
    ['Ese piso debe ___ ser carísimo.', 'de'],
    ['« Il doit être à la maison » se dit…', ['Estará en casa', 'Estaría en casa', 'Estuvo en casa'], 0],
    ['« Ils ont dû se perdre » se dit…', ['Se habrán perdido', 'Se perderán', 'Se perdían'], 0],
    ['« Il devait être trois heures » se dit…', ['Serían las tres', 'Serán las tres', 'Fueron las tres'], 0],
  ] },

{ id: 'indirecto', icon: '🗨️', level: 'B2', title: 'Rapporter ce que quelqu’un a dit',
  summary: 'Dice que…, me dijo que…, me pidió que… : le discours indirect.',
  html: `
<h3>Au présent : presque rien ne change</h3>
<p><em>« Estoy cansada. »</em> → <em>Dice que está cansada.</em> · <em>« ¿Vienes? »</em> → <em>Pregunta si vienes.</em> · <em>« ¿Dónde vives? »</em> → <em>Pregunta dónde vives.</em></p>
<h3>Au passé : les temps reculent (comme en français)</h3>
<table class="tbl"><tr><th>Il a dit : « … »</th><th>Me dijo que…</th></tr>
<tr><td>présent : <em>Tengo hambre.</em></td><td>imparfait : <em>tenía hambre</em></td></tr>
<tr><td>passé : <em>He perdido el tren.</em></td><td>plus-que-parfait : <em>había perdido el tren</em></td></tr>
<tr><td>futur : <em>Vendré mañana.</em></td><td>conditionnel : <em>vendría al día siguiente</em></td></tr>
<tr><td>impératif : <em>¡Llámame!</em></td><td>subjonctif imparfait : <em>que lo llamara</em></td></tr></table>
<h3>Ordres et demandes : que + subjonctif</h3>
<p><em>« Cierra la puerta. »</em> → <em>Me dice que cierre la puerta.</em> (présent) · <em>Me dijo que cerrara la puerta.</em> (passé)</p>
<h3>Les repères changent aussi</h3>
<p><em>hoy → ese día</em> · <em>mañana → al día siguiente</em> · <em>ayer → el día anterior</em> · <em>aquí → allí</em> · <em>este → ese</em></p>`,
  ex: [
    ['« Estoy cansada » → Dice que ___ cansada.', 'está'],
    ['« Tengo hambre » → Me dijo que ___ hambre.', 'tenía'],
    ['« Vendré mañana » → Dijo que ___ al día siguiente.', 'vendría'],
    ['« He perdido el tren » → Me contó que ___ el tren.', 'había perdido'],
    ['« ¿Vienes? » → Me pregunta ___ vengo.', 'si'],
    ['« Cierra la puerta » → Me dice que ___ la puerta.', 'cierre'],
    ['« Llámame » → Me pidió que lo ___.', 'llamara|llamase'],
    ['« ¿Dónde vives? » → Me preguntó dónde ___.', 'vivía'],
    ['Au discours indirect passé, « mañana » devient…', ['al día siguiente', 'el día anterior', 'hoy'], 0],
    ['« Ayúdame » → Me pidió que la ___. (ayudar)', 'ayudara|ayudase'],
  ] },

{ id: 'pasiva', icon: '📰', level: 'B2', title: 'La voix passive et les titres de presse',
  summary: 'fue construida, ha sido detenido, se aprobó… pour lire le journal.',
  html: `
<p>La voix passive avec <b>ser + participe</b> existe comme en français, mais elle s'emploie surtout à l'<b>écrit</b> : presse, histoire, textes officiels. Le participe s'accorde avec le sujet.</p>
<ul>
<li><em>La Sagrada Família fue diseñada por Gaudí.</em> (a été conçue par…)</li>
<li><em>El sospechoso ha sido detenido.</em> (a été arrêté)</li>
<li><em>Las obras serán terminadas en 2026.</em></li>
<li><em>El Eixample fue construido en el siglo XIX.</em></li>
</ul>
<h3>À l'oral : plutôt « se » ou « ils »</h3>
<ul>
<li><em>Se aprobó la ley.</em> (la loi a été adoptée) · <em>Se venden pisos.</em></li>
<li><em>Han detenido al ladrón.</em> (on a arrêté le voleur)</li>
<li>Ou on remet la phrase à l'actif : <em>Gaudí diseñó la Sagrada Família.</em></li>
</ul>
<h3>ser ou estar + participe ?</h3>
<p><b>ser</b> = l'action : <em>La tienda fue cerrada por la policía.</em> (a été fermée par la police)<br><b>estar</b> = le résultat : <em>La tienda está cerrada.</em> (est fermée)</p>
<h3>Le style des titres</h3>
<p>Les journaux espagnols aiment le <b>présent</b>, les phrases sans verbe et le participe seul : <em>Detenido un carterista en el metro</em> (un pickpocket arrêté dans le métro) · <em>Aprobada la nueva ley de vivienda</em> · <em>Barcelona bate su récord de turistas</em>.</p>`,
  ex: [
    ['La Sagrada Família ___ diseñada por Gaudí. (ser, indefinido)', 'fue'],
    ['El ladrón ha sido ___. (detener)', 'detenido'],
    ['Las casas fueron ___ en 1900. (construir)', 'construidas'],
    ['La exposición será ___ por la alcaldesa. (inaugurar)', 'inaugurada'],
    ['___ aprobó la ley ayer. (passif avec « se »)', 'Se'],
    ['La farmacia ya ___ cerrada. (résultat : elle est fermée)', 'está'],
    ['Las novelas fueron ___ en catalán. (escribir)', 'escritas'],
    ['« Detenido un carterista en el metro » veut dire…', ['Un pickpocket arrêté dans le métro', 'Un pickpocket s’arrête dans le métro', 'Arrêtez le pickpocket du métro'], 0],
    ['À l’oral, « Le voleur a été arrêté » se dit plutôt…', ['Han detenido al ladrón', 'El ladrón fue detenido por la policía', 'El ladrón está detenido por la policía'], 0],
    ['« La porte est ouverte » (état) se dit…', ['La puerta está abierta', 'La puerta es abierta', 'La puerta fue abierta'], 0],
  ] },

];

const GRAMMAR_BY_ID = new Map(GRAMMAR.map(g => [g.id, g]));
