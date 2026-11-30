'use strict';
/* ===== Culture espagnole et sorties à Barcelone =====
   Fiches : titre français, titre espagnol, paragraphes (HTML simple), lexique « espagnol | français », lien vers l'app.
   Sorties : price = free (gratuit), mix (gratuit sous conditions) ou paid ; map = recherche sur la carte. */

function F(id, icon, title, es, paras, rawWords, link = null) {
  return { id, icon, title, es, paras, words: parseRows(rawWords), link };
}

const CULTURE = [

{ id: 'quotidien', icon: '🕰️', title: 'La vie de tous les jours', items: [
  F('horaires', '🕑', 'Des horaires décalés', 'Los horarios', [
    'On déjeune entre <b>14 h et 15 h 30</b> et on dîne rarement avant <b>21 h</b>. Entre les deux, il y a la collation de fin de matinée et le goûter vers 18 h.',
    'Beaucoup de petits commerces ferment entre 14 h et 17 h, puis rouvrent jusqu’à 20 h ou 20 h 30. Et la sieste ? Peu de gens la font vraiment tous les jours, surtout en ville.',
  ], `
el almuerzo|la collation de fin de matinée (ou le déjeuner, selon les régions)
la merienda|le goûter
a mediodía|à l’heure du déjeuner
echarse la siesta|faire la sieste
¿A qué hora quedamos?|On se retrouve à quelle heure ?
`, ['#/lectures/horarios', 'Lire « Los horarios »']),
  F('saluer', '👋', 'Se saluer', 'Saludar', [
    'On se fait en général <b>deux bises</b>, même à la première rencontre. Entre hommes, c’est plutôt une poignée de main, ou une accolade entre amis.',
    'On dit bonjour en entrant dans l’ascenseur ou dans un petit commerce. Et « ¡Hasta luego! » se dit même à quelqu’un qu’on ne reverra pas : c’est juste « au revoir ».',
  ], `
dar dos besos|faire la bise
dar la mano|serrer la main
el abrazo|l’accolade
¡Cuánto tiempo!|Ça fait longtemps !
mucho gusto|enchanté(e)
`, ['#/grammar/usted', 'Revoir « tú ou usted »']),
  F('bar', '🍻', 'Le bar, une deuxième maison', 'El bar', [
    'On y va du café du matin au dernier verre. On commande souvent au comptoir et on paie <b>à la fin</b>, avec « ¿Me cobras? ». Entre amis, chacun paie souvent sa tournée à son tour.',
    'À Grenade ou à León, une tapa arrive avec chaque verre. À Barcelone, elles se commandent. Le pourboire n’est pas obligatoire.',
  ], `
la barra|le comptoir
ir de tapas|faire la tournée des bars à tapas
la ronda|la tournée
invito yo|c’est moi qui invite
la propina|le pourboire
`, ['#/lectures/tapas', 'Lire le texte sur les tapas']),
  F('sobremesa', '🫒', 'Vermut et sobremesa', 'El vermut y la sobremesa', [
    'Le week-end, vers 13 h, on prend le <b>vermut</b> : un vermouth, des olives, des chips. À Barcelone, on dit « fer el vermut ».',
    'Après le repas vient la <b>sobremesa</b> : on reste à table pour discuter, parfois pendant des heures. Se lever juste après le dessert paraîtrait pressé.',
  ], `
la sobremesa|le temps passé à table après le repas
picar algo|grignoter quelque chose
las aceitunas|les olives
sin prisa|sans se presser
`),
  F('apellidos', '📛', 'Deux noms de famille', 'Los dos apellidos', [
    'Chaque personne porte <b>deux noms de famille</b>, un de chaque parent. On ne change pas de nom en se mariant.',
    'Dans les formulaires, on te demandera le <b>primer apellido</b> et le <b>segundo apellido</b>. Avec un seul nom, laisse la deuxième case vide si c’est permis.',
  ], `
el nombre de pila|le prénom
el primer apellido|le premier nom de famille
el segundo apellido|le deuxième nom de famille
el apellido de soltera|le nom de jeune fille
`, ['#/vocab/administracion', 'Voir le vocabulaire des démarches']),
  F('puente', '🌉', 'Les ponts et les jours fériés', 'Los puentes', [
    'Quand un jour férié tombe un mardi ou un jeudi, on fait <b>le pont</b>. Certains jours fériés sont nationaux, d’autres propres à la région ou à la ville : Barcelone a les siens.',
    'Presque tous les magasins ferment un jour férié. Fais tes courses la veille !',
  ], `
el puente|le pont
el festivo|le jour férié
hacer puente|faire le pont
cerrado por festivo|fermé pour jour férié
`),
  F('supersticiones', '🐈‍⬛', 'Chance et malchance', 'Las supersticiones', [
    'En Espagne, c’est le <b>mardi 13</b> qui porte malheur, pas le vendredi. Le proverbe dit : « En martes, ni te cases ni te embarques ».',
    'Le poisson d’avril a lieu le <b>28 décembre</b>, jour des <i>Santos Inocentes</i> : méfie-toi des nouvelles ce jour-là.',
  ], `
el martes y trece|le mardi 13
dar mala suerte|porter malheur
tocar madera|toucher du bois
la inocentada|la farce (du 28 décembre)
¡Suerte!|Bonne chance !
`),
] },

{ id: 'fetes', icon: '🎉', title: 'Fêtes et traditions', items: [
  F('navidad', '👑', 'De Noël aux Rois', 'La Navidad y los Reyes', [
    'Tout commence le 22 décembre avec la loterie, <b>El Gordo</b>. Le 31 à minuit, on mange douze grains de raisin. Les cadeaux arrivent surtout le <b>6 janvier</b>, avec les Rois mages.',
    'En Catalogne, les enfants frappent une bûche, le <b>Tió</b>, pour qu’elle donne des cadeaux, et chaque crèche cache un <b>caganer</b>.',
  ], `
la Nochebuena|le réveillon de Noël
la Nochevieja|le réveillon du Nouvel An
las doce uvas|les douze grains de raisin
el roscón de Reyes|la couronne des Rois
los Reyes Magos|les Rois mages
`, ['#/lectures/navidad', 'Lire le texte sur Noël et les Rois']),
  F('carnaval', '🎭', 'Le carnaval', 'El Carnaval', [
    'Les plus célèbres sont ceux de <b>Cadix</b>, avec ses chansons satiriques, et de <b>Santa Cruz de Tenerife</b>. Près de Barcelone, celui de <b>Sitges</b> est le plus fou.',
    'La fête finit le mercredi des Cendres par l’<b>enterrement de la sardine</b>, un faux cortège funèbre très drôle.',
  ], `
el disfraz|le déguisement
disfrazarse de|se déguiser en
la comparsa|le groupe de carnaval
el entierro de la sardina|l’enterrement de la sardine
`),
  F('semanasanta', '🕯️', 'La Semaine sainte', 'La Semana Santa', [
    'En Andalousie surtout, à Séville et à Málaga, de grandes <b>processions</b> traversent la ville jour et nuit. Les <b>nazarenos</b> portent une tunique et une cagoule pointue, un costume religieux très ancien.',
    'On mange des <b>torrijas</b>, proches du pain perdu. En Catalogne, le lundi de Pâques, le parrain offre une <b>mona</b>, un gâteau décoré de chocolat.',
  ], `
la procesión|la procession
el paso|le char porté à dos d’homme
las torrijas|le pain perdu espagnol
la mona de Pascua|le gâteau de Pâques catalan
`),
  F('fallas', '🔥', 'Les Fallas de Valence', 'Las Fallas', [
    'En mars, Valence installe dans ses rues des monuments géants et satiriques en carton et en bois. La nuit du <b>19 mars</b>, on les brûle presque tous : c’est la <b>cremà</b>.',
    'Chaque jour à 14 h, la <b>mascletà</b> fait trembler la ville : un concert de pétards plus qu’un feu d’artifice. Valence est à environ trois heures de train.',
  ], `
la falla|le monument de carton
el ninot|la figurine
los petardos|les pétards
quemar|brûler
`),
  F('feria', '💃', 'La feria', 'La Feria de Abril', [
    'Au printemps, <b>Séville</b> danse la sevillana sous des tentes, les <b>casetas</b>, en robe à volants. On y boit du <b>rebujito</b>, du vin blanc sec avec un soda citronné.',
    'Pas besoin d’aller si loin : la communauté andalouse organise aussi une <b>Feria de Abril</b> à Barcelone, d’habitude au parc du Fòrum.',
  ], `
la caseta|la tente de la feria
el traje de flamenca|la robe à volants
bailar sevillanas|danser la sevillana
el farolillo|le lampion
`),
  F('santjordi', '🌹', 'Sant Jordi', 'Sant Jordi', [
    'Le <b>23 avril</b>, la Catalogne fête son patron : on offre <b>un livre et une rose</b>. Barcelone se couvre de stands et les écrivains dédicacent dans la rue.',
    'La légende : Sant Jordi tua le dragon pour sauver la princesse, et un rosier naquit du sang de la bête. Ce n’est pas un jour férié, mais toute la ville est dehors.',
  ], `
regalar|offrir
la rosa|la rose
firmar un libro|dédicacer un livre
el dragón|le dragon
`, ['#/lectures/sant-jordi', 'Lire le texte sur Sant Jordi']),
  F('santjoan', '🎆', 'La nuit de la Saint-Jean', 'La verbena de San Juan', [
    'La nuit du <b>23 au 24 juin</b>, la plus courte de l’année ou presque, on fête l’été : feux, pétards, musique et baignade.',
    'À Barcelone, tout le monde va à la plage avec une <b>coca</b> (une brioche plate aux fruits confits) et une bouteille de cava.',
  ], `
la verbena|la fête en plein air
la hoguera|le feu de joie
saltar las olas|sauter les vagues
el cava|le cava (vin pétillant)
`, ['#/lectures/sant-joan', 'Lire le texte sur Sant Joan']),
  F('verano', '🐂', 'Les grandes fêtes d’été', 'Las fiestas de verano', [
    'Du 6 au 14 juillet, <b>San Fermín</b> à Pampelune et ses lâchers de taureaux, les <b>encierros</b>. Fin août, la <b>Tomatina</b> de Buñol et sa bataille de tomates.',
    'La corrida divise le pays. Il n’y en a plus en Catalogne depuis 2012.',
  ], `
el encierro|le lâcher de taureaux
la batalla|la bataille
la fiesta mayor|la fête annuelle d’un quartier ou d’un village
estar a favor / en contra de|être pour / contre
`),
] },

{ id: 'arts', icon: '🎨', title: 'Arts, livres et musique', items: [
  F('pintura', '🖼️', 'Les grands peintres', 'La pintura', [
    '<b>Velázquez</b> (<i>Las Meninas</i>) et <b>Goya</b> se voient au Prado, à Madrid, et le <i>Guernica</i> de <b>Picasso</b> au musée Reina Sofía.',
    'Picasso, né à Málaga, arrive à Barcelone adolescent : son musée du Born montre ses années de jeunesse. <b>Miró</b> est né à Barcelone et <b>Dalí</b> à Figueres, où il a créé son propre musée.',
  ], `
el cuadro|le tableau
la obra maestra|le chef-d’œuvre
el autorretrato|l’autoportrait
la exposición|l’exposition
¿Cuál es tu cuadro favorito?|Quel est ton tableau préféré ?
`, ['#/vocab/cultura', 'Voir le vocabulaire de la culture']),
  F('modernismo', '🦎', 'Gaudí et le modernisme', 'El modernismo', [
    'Vers 1900, Barcelone invente son Art nouveau, le <b>modernisme</b> : courbes, céramique, fer forgé. <b>Antoni Gaudí</b> en est le plus connu.',
    'Cherche aussi <b>Domènech i Montaner</b> (Palau de la Música, hôpital de Sant Pau) et <b>Puig i Cadafalch</b> (Casa Amatller).',
  ], `
el arquitecto|l’architecte
la fachada|la façade
el mosaico|la mosaïque
el hierro forjado|le fer forgé
`, ['#/lectures/gaudi', 'Lire le texte sur Gaudí']),
  F('flamenco', '👏', 'Flamenco et rumba', 'El flamenco', [
    'Né en Andalousie, où les Gitans ont joué un rôle essentiel, le <b>flamenco</b> réunit le chant (<i>cante</i>), la guitare (<i>toque</i>) et la danse (<i>baile</i>). L’UNESCO l’a inscrit au patrimoine immatériel en 2010.',
    'Barcelone a sa propre musique gitane : la <b>rumba catalane</b>, née dans des quartiers comme Gràcia et popularisée par <b>Peret</b>.',
  ], `
el cante|le chant flamenco
las palmas|les battements de mains
el duende|la grâce, l’émotion du flamenco
el tablao|la salle de spectacle de flamenco
`),
  F('cine', '🎬', 'Le cinéma', 'El cine', [
    '<b>Pedro Almodóvar</b> est le plus connu : <i>Todo sobre mi madre</i> se passe à Barcelone. Vois aussi <i>Alcarràs</i>, de <b>Carla Simón</b>, tourné en catalan, et <i>La sociedad de la nieve</i>, de <b>J. A. Bayona</b>, né à Barcelone.',
    'Et bien sûr <i>L’Auberge espagnole</i>, de Cédric Klapisch, sur une colocation Erasmus à Barcelone. Pour voir un film en version originale, cherche <b>V. O. S. E.</b>',
  ], `
la película|le film
en versión original|en version originale
los subtítulos|les sous-titres
el director / la directora|le réalisateur / la réalisatrice
¿De qué va?|De quoi ça parle ?
`, ['#/dialogues/series', 'Écouter le dialogue sur les séries']),
  F('libros', '📚', 'Des livres sur Barcelone', 'Los libros', [
    'Pour commencer (B1–B2) : <i>Sin noticias de Gurb</i>, d’<b>Eduardo Mendoza</b>, un extraterrestre perdu dans Barcelone, court et très drôle. Ensuite : <i>La sombra del viento</i>, de <b>Carlos Ruiz Zafón</b>.',
    'Deux classiques : <i>Nada</i>, de <b>Carmen Laforet</b>, et <i>La plaza del Diamante</i>, de <b>Mercè Rodoreda</b>, écrit en catalan. Et Don Quichotte finit vaincu… sur la plage de Barcelone !',
  ], `
la novela|le roman
el escritor / la escritora|l’écrivain / l’écrivaine
el personaje|le personnage
la librería|la librairie
la biblioteca|la bibliothèque
`),
  F('musica', '🎧', 'Musique et séries', 'La música y las series', [
    'Côté classiques : <i>Mediterráneo</i>, de <b>Serrat</b>, enfant du Poble-sec. <b>Estopa</b>, de Cornellà, mêle rumba et rock. <b>Rosalía</b>, qui a grandi près de Barcelone, a emmené le flamenco vers la pop.',
    'Côté séries : <i>La casa de papel</i>, <i>Élite</i> ou <i>Merlí</i>, tournée en catalan à Barcelone. Mets les sous-titres <b>en espagnol</b>, pas en français !',
  ], `
la canción|la chanson
la letra|les paroles
el concierto|le concert
enganchado / enganchada a|accro à
el capítulo|l’épisode
`),
] },

{ id: 'pays', icon: '🗺️', title: 'Comprendre le pays', items: [
  F('comunidades', '🧩', '17 régions très différentes', 'Las comunidades autónomas', [
    'L’Espagne compte <b>17 communautés autonomes</b>, plus deux villes autonomes en Afrique du Nord : Ceuta et Melilla. Elles gèrent par exemple l’école et la santé.',
    'La Catalogne a son gouvernement, la <b>Generalitat</b>, et sa police, les <b>Mossos d’Esquadra</b>. La mairie de Barcelone, c’est l’<b>Ajuntament</b>.',
  ], `
la comunidad autónoma|la communauté autonome
el gobierno|le gouvernement
el ayuntamiento|la mairie
el norte / el sur|le nord / le sud
`),
  F('lenguas', '🗣️', 'Plusieurs langues officielles', 'Las lenguas de España', [
    'Le castillan est officiel partout. Le <b>catalan</b> (appelé valencien à Valence), le <b>galicien</b> et le <b>basque</b> le sont aussi dans leurs régions.',
    'Le catalan n’est pas un dialecte de l’espagnol : c’est une langue à part entière, celle de l’école en Catalogne. Quelques mots font toujours plaisir. L’identité catalane et l’indépendance sont des sujets sensibles : écoute avant de donner ton avis.',
  ], `
la lengua materna|la langue maternelle
bilingüe|bilingue
el catalán|le catalan
el euskera|le basque
el gallego|le galicien
`, ['#/lectures/catalan', 'Lire le texte sur le catalan']),
  F('historia', '🏛️', 'Quelques repères d’histoire', 'Un poco de historia', [
    '<b>711</b> : début de la conquête musulmane et d’al-Andalus. <b>1492</b> : prise de Grenade, expulsion des juifs, arrivée de Colomb en Amérique. <b>11 septembre 1714</b> : chute de Barcelone, date de la fête nationale catalane, la <b>Diada</b>.',
    '<b>1936-1939</b> : guerre civile, puis dictature de Franco jusqu’en <b>1975</b>. <b>1978</b> : Constitution démocratique. <b>1986</b> : entrée dans la CEE. <b>1992</b> : Jeux olympiques de Barcelone et Exposition universelle de Séville.',
  ], `
la guerra civil|la guerre civile
la dictadura|la dictature
la transición|la transition (vers la démocratie)
el siglo|le siècle
el rey / la reina|le roi / la reine
`),
  F('cocina', '🥘', 'Une cuisine par région', 'La cocina regional', [
    'Pas de « plat national » unique : <b>paella</b> à Valence, <b>gazpacho</b> et salmorejo en Andalousie, <b>pintxos</b> au Pays basque, <b>pulpo</b> en Galice, <b>cocido</b> à Madrid.',
    'En Catalogne : <b>pa amb tomàquet</b>, botifarra, escalivada, fideuà, crema catalana. Et la grande question : la tortilla, <b>con o sin cebolla</b> ?',
  ], `
el plato típico|le plat typique
con / sin cebolla|avec / sans oignon
el marisco|les fruits de mer
el aceite de oliva|l’huile d’olive
¡Buen provecho!|Bon appétit !
`, ['#/vocab/cocina', 'Voir le vocabulaire de la cuisine']),
  F('deporte', '⚽', 'Le sport', 'El deporte', [
    'Le football est partout. Le match Barça–Real Madrid s’appelle <b>el Clásico</b>, et Barcelone a un deuxième club, l’<b>Espanyol</b>.',
    'Le <b>pádel</b>, entre tennis et squash, se joue à quatre : c’est une très bonne façon de rencontrer du monde.',
  ], `
el partido|le match
ser de un equipo|être supporter d’une équipe
empatar|faire match nul
jugar al pádel|jouer au padel
¡Vaya golazo!|Quel but !
`, ['#/lectures/barca', 'Lire le texte sur le Barça']),
] },

];

