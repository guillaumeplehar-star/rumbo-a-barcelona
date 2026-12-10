'use strict';
/* ===== Données des outils : test de niveau, sujets du journal, antisèche ===== */

/* ----- Test de niveau : 8 questions par niveau, de A1 à B2 -----
   [niveau, question, réponses (la bonne en premier, elles sont mélangées à l'affichage), phrase à écouter (facultatif)] */
const TEST_LEVELS = ['A1', 'A2', 'B1', 'B2'];
const TEST_PER_LEVEL = 8;
const TEST_PASS = 5;   // bonnes réponses sur 8 pour valider un niveau
const LEVEL_TEST = [
  ['A1', '¿Cómo ___ llamas?', ['te', 'se', 'me', 'le']],
  ['A1', 'Yo ___ francés y vivo en Lyon.', ['soy', 'estoy', 'tengo', 'hay']],
  ['A1', '¿Dónde ___ el baño, por favor?', ['está', 'es', 'hay', 'tiene']],
  ['A1', 'Mi hermana ___ veinticinco años.', ['tiene', 'es', 'está', 'hace']],
  ['A1', 'Me ___ mucho el chocolate.', ['gusta', 'gustan', 'gusto', 'gustas']],
  ['A1', 'Nosotros ___ en un piso compartido.', ['vivimos', 'vivemos', 'viven', 'vivís']],
  ['A1', 'Au bar, « la cuenta, por favor » sert à…', ['demander l’addition', 'commander un verre', 'demander la carte', 'réserver une table']],
  ['A1', 'Quelle heure est-il ?', ['8 h 30', '8 h 15', '7 h 30', '9 h 30'], 'Son las ocho y media.'],

  ['A2', 'Ayer ___ al cine con unos amigos.', ['fui', 'iba', 'voy', 'iré']],
  ['A2', 'Todavía no ___ la paella.', ['he probado', 'probé', 'probaba', 'pruebo']],
  ['A2', 'Cuando era pequeño, ___ en un pueblo.', ['vivía', 'viví', 'he vivido', 'vivo']],
  ['A2', 'Este regalo es ___ ti.', ['para', 'por', 'a', 'de']],
  ['A2', '¿Las llaves? Ya ___ he dado a Marta.', ['se las', 'le las', 'las le', 'se les']],
  ['A2', 'Madrid es ___ grande ___ Barcelona.', ['más… que', 'más… de', 'tan… que', 'mucho… como']],
  ['A2', '¿Es tu móvil? — Sí, es ___.', ['mío', 'mi', 'me', 'mía']],
  ['A2', 'Que demande cette personne ?', ['Une bière pression et des pommes de terre épicées', 'Un café et un croissant', 'L’addition et un verre d’eau', 'Une table pour deux'], '¿Me pone una caña y unas bravas, por favor?'],

  ['B1', 'Espero que ___ buen tiempo el sábado.', ['haga', 'hace', 'hará', 'hacer']],
  ['B1', 'Si tengo tiempo, ___ a verte.', ['iré', 'iría', 'fuera', 'vaya']],
  ['B1', 'Cuando ___ a Barcelona, te llamaré.', ['llegue', 'llego', 'llegaré', 'llegaba']],
  ['B1', 'Busco un piso que ___ terraza.', ['tenga', 'tiene', 'tendrá', 'tener']],
  ['B1', 'Cuando llegué al cine, la película ya ___.', ['había empezado', 'empezó', 'ha empezado', 'empiece']],
  ['B1', '¡No ___ eso! (tú, decir)', ['digas', 'dices', 'di', 'dirás']],
  ['B1', '« ¡Qué guay! » veut dire…', ['Trop bien !', 'Quel dommage !', 'Quel type bizarre !', 'Qu’est-ce que c’est ?']],
  ['B1', 'Que propose cette personne ?', ['De se voir cet après-midi pour boire un verre', 'De dîner ensemble demain', 'D’aller faire les courses', 'De rester à la maison'], 'Oye, ¿te apetece quedar esta tarde para tomar algo?'],

  ['B2', 'Si ___ más dinero, viajaría más.', ['tuviera', 'tengo', 'tendría', 'tenga']],
  ['B2', 'Me alegré mucho de que ___ a la fiesta.', ['vinieras', 'vengas', 'vienes', 'vendrías']],
  ['B2', 'No creo que Juan ___ razón.', ['tenga', 'tiene', 'tendrá', 'tuvo']],
  ['B2', 'Si me lo ___ dicho antes, habría venido.', ['hubieras', 'habrías', 'habías', 'hayas']],
  ['B2', 'Por mucho que ___, no lo vas a convencer.', ['insistas', 'insistes', 'insistirás', 'insistir']],
  ['B2', '« No contesta… Estará durmiendo. » Que veut dire « estará durmiendo » ?', ['Il doit être en train de dormir (supposition)', 'Il dormira plus tard', 'Il faut qu’il dorme', 'Il dormait']],
  ['B2', '« Estar en las nubes » veut dire…', ['Être dans la lune', 'Être très heureux', 'Voyager en avion', 'Être en colère']],
  ['B2', 'Que dit cette personne ?', ['L’idée lui plaît, mais elle est épuisée', 'L’idée ne lui plaît pas du tout', 'Elle a déjà un autre projet', 'Elle est en retard'], 'No es que no me guste el plan, es que estoy agotado.'],
];

/** Ce que veut dire chaque niveau, et ce qu'il faut travailler ensuite. */
const LEVEL_INFO = {
  '': ['Tu débutes', 'Commence par les bases : saluer, te présenter, compter, le présent des verbes.'],
  A1: ['A1 · Découverte', 'Tu te débrouilles dans les situations simples : te présenter, commander, demander ton chemin.'],
  A2: ['A2 · Survie', 'Tu parles de ton quotidien et de ce que tu as fait, tu gères les échanges courants.'],
  B1: ['B1 · Seuil', 'Tu racontes, tu donnes ton avis et tu fais face à la plupart des situations de la vie à Barcelone.'],
  B2: ['B2 · Avancé', 'Tu argumentes et tu suis une conversation rapide : l’objectif du séjour est atteint, ¡enhorabuena!'],
};

/* ----- Journal : un sujet par jour [espagnol, français, aide] ----- */
const JOURNAL_PROMPTS = [
  ['¿Qué has hecho hoy?', 'Qu’as-tu fait aujourd’hui ?', 'Passé composé : he ido, he comido, he visto…'],
  ['Describe tu barrio o tu calle.', 'Décris ton quartier ou ta rue.', 'Hay…, está…, cerca de, al lado de, enfrente de'],
  ['¿Qué te gusta hacer el fin de semana?', 'Qu’aimes-tu faire le week-end ?', 'Me gusta / me encanta + infinitif, los sábados suelo…'],
  ['Habla de tu familia.', 'Parle de ta famille.', 'Tengo…, se llama…, es…, vive en…'],
  ['¿Cómo es tu piso ideal en Barcelona?', 'Comment est ton appartement idéal à Barcelone ?', 'Busco un piso que tenga… (subjonctif)'],
  ['¿Qué vas a hacer mañana?', 'Que vas-tu faire demain ?', 'Voy a + infinitif, primero…, después…'],
  ['Cuenta tu último viaje.', 'Raconte ton dernier voyage.', 'Passé simple : fui, visité, comí, me encantó…'],
  ['¿Qué echas de menos de tu casa?', 'Qu’est-ce qui te manque de chez toi ?', 'Echo de menos…, me hace falta…'],
  ['Describe a un amigo o a una amiga.', 'Décris un ami ou une amie.', 'Es…, tiene…, lleva…, nos conocimos en…'],
  ['¿Cuál es tu comida favorita? ¿Por qué?', 'Quel est ton plat préféré ? Pourquoi ?', 'Me encanta…, porque…, lo como cuando…'],
  ['Cuando eras pequeño o pequeña, ¿cómo era tu vida?', 'Quand tu étais petit(e), comment était ta vie ?', 'Imparfait : vivía, jugaba, iba al colegio…'],
  ['¿Qué harías si te tocara la lotería?', 'Que ferais-tu si tu gagnais au loto ?', 'Conditionnel : viajaría, compraría, dejaría…'],
  ['¿Qué te sorprende de España?', 'Qu’est-ce qui te surprend en Espagne ?', 'Me sorprende que + subjonctif, me llama la atención…'],
  ['Escribe un mensaje a tus compañeros de piso para organizar la limpieza.', 'Écris un message à tes colocs pour organiser le ménage.', 'Impératif, ¿os parece si…?, a mí me toca…'],
  ['¿Qué tiempo hace hoy? ¿Cómo te sientes?', 'Quel temps fait-il ? Comment te sens-tu ?', 'Hace sol / frío, llueve, estoy cansado/a, contento/a…'],
  ['Describe tu rutina de un día normal.', 'Décris ta journée type.', 'Me levanto, me ducho, desayuno… (verbes pronominaux)'],
  ['¿Qué has aprendido esta semana?', 'Qu’as-tu appris cette semaine ?', 'He aprendido que…, ahora sé…'],
  ['¿Qué planes tienes para tu estancia en Barcelona?', 'Quels sont tes projets pour ton séjour ?', 'Quiero…, me gustaría…, espero…'],
  ['Cuenta una anécdota divertida.', 'Raconte une anecdote drôle.', 'Un día…, de repente…, al final…'],
  ['¿Prefieres la playa o la montaña? ¿Por qué?', 'Plage ou montagne ? Pourquoi ?', 'Prefiero…, es más… que…, en cambio…'],
  ['¿Qué opinas de las redes sociales?', 'Que penses-tu des réseaux sociaux ?', 'Creo que…, no creo que + subjonctif, por un lado…'],
  ['¿Qué consejos le darías a alguien que llega a Barcelona?', 'Quels conseils donnerais-tu à quelqu’un qui arrive à Barcelone ?', 'Te aconsejo que + subjonctif, tienes que…, no te pierdas…'],
  ['Describe una foto de tu móvil.', 'Décris une photo de ton téléphone.', 'En la foto hay…, a la izquierda…, al fondo…'],
  ['¿Cuál ha sido el mejor momento de tu semana?', 'Quel a été le meilleur moment de ta semaine ?', 'El mejor momento ha sido cuando…'],
  ['¿Qué haces para aprender español?', 'Que fais-tu pour apprendre l’espagnol ?', 'Suelo…, intento…, cada día…'],
  ['Cuenta tu primer día en Barcelona, o cómo te lo imaginas.', 'Raconte ton premier jour à Barcelone, ou comment tu l’imagines.', 'Fue… / será…, lo primero que hice / haré…'],
  ['¿Qué serie o película has visto últimamente?', 'Quelle série ou quel film as-tu vu dernièrement ?', 'Trata de…, me ha gustado porque…'],
  ['Escribe una carta a tu «yo» de junio.', 'Écris une lettre à ton « moi » du mois de juin.', 'Espero que + subjonctif, ojalá…, cuando leas esto…'],
  ['¿Qué es lo que más te cuesta del español?', 'Qu’est-ce qui est le plus dur pour toi en espagnol ?', 'Lo que más me cuesta es…, me confundo con…'],
  ['Explica la receta de tu plato preferido.', 'Explique la recette de ton plat préféré.', 'Primero se corta…, luego se añade… (se impersonnel)'],
  ['¿Qué harás el próximo verano?', 'Que feras-tu l’été prochain ?', 'Futur : iré, haré, estaré…'],
  ['Habla de una persona que admiras.', 'Parle d’une personne que tu admires.', 'Admiro a… porque…, lo que más me gusta de ella es…'],
  ['Si pudieras vivir en otra época, ¿cuál elegirías?', 'Si tu pouvais vivre à une autre époque, laquelle choisirais-tu ?', 'Si pudiera…, viviría…, me gustaría ver…'],
  ['¿Qué has comprado esta semana? ¿Dónde?', 'Qu’as-tu acheté cette semaine ? Où ?', 'He comprado…, en el mercado…, me ha costado…'],
  ['¿Cómo te imaginas tu vida dentro de diez años?', 'Comment imagines-tu ta vie dans dix ans ?', 'Dentro de diez años viviré…, estaré…, tendré…'],
  ['Habla de un lugar de Barcelona que te guste o que quieras visitar.', 'Parle d’un lieu de Barcelone que tu aimes ou que tu veux visiter.', 'Me gustaría visitar…, dicen que…, se puede…'],
  ['¿Qué haces cuando estás estresado o estresada?', 'Que fais-tu quand tu es stressé(e) ?', 'Cuando estoy estresado/a, suelo…, me ayuda…'],
  ['Cuenta algo que te ha pasado en un bar, una tienda o en la calle.', 'Raconte quelque chose qui t’est arrivé dans un bar, un magasin ou dans la rue.', 'El camarero me dijo que…, le pregunté si…'],
  ['¿Qué tradición española te gustaría vivir? ¿Por qué?', 'Quelle tradition espagnole aimerais-tu vivre ?', 'Me gustaría vivir…, porque…, tengo ganas de…'],
  ['¿Qué cambiarías de tu ciudad?', 'Que changerais-tu dans ta ville ?', 'Cambiaría…, pondría más…, quitaría…'],
];