/* Quiz : [question, [options], index de la bonne réponse] */
const CULTURE_QUIZ = [
  ['Quel jour porte malheur en Espagne ?', ['Le mardi 13', 'Le vendredi 13', 'Le lundi 7'], 0],
  ['Que fait-on après le repas pendant la « sobremesa » ?', ['On discute à table', 'On fait la vaisselle', 'On sort marcher'], 0],
  ['Que s’offre-t-on le 23 avril en Catalogne ?', ['Un livre et une rose', 'Du chocolat', 'Une bouteille de cava'], 0],
  ['Combien de grains de raisin mange-t-on à minuit le 31 décembre ?', ['Douze', 'Sept', 'Vingt-quatre'], 0],
  ['Quelle ville brûle ses « fallas » le 19 mars ?', ['Valence', 'Séville', 'Pampelune'], 0],
  ['Combien de communautés autonomes compte l’Espagne ?', ['17', '12', '22'], 0],
  ['Comment appelle-t-on un match Barça–Real Madrid ?', ['El Clásico', 'La Final', 'El Grande'], 0],
  ['Que veut dire « invito yo » au bar ?', ['C’est moi qui paie', 'Invite-moi', 'Je suis invité'], 0],
];

/* ----- Que faire à Barcelone ----- */
const PLACES = [

{ id: 'incontournables', icon: '⭐', title: 'Incontournables', items: [
  { id: 'sagrada', icon: '⛪', name: 'Sagrada Família', price: 'paid', map: 'Sagrada Família Barcelona', text: 'La basilique de Gaudí, commencée en 1882. Sa tour centrale, achevée à l’extérieur en 2026, monte à 172,5 m, mais il reste des travaux. Réserve en ligne à l’avance, et vise la fin d’après-midi pour la lumière des vitraux.', phrase: '¿Quedan entradas para esta tarde?', fr: 'Il reste des entrées pour cet après-midi ?' },
  { id: 'parkguell', icon: '🦎', name: 'Park Güell', price: 'mix', map: 'Park Güell Barcelona', text: 'Le banc en mosaïque, le dragon et la vue sur la mer. L’entrée est payante et se réserve, mais elle peut être gratuite une fois ton inscription à la mairie faite (empadronamiento) : regarde « Passi Verd » et « Gaudir Més » sur le site du parc.', phrase: 'Vivo en Barcelona. ¿Puedo entrar gratis?', fr: 'J’habite à Barcelone. Je peux entrer gratuitement ?' },
  { id: 'passeig', icon: '🏛️', name: 'Passeig de Gràcia : Casa Batlló et La Pedrera', price: 'mix', map: 'Casa Batlló Barcelona', text: 'Deux chefs-d’œuvre de Gaudí sur la même avenue, avec la Casa Amatller juste à côté. Les façades se regardent gratuitement, surtout le soir quand elles sont éclairées. L’intérieur est cher.' },
  { id: 'gotic', icon: '🏰', name: 'Le quartier gothique', price: 'free', map: 'Barri Gòtic Barcelona', text: 'La cathédrale, la plaça del Rei, la petite plaça de Sant Felip Neri et les colonnes romaines du temple d’Auguste, cachées dans une cour. Le mieux : s’y perdre tôt le matin.', phrase: 'Perdona, ¿para ir a la catedral?', fr: 'Excuse-moi, pour aller à la cathédrale ?' },
  { id: 'born', icon: '🕯️', name: 'El Born et Santa Maria del Mar', price: 'mix', map: 'Santa Maria del Mar Barcelona', text: 'La plus belle église gothique de la ville, des ruelles d’artisans et le Born Centre de Cultura, une halle de fer qui abrite les ruines de la ville de 1714.' },
  { id: 'palau', icon: '🎼', name: 'Palau de la Música Catalana', price: 'paid', map: 'Palau de la Música Catalana', text: 'Une salle moderniste éblouissante. Regarde les concerts : une place peut coûter à peine plus que la visite guidée.', phrase: '¿Hay descuento para jóvenes?', fr: 'Il y a une réduction pour les jeunes ?' },
  { id: 'santpau', icon: '🏥', name: 'Recinte Modernista de Sant Pau', price: 'paid', map: 'Recinte Modernista de Sant Pau', text: 'Un ancien hôpital en forme de jardin, à dix minutes à pied de la Sagrada Família par une avenue piétonne, et bien plus calme.' },
  { id: 'montjuic', icon: '🚡', name: 'Montjuïc', price: 'mix', map: 'Castell de Montjuïc Barcelona', text: 'Une colline entière : château, stade olympique, musées et jardins avec vue sur le port. La promenade et les jardins sont gratuits. Compte une demi-journée.' },
  { id: 'fontmagica', icon: '⛲', name: 'Font Màgica de Montjuïc', price: 'free', map: 'Font Màgica de Montjuïc', text: 'Spectacle d’eau, de lumière et de musique, certains soirs seulement. Les jours et les heures changent avec la saison : vérifie sur barcelona.cat avant d’y aller.' },
] },

{ id: 'quartiers', icon: '🏘️', title: 'Quartiers à explorer', items: [
  { id: 'gracia', icon: '🌿', name: 'Gràcia', price: 'free', map: 'Plaça de la Virreina Barcelona', text: 'Un ancien village devenu quartier : petites places, cafés, cinémas en V. O. Va prendre un verre plaça de la Virreina ou plaça del Sol.', phrase: '¿Está libre esta mesa?', fr: 'Cette table est libre ?' },
  { id: 'poblenou', icon: '🏭', name: 'Poblenou', price: 'free', map: 'Rambla del Poblenou Barcelona', text: 'Anciennes usines, ateliers d’artistes et street art. Descends la Rambla del Poblenou jusqu’à la plage : c’est la Rambla des habitants.' },
  { id: 'santantoni', icon: '☕', name: 'Sant Antoni', price: 'free', map: 'Mercat de Sant Antoni Barcelona', text: 'Le quartier des brunchs et des terrasses, autour d’un beau marché. Parfait pour le vermut du dimanche.' },
  { id: 'raval', icon: '🎨', name: 'El Raval', price: 'free', map: 'MACBA Barcelona', text: 'Le quartier le plus mélangé : skateurs devant le MACBA, cuisines du monde, jardin caché de l’ancien hôpital de la Santa Creu. Garde un œil sur ton sac.' },
  { id: 'barceloneta', icon: '⚓', name: 'La Barceloneta', price: 'free', map: 'La Barceloneta Barcelona', text: 'L’ancien quartier des pêcheurs, ses ruelles et ses bars de tapas. Goûte la « bomba », une boulette de pomme de terre piquante née ici.', phrase: 'Una bomba y una caña, por favor.', fr: 'Une bomba et un demi, s’il vous plaît.' },
  { id: 'poblesec', icon: '🍢', name: 'Poble-sec', price: 'free', map: 'Carrer de Blai Barcelona', text: 'Au pied de Montjuïc, un quartier de théâtres et de bars. Le carrer de Blai est la rue des pintxos : on compte les cure-dents pour payer.', phrase: '¿Nos cobras? Son ocho palillos.', fr: 'Tu nous fais l’addition ? Il y a huit cure-dents.' },
  { id: 'sarria', icon: '🏡', name: 'Sarrià', price: 'free', map: 'Plaça de Sarrià Barcelona', text: 'Un village tranquille dans la ville, loin des touristes. On y vient pour les patatas bravas du bar Tomás, les plus célèbres de Barcelone.', phrase: 'Una de bravas, por favor.', fr: 'Une portion de bravas, s’il vous plaît.' },
] },

{ id: 'musees', icon: '🖼️', title: 'Musées', items: [
  { id: 'picasso', icon: '🎨', name: 'Museu Picasso', price: 'mix', map: 'Museu Picasso Barcelona', text: 'Les années de formation de Picasso, dans cinq palais gothiques. Gratuit le premier dimanche du mois et certaines fins de journée, mais il faut réserver quelques jours avant sur le site du musée.', phrase: '¿Hay que reservar para la entrada gratuita?', fr: 'Il faut réserver pour l’entrée gratuite ?' },
  { id: 'mnac', icon: '🏛️', name: 'MNAC', price: 'mix', map: 'MNAC Barcelona', text: 'Le musée national d’art de Catalogne : fresques romanes uniques au monde et vue superbe. Gratuit le samedi à partir de 15 h et le premier dimanche du mois.' },
  { id: 'miro', icon: '⭐', name: 'Fundació Joan Miró', price: 'mix', map: 'Fundació Joan Miró', text: 'Un bâtiment blanc plein de lumière, sur Montjuïc, pour l’œuvre de Miró. Regarde les jours gratuits sur son site.' },
  { id: 'cccb', icon: '🧠', name: 'CCCB', price: 'mix', map: 'CCCB Barcelona', text: 'Expositions, débats et cinéma en plein air l’été. L’endroit pour sentir la vie culturelle de la ville. Gratuit le dimanche après-midi, en général.' },
  { id: 'muhba', icon: '🏺', name: 'MUHBA, plaça del Rei', price: 'mix', map: 'MUHBA Plaça del Rei', text: 'Marche sous la place, dans les rues de la Barcelone romaine : ateliers, caves à vin, maisons. Gratuit à certains créneaux du dimanche.' },
  { id: 'cosmocaixa', icon: '🔬', name: 'CosmoCaixa', price: 'paid', map: 'CosmoCaixa Barcelona', text: 'Un musée des sciences spectaculaire, avec un morceau de forêt amazonienne. L’entrée est l’une des moins chères de la ville.' },
  { id: 'palaurobert', icon: '🆓', name: 'Palau Robert', price: 'free', map: 'Palau Robert Barcelona', text: 'En haut du Passeig de Gràcia : expositions gratuites et un jardin pour souffler.' },
] },

{ id: 'nature', icon: '🌊', title: 'Vues, parcs et plages', items: [
  { id: 'bunkers', icon: '🌇', name: 'Les Bunkers del Carmel', price: 'free', map: 'Turó de la Rovira Barcelona', text: 'La meilleure vue de Barcelone, à 360°. Le site ferme tôt : vers 17 h 30 l’hiver et 19 h 30 de mai à septembre. C’est un quartier habité : reste discret.' },
  { id: 'ciutadella', icon: '🌳', name: 'Parc de la Ciutadella', price: 'free', map: 'Parc de la Ciutadella', text: 'Le parc du dimanche : barques, jongleurs, pique-niques et une cascade à laquelle le jeune Gaudí a travaillé.', phrase: '¿Te apetece hacer un pícnic?', fr: 'Ça te dit de faire un pique-nique ?' },
  { id: 'laberint', icon: '🌀', name: 'Parc del Laberint d’Horta', price: 'mix', map: 'Parc del Laberint d\'Horta', text: 'Le plus vieux jardin de la ville, avec un labyrinthe de cyprès. Petite entrée payante, gratuite certains jours. Métro Mundet.' },
  { id: 'aigues', icon: '🚴', name: 'Carretera de les Aigües', price: 'free', map: 'Carretera de les Aigües Barcelona', text: 'Un chemin plat à flanc de Collserola, avec toute la ville à tes pieds. Idéal à pied, en courant ou à vélo.' },
  { id: 'tibidabo', icon: '🎡', name: 'Tibidabo', price: 'mix', map: 'Tibidabo Barcelona', text: 'Le sommet de la ville : une église, un parc d’attractions plus que centenaire et une vue immense. Monter est gratuit si tu marches, les manèges sont payants.' },
  { id: 'platges', icon: '🏖️', name: 'Les plages', price: 'free', map: 'Platja del Bogatell', text: 'La Barceloneta est la plus connue et la plus pleine. Préfère Bogatell, Mar Bella ou Nova Mar Bella, vers le nord. L’eau est vraiment agréable à partir de juin.', phrase: '¿Me vigilas las cosas un momento?', fr: 'Tu surveilles mes affaires un instant ?' },
  { id: 'cactus', icon: '🌵', name: 'Jardins de Mossèn Costa i Llobera', price: 'free', map: 'Jardins de Mossèn Costa i Llobera', text: 'Un grand jardin de cactus face au port, sur Montjuïc. Vérifie qu’il est ouvert avant d’y aller.' },
] },

{ id: 'manger', icon: '🍽️', title: 'Marchés, manger et sortir', items: [
  { id: 'boqueria', icon: '🍓', name: 'La Boqueria et Santa Caterina', price: 'free', map: 'Mercat de Santa Caterina', text: 'La Boqueria est superbe, mais très touristique : vas-y tôt. Pour de vraies courses, essaie Santa Caterina et son toit ondulé, ou le marché de ton quartier.', phrase: '¿Quién es el último?', fr: 'Qui est le dernier (dans la file) ?' },
  { id: 'llibres', icon: '📖', name: 'Le marché aux livres de Sant Antoni', price: 'free', map: 'Mercat Dominical de Sant Antoni', text: 'Le dimanche matin : vieux livres, BD, cartes à échanger. Idéal pour trouver un premier roman en espagnol à petit prix.', phrase: '¿Cuánto pides por este libro?', fr: 'Tu demandes combien pour ce livre ?' },
  { id: 'encants', icon: '🪑', name: 'Els Encants', price: 'free', map: 'Mercat dels Encants Barcelona', text: 'Une immense brocante sous un toit miroir, plusieurs jours par semaine. Parfait pour équiper une chambre. On négocie !', phrase: '¿Me lo dejas en diez euros?', fr: 'Tu me le laisses à dix euros ?' },
  { id: 'menudia', icon: '🍲', name: 'Un menú del día', price: 'paid', map: 'menú del día Barcelona', text: 'Le midi en semaine : entrée, plat, dessert et boisson à prix fixe. Éloigne-toi de la Rambla et cherche une salle pleine d’employés.', phrase: '¿Qué hay de menú hoy?', fr: 'Qu’est-ce qu’il y a au menu aujourd’hui ?' },
  { id: 'calcots', icon: '🧅', name: 'Une calçotada', price: 'paid', map: 'calçotada Barcelona', text: 'De janvier à mars : des oignons grillés à manger avec les doigts et un bavoir, trempés dans la sauce romesco. À faire en groupe, à la campagne ou au restaurant.' },
  { id: 'vermut', icon: '🫒', name: 'Le vermut du dimanche', price: 'paid', map: 'vermuteria Barcelona', text: 'Dans une bodega de quartier, vers 13 h : vermouth au robinet, olives, anchois et conserves.', phrase: 'Un vermut negro y unas aceitunas, por favor.', fr: 'Un vermouth rouge et des olives, s’il vous plaît.' },
  { id: 'xocolata', icon: '🍫', name: 'Un chocolat carrer de Petritxol', price: 'paid', map: 'Carrer de Petritxol Barcelona', text: 'Une ruelle de chocolateries. Demande un « suizo » : chocolat épais et montagne de chantilly, avec des melindros à tremper.', phrase: 'Un suizo con melindros, por favor.', fr: 'Un chocolat à la chantilly avec des biscuits, s’il vous plaît.' },
  { id: 'concert', icon: '🎸', name: 'Un concert', price: 'paid', map: 'Sala Apolo Barcelona', text: 'Sala Apolo et Razzmatazz pour le rock et l’électro, Jamboree pour le jazz, plaça Reial. Le Liceu, l’opéra, a parfois des tarifs pour les moins de 35 ans.' },
  { id: 'intercambio', icon: '🗣️', name: 'Une soirée d’échange de langues', price: 'mix', map: 'language exchange Barcelona', text: 'Des bars organisent chaque semaine un « intercambio de idiomas » : on parle espagnol une heure, français ou anglais la suivante. Idéal la première semaine.', phrase: '¿Hacemos un intercambio español-francés?', fr: 'On fait un échange espagnol-français ?' },
  { id: 'campnou', icon: '⚽', name: 'Un match du Barça', price: 'paid', map: 'Spotify Camp Nou', text: 'Le Camp Nou, en rénovation depuis 2023, rouvre par étapes : vérifie où se joue le match. Moins cher et très sympa : l’équipe féminine, l’une des meilleures du monde.', phrase: '¿Dónde se juega el partido?', fr: 'Où se joue le match ?' },
  { id: 'castells', icon: '🧗', name: 'Voir des castells', price: 'free', map: 'Plaça de Sant Jaume Barcelona', text: 'Les tours humaines se montent pendant les fêtes de quartier et à Santa Eulàlia. Les répétitions sont souvent ouvertes : on te laissera peut-être aider à la base !' },
] },

{ id: 'escapades', icon: '🚆', title: 'Escapades', items: [
  { id: 'sitges', icon: '🏖️', name: 'Sitges', price: 'free', map: 'Sitges', text: 'Village blanc, plages et musées. Environ 40 min de train (Rodalies R2 Sud).', phrase: 'Un billete de ida y vuelta a Sitges, por favor.', fr: 'Un aller-retour pour Sitges, s’il vous plaît.' },
  { id: 'montserrat', icon: '⛰️', name: 'Montserrat', price: 'mix', map: 'Monestir de Montserrat', text: 'Une montagne aux formes incroyables, un monastère et de belles randonnées. Train FGC depuis Plaça d’Espanya, puis crémaillère ou téléphérique : compte environ 1 h 30.' },
  { id: 'girona', icon: '🌉', name: 'Gérone', price: 'free', map: 'Girona', text: 'Maisons colorées sur la rivière, quartier juif et remparts. Environ 40 min en train rapide, 1 h 30 en train régional, moins cher. En mai, la ville se couvre de fleurs : Temps de Flors.' },
  { id: 'figueres', icon: '🥚', name: 'Figueres', price: 'paid', map: 'Teatre-Museu Dalí Figueres', text: 'Le théâtre-musée de Dalí, surréaliste jusqu’au toit couvert d’œufs. Moins d’une heure en train rapide, environ 2 h en régional. Réserve ton entrée.' },
  { id: 'tarragona', icon: '🏟️', name: 'Tarragone', price: 'mix', map: 'Amfiteatre de Tarragona', text: 'Un amphithéâtre romain face à la mer, des remparts et un port de pêche. Un peu plus d’une heure en train régional.' },
  { id: 'costabrava', icon: '🛶', name: 'La Costa Brava', price: 'free', map: 'Calella de Palafrugell', text: 'Criques turquoise et sentier côtier, le Camí de Ronda. Tossa de Mar ou Calella de Palafrugell, en bus. Au mieux en mai et juin, avant la foule.' },
  { id: 'cadaques', icon: '🐟', name: 'Cadaqués', price: 'free', map: 'Cadaqués', text: 'Le village blanc de Dalí, au bout de la route. Presque 3 h de bus : reste une nuit. La maison de Dalí, à Portlligat, se réserve longtemps avant.' },
  { id: 'besalu', icon: '🏰', name: 'Besalú', price: 'free', map: 'Besalú', text: 'Un pont médiéval fortifié et des ruelles de pierre, au bord de la Garrotxa volcanique. En bus ou en voiture partagée.' },
  { id: 'penedes', icon: '🍾', name: 'Le Penedès', price: 'paid', map: 'Sant Sadurní d\'Anoia', text: 'Le pays du cava : visite d’une cave à Sant Sadurní d’Anoia, à moins d’une heure en train. On rentre sans conduire !', phrase: '¿Se puede hacer una cata?', fr: 'On peut faire une dégustation ?' },
  { id: 'valencia', icon: '🍊', name: 'Valence', price: 'paid', map: 'València', text: 'La Cité des arts et des sciences, la plage et la vraie paella. Environ 3 h de train. Pense aux Fallas, en mars.' },
  { id: 'madrid', icon: '🐻', name: 'Madrid', price: 'paid', map: 'Museo del Prado Madrid', text: 'Le Prado, le Retiro et les tapas de La Latina. Entre 2 h 30 et 3 h en train rapide : compare les compagnies et réserve tôt.' },
] },

];
const PLACE_LIST = PLACES.flatMap(g => g.items);