/* ----- Antisèche : allergies et régimes, phrases de secours, numéros utiles ----- */
// [id, en français, phrase en espagnol] — tournures neutres : pas besoin d'accorder au masculin ou au féminin
const ALLERGIES = [
  ['nuts', 'Fruits à coque', 'Tengo alergia a los frutos secos.'],
  ['peanut', 'Cacahuètes', 'Tengo alergia a los cacahuetes.'],
  ['gluten', 'Gluten (maladie cœliaque)', 'Tengo celiaquía: no puedo comer gluten.'],
  ['lactose', 'Lactose', 'Tengo intolerancia a la lactosa.'],
  ['seafood', 'Fruits de mer', 'Tengo alergia al marisco.'],
  ['fish', 'Poisson', 'Tengo alergia al pescado.'],
  ['egg', 'Œufs', 'Tengo alergia al huevo.'],
  ['veggie', 'Végétarien', 'No como carne ni pescado.'],
  ['vegan', 'Végan', 'No como nada de origen animal: ni carne, ni pescado, ni huevos, ni lácteos.'],
  ['pork', 'Pas de porc', 'No como cerdo.'],
  ['alcohol', 'Pas d’alcool', 'No bebo alcohol.'],
  ['penicillin', 'Pénicilline', 'Tengo alergia a la penicilina.'],
];
const KEY_PHRASES = [
  ['No entiendo. ¿Puede hablar más despacio, por favor?', 'Je ne comprends pas. Pouvez-vous parler plus lentement ?'],
  ['¿Puede repetir, por favor?', 'Pouvez-vous répéter, s’il vous plaît ?'],
  ['¿Me lo puede escribir?', 'Pouvez-vous me l’écrire ?'],
  ['Estoy aprendiendo español.', 'J’apprends l’espagnol.'],
  ['¿Habla francés o inglés?', 'Parlez-vous français ou anglais ?'],
  ['¿Cómo se dice esto en español?', 'Comment dit-on ça en espagnol ?'],
  ['Necesito ayuda.', 'J’ai besoin d’aide.'],
  ['Me he perdido. ¿Me puede ayudar?', 'Je me suis perdu(e). Pouvez-vous m’aider ?'],
  ['¿Dónde está la farmacia más cercana?', 'Où est la pharmacie la plus proche ?'],
  ['Me encuentro mal.', 'Je ne me sens pas bien.'],
  ['Me han robado el móvil.', 'On m’a volé mon téléphone.'],
  ['Llame a una ambulancia, por favor.', 'Appelez une ambulance, s’il vous plaît.'],
];
const EMERGENCY_NUMBERS = [
  ['112', 'Urgences : police, pompiers, ambulance (gratuit, 24 h/24)'],
  ['061', 'Santé : urgences médicales et conseils (Catalogne)'],
  ['088', 'Mossos d’Esquadra, la police de Catalogne'],
  ['092', 'Guàrdia Urbana, la police municipale'],
  ['080', 'Pompiers de Barcelone'],
  ['091', 'Policía Nacional (papiers, passeport)'],
];