/* Petits budgets : astuces en HTML simple */
const BUDGET_TIPS = [
  '<b>Premier dimanche du mois</b> : beaucoup de musées sont gratuits. Certains se réservent en ligne, comme le musée Picasso.',
  '<b>Santa Eulàlia</b> (12 février) et la <b>Nit dels Museus</b> (un samedi de mai) : des musées ouvrent gratuitement.',
  '<b>Gaudir Més</b> : une fois ton empadronamiento fait, inscris-toi à ce programme de la mairie pour des entrées gratuites ou réduites.',
  '<b>Carte de bibliothèque</b> : gratuite, elle donne aussi des réductions au cinéma, au théâtre et dans des musées.',
  '<b>Moins de 30 ans ou étudiant ?</b> Demande toujours : « ¿Hay descuento para estudiantes? »',
];

/* Agenda du séjour, janvier à juin 2027 : [date, texte]. month = numéro du mois */
const AGENDA_YEAR = 2027;
const AGENDA = [
  { month: 1, title: 'Janvier', items: [
    ['5 janv.', 'Le soir, <b>Cavalcada de Reis</b> : les Rois mages arrivent par la mer et défilent en ville.'],
    ['6 janv.', '<b>Reyes</b> (jour férié) : cadeaux et roscón. Les soldes commencent juste après.'],
    ['vers le 17', '<b>Els Tres Tombs</b>, quartier de Sant Antoni : défilé de chevaux et bénédiction des animaux.'],
    ['tout le mois', 'Début de la saison des <b>calçots</b>.'],
  ] },
  { month: 2, title: 'Février', items: [
    ['début fév.', '<b>Llum BCN</b> : des œuvres de lumière dans les rues de Poblenou (dates à vérifier).'],
    ['4 – 10 fév.', '<b>Carnaval</b>. À <b>Sitges</b>, les grands défilés sont annoncés le dimanche 7 et le mardi 9.'],
    ['12 fév.', '<b>Santa Eulàlia</b>, fête d’hiver de Barcelone : géants, castells et feux, les jours autour du 12.'],
  ] },
  { month: 3, title: 'Mars', items: [
    ['3 mars', '<b>Sant Medir</b> à Gràcia : des cortèges lancent des tonnes de bonbons.'],
    ['mi-mars', '<b>Marathon de Barcelone</b> (date à vérifier).'],
    ['15 – 19 mars', '<b>Fallas</b> de Valence, avec la cremà le 19 au soir.'],
    ['21 – 29 mars', '<b>Semaine sainte</b>. Vendredi 26 et lundi 29 : jours fériés. Le lundi, on offre la mona.'],
  ] },
  { month: 4, title: 'Avril', items: [
    ['23 avril', '<b>Sant Jordi</b> : livres et roses dans toute la ville.'],
    ['fin avril', '<b>Feria de Abril</b> de Catalogne, d’habitude au Fòrum (dates à vérifier).'],
  ] },
  { month: 5, title: 'Mai', items: [
    ['1er mai', '<b>Fête du Travail</b> (jour férié).'],
    ['11 mai', '<b>Sant Ponç</b> : marché d’herbes, de miel et de fruits confits, carrer de l’Hospital.'],
    ['mi-mai', '<b>Nit dels Museus</b> : musées gratuits le soir. À Gérone, <b>Temps de Flors</b>.'],
    ['27 mai', '<b>L’ou com balla</b> : pour la Fête-Dieu, un œuf danse sur les fontaines fleuries des cloîtres.'],
  ] },
  { month: 6, title: 'Juin', items: [
    ['3 – 5 juin', '<b>Primavera Sound</b>, au Parc del Fòrum.'],
    ['mi-juin', '<b>Sónar</b>, musiques électroniques (dates à vérifier).'],
    ['23 – 24 juin', '<b>Sant Joan</b> : feux et fête sur la plage. Le 24 est férié.'],
    ['fin juin', 'Début du <b>Festival Grec</b> : théâtre, danse et musique.'],
  ] },
];
