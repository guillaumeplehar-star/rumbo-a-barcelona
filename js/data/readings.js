'use strict';
/* ===== Lectures : textes courts sur Barcelone et l'Espagne (A2 → B2) =====
   Paragraphes : [espagnol, français]. Lexique : « espagnol | français ».
   Quiz : [question, [options], index de la bonne réponse] */

function L(id, icon, title, fr, level, paras, rawGloss, quiz) {
  return { id, icon, title, fr, level, paras, gloss: parseRows(rawGloss), quiz };
}

const READINGS = [

L('barrios', '🏘️', 'Los barrios de Barcelona', 'Les quartiers de Barcelone', 'A2', [
  ['Barcelona es una ciudad de barrios, y cada uno tiene su propia personalidad. En el centro está el Barrio Gótico, el corazón antiguo de la ciudad, con sus calles estrechas, sus plazas escondidas y la catedral. Muy cerca, el Born es famoso por la iglesia de Santa Maria del Mar, el Museo Picasso y sus bares de moda.',
   'Barcelone est une ville de quartiers, et chacun a sa propre personnalité. Au centre se trouve le quartier gothique, le cœur ancien de la ville, avec ses rues étroites, ses places cachées et la cathédrale. Tout près, le Born est célèbre pour l’église Santa Maria del Mar, le musée Picasso et ses bars à la mode.'],
  ['Al otro lado de la Rambla, el Raval es uno de los barrios más multiculturales de Europa: allí viven personas de todo el mundo. Hacia el mar está la Barceloneta, el antiguo barrio de pescadores, donde se puede comer una buena paella frente a la playa.',
   'De l’autre côté de la Rambla, le Raval est l’un des quartiers les plus multiculturels d’Europe : des gens du monde entier y vivent. Vers la mer, il y a la Barceloneta, l’ancien quartier des pêcheurs, où l’on peut manger une bonne paella face à la plage.'],
  ['El Eixample, construido en el siglo XIX, es fácil de reconocer: sus calles forman una cuadrícula perfecta y las esquinas de sus manzanas están cortadas, son los famosos chaflanes. Allí se encuentran muchos edificios modernistas, como la Casa Batlló o La Pedrera.',
   'L’Eixample, construit au XIXᵉ siècle, est facile à reconnaître : ses rues forment un quadrillage parfait et les angles de ses pâtés de maisons sont coupés, ce sont les fameux « chaflanes ». On y trouve beaucoup d’immeubles modernistes, comme la Casa Batlló ou la Pedrera.'],
  ['Más arriba, Gràcia fue un pueblo independiente hasta finales del siglo XIX y todavía conserva ese ambiente: plazas llenas de terrazas, pequeñas tiendas y una fiesta mayor en agosto en la que los vecinos decoran sus calles. Y si buscas algo más moderno, Poblenou, la antigua zona industrial, se ha convertido en el barrio de las empresas tecnológicas, con playas más tranquilas.',
   'Plus haut, Gràcia a été un village indépendant jusqu’à la fin du XIXᵉ siècle et garde encore cette ambiance : des places pleines de terrasses, des petites boutiques et une fête de quartier en août pendant laquelle les habitants décorent leurs rues. Et si tu cherches quelque chose de plus moderne, Poblenou, l’ancienne zone industrielle, est devenu le quartier des entreprises technologiques, avec des plages plus tranquilles.'],
], `
estrecho / estrecha|étroit / étroite
escondido / escondida|caché / cachée
el pescador|le pêcheur
la cuadrícula|le quadrillage
la manzana|le pâté de maisons (et la pomme)
el chaflán|le pan coupé (angle d'immeuble coupé)
conservar|garder, conserver
`, [
  ['Quel quartier était autrefois un village indépendant ?', ['Gràcia', 'Le Raval', 'L’Eixample'], 0],
  ['Qu’est-ce qu’un « chaflán » ?', ['Un angle d’immeuble coupé', 'Une place cachée', 'Une petite plage'], 0],
  ['La Barceloneta était le quartier…', ['des pêcheurs', 'des artistes', 'des usines'], 0],
]),

L('horarios', '🕘', 'Los horarios españoles', 'Les horaires espagnols', 'A2', [
  ['Una de las cosas que más sorprende a los extranjeros que llegan a España son los horarios. Aquí se come tarde, normalmente entre las dos y las cuatro, y se cena todavía más tarde: a las nueve o a las diez de la noche es lo más normal. Si quedas con amigos para cenar a las ocho, ¡seguramente el restaurante estará vacío!',
   'L’une des choses qui surprennent le plus les étrangers qui arrivent en Espagne, ce sont les horaires. Ici, on déjeune tard, en général entre deux et quatre heures, et on dîne encore plus tard : neuf ou dix heures du soir, c’est tout à fait normal. Si tu donnes rendez-vous à des amis pour dîner à huit heures, le restaurant sera sûrement vide !'],
  ['¿Por qué? Una de las explicaciones es la hora oficial. Por su posición geográfica, España debería tener la misma hora que Portugal o el Reino Unido, pero desde 1940 tiene la hora de Europa central. Por eso el sol sale y se pone más tarde, y la vida diaria también se ha retrasado.',
   'Pourquoi ? L’une des explications est l’heure officielle. Par sa position géographique, l’Espagne devrait avoir la même heure que le Portugal ou le Royaume-Uni, mais depuis 1940 elle a l’heure de l’Europe centrale. C’est pour cela que le soleil se lève et se couche plus tard, et que la vie quotidienne s’est décalée elle aussi.'],
  ['¿Y la famosa siesta? En las ciudades, muy poca gente duerme la siesta entre semana, aunque muchas tiendas pequeñas cierran a mediodía, más o menos de dos a cinco. Los supermercados y los grandes almacenes, en cambio, abren todo el día. Los domingos, casi todas las tiendas están cerradas.',
   'Et la fameuse sieste ? En ville, très peu de gens font la sieste en semaine, même si beaucoup de petits commerces ferment le midi, à peu près de deux à cinq heures. Les supermarchés et les grands magasins, en revanche, sont ouverts toute la journée. Le dimanche, presque tous les magasins sont fermés.'],
  ['Para no pasar hambre, haz como los españoles: un café con algo ligero por la mañana, un pincho a media mañana, una comida completa a mediodía (el menú del día es perfecto) y, por la tarde, la merienda. Y si sales de fiesta, no tengas prisa: las discotecas no se llenan hasta la una o las dos de la madrugada.',
   'Pour ne pas avoir faim, fais comme les Espagnols : un café avec quelque chose de léger le matin, un « pincho » en milieu de matinée, un vrai repas le midi (le menu du jour est parfait) et, l’après-midi, le goûter. Et si tu sors faire la fête, rien ne presse : les boîtes ne se remplissent pas avant une ou deux heures du matin.'],
], `
sorprender|surprendre
la hora oficial|l'heure officielle
retrasarse|prendre du retard, se décaler
cerrar a mediodía|fermer le midi
los grandes almacenes|les grands magasins
la merienda|le goûter
la madrugada|le petit matin (entre minuit et l'aube)
`, [
  ['À quelle heure dîne-t-on souvent en Espagne ?', ['Vers 21 h – 22 h', 'Vers 19 h', 'Vers 18 h'], 0],
  ['Depuis quand l’Espagne a-t-elle l’heure de l’Europe centrale ?', ['1940', '1992', '1890'], 0],
  ['Que font beaucoup de petits commerces ?', ['Ils ferment le midi', 'Ils ouvrent la nuit', 'Ils ouvrent le dimanche'], 0],
]),

L('catalan', '🗣️', 'Dos lenguas, una ciudad', 'Deux langues, une ville', 'B1', [
  ['En Barcelona se hablan dos lenguas oficiales: el catalán y el castellano, que es como se llama a menudo el español en España. La mayoría de los barceloneses son bilingües y pasan de una lengua a otra con total naturalidad, a veces en la misma conversación.',
   'À Barcelone, on parle deux langues officielles : le catalan et le castillan, le nom qu’on donne souvent à l’espagnol en Espagne. La plupart des Barcelonais sont bilingues et passent d’une langue à l’autre tout naturellement, parfois dans la même conversation.'],
  ['El catalán no es un dialecto del español, sino una lengua romance con su propia historia y su propia literatura, que se remonta a la Edad Media. Se habla también en la Comunidad Valenciana, en las Islas Baleares, en Andorra, donde es la única lengua oficial, e incluso en una parte del sur de Francia.',
   'Le catalan n’est pas un dialecte de l’espagnol, mais une langue romane avec sa propre histoire et sa propre littérature, qui remonte au Moyen Âge. On le parle aussi dans la région de Valence, aux îles Baléares, en Andorre, où c’est la seule langue officielle, et même dans une partie du sud de la France.'],
  ['En las escuelas públicas de Cataluña, la mayoría de las clases se dan en catalán, y muchos carteles, menús y anuncios del metro están solo en esta lengua. Para alguien que habla francés, es más fácil de lo que parece: palabras como plaça, carrer o sortida se entienden enseguida.',
   'Dans les écoles publiques de Catalogne, la plupart des cours ont lieu en catalan, et beaucoup de panneaux, de menus et d’annonces du métro ne sont que dans cette langue. Pour quelqu’un qui parle français, c’est plus facile qu’il n’y paraît : des mots comme « plaça », « carrer » ou « sortida » se comprennent tout de suite.'],
  ['¿Hace falta aprender catalán para vivir unos meses en Barcelona? No: todo el mundo habla castellano. Pero aprender unas cuantas palabras es una forma de respeto que la gente agradece mucho. Un simple bon dia o gràcies puede abrirte muchas puertas... ¡y muchas sonrisas!',
   'Faut-il apprendre le catalan pour vivre quelques mois à Barcelone ? Non : tout le monde parle castillan. Mais apprendre quelques mots est une marque de respect que les gens apprécient beaucoup. Un simple « bon dia » ou « gràcies » peut t’ouvrir beaucoup de portes... et beaucoup de sourires !'],
], `
la lengua|la langue
a menudo|souvent
con total naturalidad|tout naturellement
remontarse a|remonter à
el cartel|l'affiche, le panneau
hacer falta|être nécessaire
agradecer|être reconnaissant, apprécier
`, [
  ['Le catalan est…', ['une langue romane à part entière', 'un dialecte de l’espagnol', 'une langue d’origine celte'], 0],
  ['Dans quel pays le catalan est-il la seule langue officielle ?', ['L’Andorre', 'La France', 'Le Portugal'], 0],
  ['Faut-il parler catalan pour vivre à Barcelone ?', ['Non, mais quelques mots font plaisir', 'Oui, c’est obligatoire', 'Oui, sinon personne ne te comprend'], 0],
]),

L('castells', '🏰', 'Los castells, torres humanas', 'Les castells, des tours humaines', 'B1', [
  ['Una de las tradiciones más espectaculares de Cataluña son los castells: torres humanas que pueden alcanzar los diez pisos de altura. Los grupos que los construyen se llaman colles castelleres, y cada una lleva una camisa de un color diferente.',
   'L’une des traditions les plus spectaculaires de Catalogne, ce sont les castells : des tours humaines qui peuvent atteindre dix étages de haut. Les groupes qui les construisent s’appellent des « colles castelleres », et chacun porte une chemise d’une couleur différente.'],
  ['La base del castell se llama la pinya: decenas, a veces cientos de personas que se aprietan unas contra otras para sostener a los de arriba y amortiguar una posible caída. Encima, los castellers suben unos sobre los hombros de otros, cada vez más ligeros. En lo más alto sube la enxaneta, normalmente un niño o una niña, que levanta la mano para indicar que el castell está terminado.',
   'La base du castell s’appelle la « pinya » : des dizaines, parfois des centaines de personnes serrées les unes contre les autres pour soutenir ceux d’en haut et amortir une éventuelle chute. Au-dessus, les castellers montent sur les épaules les uns des autres, de plus en plus légers. Tout en haut monte l’« enxaneta », généralement un garçon ou une fille, qui lève la main pour indiquer que le castell est terminé.'],
  ['Pero el castell solo se considera completamente logrado cuando todos han bajado sin caerse. Por seguridad, los niños llevan casco desde hace años. El lema de los castellers resume bien el espíritu de esta tradición: fuerza, equilibrio, valor y sentido común (en catalán, força, equilibri, valor i seny).',
   'Mais le castell n’est vraiment réussi que lorsque tout le monde est redescendu sans tomber. Par sécurité, les enfants portent un casque depuis des années. La devise des castellers résume bien l’esprit de cette tradition : force, équilibre, courage et bon sens (en catalan, « força, equilibri, valor i seny »).'],
  ['En 2010, la UNESCO declaró los castells Patrimonio Cultural Inmaterial de la Humanidad. Se pueden ver en muchas fiestas de barrio y de pueblo, durante la temporada, que va de la primavera al otoño. Y lo mejor: muchas colles aceptan a gente nueva, ¡también a extranjeros! Es una manera fantástica de conocer a gente y de practicar el idioma.',
   'En 2010, l’UNESCO a inscrit les castells au patrimoine culturel immatériel de l’humanité. On peut en voir dans beaucoup de fêtes de quartier et de village, pendant la saison, qui va du printemps à l’automne. Et le meilleur : beaucoup de colles accueillent de nouvelles personnes, étrangers compris ! C’est une façon fantastique de rencontrer des gens et de pratiquer la langue.'],
], `
alcanzar|atteindre
sostener|soutenir, porter
amortiguar|amortir
la caída|la chute
el hombro|l'épaule
el casco|le casque
el lema|la devise
`, [
  ['Comment s’appelle la base du castell ?', ['La pinya', 'L’enxaneta', 'La colla'], 0],
  ['Que fait l’enxaneta tout en haut ?', ['Elle lève la main', 'Elle chante', 'Elle saute'], 0],
  ['Quand l’UNESCO a-t-elle reconnu les castells ?', ['En 2010', 'En 1992', 'En 2020'], 0],
]),

L('gaudi', '⛪', 'Gaudí y la Sagrada Família', 'Gaudí et la Sagrada Família', 'B1', [
  ['Antoni Gaudí (1852-1926) es el arquitecto más famoso de Barcelona y una de las figuras principales del modernismo catalán, un movimiento artístico de finales del siglo XIX y principios del XX. Su estilo es inconfundible: formas curvas, colores vivos, mosaicos de cerámica rota (el trencadís) y una inspiración constante en la naturaleza.',
   'Antoni Gaudí (1852-1926) est l’architecte le plus célèbre de Barcelone et l’une des grandes figures du modernisme catalan, un mouvement artistique de la fin du XIXᵉ et du début du XXᵉ siècle. Son style est reconnaissable entre tous : des formes courbes, des couleurs vives, des mosaïques de céramique brisée (le « trencadís ») et une inspiration constante dans la nature.'],
  ['Su obra más conocida es la Sagrada Família. Las obras empezaron en 1882 y Gaudí se hizo cargo del proyecto un año después. Le dedicó más de cuarenta años de su vida, los últimos casi en exclusiva. Murió en 1926, atropellado por un tranvía, cuando solo se había construido una pequeña parte del templo.',
   'Son œuvre la plus connue est la Sagrada Família. Les travaux ont commencé en 1882 et Gaudí a pris en charge le projet un an plus tard. Il y a consacré plus de quarante ans de sa vie, les dernières années presque exclusivement. Il est mort en 1926, renversé par un tramway, alors que seule une petite partie de l’église avait été construite.'],
  ['Después de su muerte, otros arquitectos continuaron las obras, financiadas por las entradas de los visitantes y por donaciones. La torre más alta, dedicada a Jesucristo, mide 172,5 metros, un poco menos que la montaña de Montjuïc: según se cuenta, Gaudí no quería que su obra superara a la obra de Dios. «Mi cliente no tiene prisa», decía.',
   'Après sa mort, d’autres architectes ont poursuivi les travaux, financés par les entrées des visiteurs et par des dons. La tour la plus haute, dédiée à Jésus-Christ, mesure 172,5 mètres, un peu moins que la colline de Montjuïc : d’après ce qu’on raconte, Gaudí ne voulait pas que son œuvre dépasse celle de Dieu. « Mon client n’est pas pressé », disait-il.'],
  ['Además de la Sagrada Família, en Barcelona puedes visitar otras obras de Gaudí: la Casa Batlló, con su tejado que recuerda a un dragón; La Pedrera, con sus chimeneas que parecen guerreros; o el Park Güell, con su famosa salamandra de colores. Un consejo: compra las entradas por internet con antelación, porque suelen agotarse.',
   'En plus de la Sagrada Família, tu peux visiter d’autres œuvres de Gaudí à Barcelone : la Casa Batlló, avec son toit qui rappelle un dragon ; la Pedrera, avec ses cheminées qui ressemblent à des guerriers ; ou le parc Güell, avec sa célèbre salamandre colorée. Un conseil : achète les billets sur internet à l’avance, car ils sont souvent épuisés.'],
], `
inconfundible|reconnaissable entre tous
la cerámica rota|la céramique brisée
hacerse cargo de|prendre en charge
atropellado / atropellada|renversé / renversée (par un véhicule)
superar|dépasser
el tejado|le toit
con antelación|à l'avance
agotarse|être épuisé (plus de places)
`, [
  ['Comment Gaudí est-il mort ?', ['Renversé par un tramway', 'En tombant d’une tour', 'De vieillesse, chez lui'], 0],
  ['Pourquoi la plus haute tour est-elle un peu plus basse que Montjuïc ?', ['Gaudí ne voulait pas dépasser l’œuvre de Dieu', 'C’est interdit par la mairie', 'Il n’y avait plus d’argent'], 0],
  ['Quel bâtiment a un toit qui rappelle un dragon ?', ['La Casa Batlló', 'La Pedrera', 'Le parc Güell'], 0],
]),

L('sant-jordi', '🌹', 'Sant Jordi: libros y rosas', 'Sant Jordi : des livres et des roses', 'B1', [
  ['El 23 de abril, Barcelona se transforma. Es Sant Jordi, el patrón de Cataluña, y las calles se llenan de puestos de libros y de rosas. La tradición dice que se regala una rosa y un libro a las personas que quieres: tu pareja, tus amigos, tu familia o tus compañeros de trabajo.',
   'Le 23 avril, Barcelone se transforme. C’est la Sant Jordi, le saint patron de la Catalogne, et les rues se remplissent de stands de livres et de roses. La tradition veut qu’on offre une rose et un livre aux personnes qu’on aime : son ou sa partenaire, ses amis, sa famille ou ses collègues.'],
  ['Según la leyenda, un dragón aterrorizaba un pueblo y exigía una víctima cada día. Cuando le tocó a la princesa, apareció un caballero, Sant Jordi, que mató al dragón con su lanza. De la sangre del dragón nació un rosal, y el caballero le regaló una rosa a la princesa.',
   'Selon la légende, un dragon terrorisait un village et exigeait une victime chaque jour. Quand ce fut le tour de la princesse, un chevalier apparut, Sant Jordi, qui tua le dragon avec sa lance. Du sang du dragon naquit un rosier, et le chevalier offrit une rose à la princesse.'],
  ['¿Y los libros? El 23 de abril es también el Día Internacional del Libro, porque en esa fecha de 1616 murieron Cervantes y Shakespeare, aunque en realidad no fue exactamente el mismo día. Las editoriales aprovechan la ocasión: los escritores firman sus libros en la calle y en Cataluña se venden más de un millón de ejemplares en un solo día.',
   'Et les livres ? Le 23 avril est aussi la Journée mondiale du livre, car c’est à cette date, en 1616, que sont morts Cervantes et Shakespeare, même si en réalité ce n’était pas exactement le même jour. Les éditeurs en profitent : les écrivains signent leurs livres dans la rue et il s’en vend plus d’un million d’exemplaires en Catalogne en une seule journée.'],
  ['Aunque no es un día festivo, el ambiente es increíble: la Rambla y el Passeig de Gràcia se llenan de gente desde la mañana. Antes, los hombres regalaban una rosa y las mujeres un libro, pero hoy cada uno regala lo que quiere. Y la Casa Batlló, cuyo tejado representa al dragón, se decora con miles de rosas.',
   'Même si ce n’est pas un jour férié, l’ambiance est incroyable : la Rambla et le Passeig de Gràcia sont pleins de monde dès le matin. Avant, les hommes offraient une rose et les femmes un livre, mais aujourd’hui chacun offre ce qu’il veut. Et la Casa Batlló, dont le toit représente le dragon, se couvre de milliers de roses.'],
], `
el patrón|le saint patron
aterrorizar|terroriser
exigir|exiger
el caballero|le chevalier
la lanza|la lance
el rosal|le rosier
la editorial|la maison d'édition
el ejemplar|l'exemplaire
`, [
  ['Pourquoi le 23 avril est-il la Journée du livre ?', ['Cervantes et Shakespeare sont morts en 1616 à cette date', 'C’est l’anniversaire de Gaudí', 'C’est le jour de la fondation de Barcelone'], 0],
  ['Selon la légende, d’où vient la rose ?', ['Du sang du dragon', 'Du jardin de la princesse', 'De la lance du chevalier'], 0],
  ['La Sant Jordi est-elle un jour férié ?', ['Non', 'Oui', 'Seulement à Barcelone'], 0],
]),

L('vivienda', '🏢', 'El problema de la vivienda', 'Le problème du logement', 'B2', [
  ['Si has buscado piso en Barcelona, ya lo sabes: encontrar un alojamiento a buen precio es todo un reto. En la última década, los alquileres han subido mucho más que los sueldos, y hoy muchos jóvenes dedican más de la mitad de su salario a pagar el alquiler.',
   'Si tu as cherché un appartement à Barcelone, tu le sais déjà : trouver un logement à bon prix est un vrai défi. Au cours des dix dernières années, les loyers ont augmenté bien plus que les salaires, et aujourd’hui beaucoup de jeunes consacrent plus de la moitié de leur salaire au loyer.'],
  ['Las causas son varias. La ciudad es pequeña, está rodeada por el mar y la montaña y apenas queda espacio para construir. Además, Barcelona atrae cada año a millones de turistas y a muchos trabajadores extranjeros, lo que aumenta la demanda. Los pisos turísticos también han contribuido a reducir la oferta de viviendas para los residentes.',
   'Les causes sont multiples. La ville est petite, entourée par la mer et la montagne, et il ne reste presque plus d’espace pour construire. De plus, Barcelone attire chaque année des millions de touristes et beaucoup de travailleurs étrangers, ce qui augmente la demande. Les appartements touristiques ont aussi contribué à réduire l’offre de logements pour les habitants.'],
  ['Las autoridades han tomado medidas: se han limitado los precios del alquiler en algunas zonas y, en 2024, el ayuntamiento anunció que no renovaría las licencias de los pisos turísticos, que deberían desaparecer antes de finales de 2028. Algunos lo consideran una solución necesaria; otros creen que no bastará si no se construyen más viviendas públicas.',
   'Les autorités ont pris des mesures : les loyers ont été plafonnés dans certaines zones et, en 2024, la mairie a annoncé qu’elle ne renouvellerait pas les licences des appartements touristiques, qui devraient disparaître d’ici fin 2028. Certains y voient une solution nécessaire ; d’autres pensent que cela ne suffira pas si l’on ne construit pas davantage de logements sociaux.'],
  ['Mientras tanto, compartir piso se ha convertido en la norma, no solo para los estudiantes sino también para muchos trabajadores de treinta o cuarenta años. En España, los jóvenes se van de casa de sus padres alrededor de los treinta años, mucho más tarde que en Francia o en los países del norte de Europa.',
   'En attendant, la colocation est devenue la norme, pas seulement pour les étudiants mais aussi pour beaucoup de travailleurs de trente ou quarante ans. En Espagne, les jeunes quittent le domicile de leurs parents vers trente ans, bien plus tard qu’en France ou dans les pays du nord de l’Europe.'],
], `
el alquiler|le loyer, la location
la década|la décennie
apenas|à peine, presque pas
atraer|attirer
la oferta|l'offre
la demanda|la demande
tomar medidas|prendre des mesures
bastar|suffire
compartir piso|vivre en colocation
`, [
  ['Quelle part de leur salaire beaucoup de jeunes consacrent-ils au loyer ?', ['Plus de la moitié', 'Environ un quart', 'Un dixième'], 0],
  ['Qu’a annoncé la mairie en 2024 ?', ['La fin des licences d’appartements touristiques', 'La construction d’un nouveau port', 'La gratuité du métro'], 0],
  ['Vers quel âge les jeunes Espagnols quittent-ils leurs parents ?', ['Vers 30 ans', 'Vers 20 ans', 'Vers 18 ans'], 0],
]),

L('sant-joan', '🔥', 'La verbena de Sant Joan', 'La nuit de la Saint-Jean', 'B1', [
  ['La noche del 23 de junio, una de las más cortas del año, Cataluña celebra la verbena de Sant Joan, una de sus fiestas más populares. Es la gran fiesta del comienzo del verano, y al día siguiente, el 24, es festivo, así que nadie tiene prisa por irse a dormir.',
   'La nuit du 23 juin, l’une des plus courtes de l’année, la Catalogne fête la « verbena » de Sant Joan, l’une de ses fêtes les plus populaires. C’est la grande fête du début de l’été, et le lendemain, le 24, est férié : personne n’est donc pressé d’aller se coucher.'],
  ['Es una noche de fuego. Durante días, las tiendas venden petardos, y a partir de la tarde se oyen explosiones por toda la ciudad. En muchos pueblos y barrios se encienden hogueras, y una llama traída desde el monte Canigó, en los Pirineos, recorre Cataluña para encenderlas.',
   'C’est une nuit de feu. Pendant des jours, les magasins vendent des pétards, et dès la fin d’après-midi on entend des explosions dans toute la ville. Dans beaucoup de villages et de quartiers, on allume des feux de joie, et une flamme apportée du mont Canigou, dans les Pyrénées, parcourt la Catalogne pour les allumer.'],
  ['En Barcelona, miles de personas pasan la noche en la playa: llevan comida, bebida y música, y celebran hasta el amanecer. Algunos se bañan en el mar a medianoche, porque según la tradición trae buena suerte. Otros saltan las hogueras o escriben sus deseos en un papel y lo queman.',
   'À Barcelone, des milliers de personnes passent la nuit sur la plage : elles apportent à manger, à boire et de la musique, et font la fête jusqu’à l’aube. Certains se baignent dans la mer à minuit, car selon la tradition cela porte bonheur. D’autres sautent par-dessus les feux ou écrivent leurs vœux sur un papier qu’ils brûlent.'],
  ['No puede faltar la coca de Sant Joan, una especie de brioche plano decorado con fruta confitada y piñones, que se acompaña con cava. Un consejo si vas a la playa: ten cuidado con los petardos, vigila bien tus cosas... ¡y prepárate para no dormir!',
   'Impossible de se passer de la coca de Sant Joan, une sorte de brioche plate décorée de fruits confits et de pignons, qu’on accompagne de cava. Un conseil si tu vas à la plage : fais attention aux pétards, surveille bien tes affaires... et prépare-toi à ne pas dormir !'],
], `
la verbena|la fête populaire nocturne
el comienzo|le début
encender|allumer
la llama|la flamme
el amanecer|l'aube
el deseo|le vœu, le souhait
la fruta confitada|les fruits confits
los piñones|les pignons
`, [
  ['Quelle nuit fête-t-on la Sant Joan ?', ['Le 23 juin', 'Le 31 décembre', 'Le 23 avril'], 0],
  ['D’où vient la flamme qui allume les feux ?', ['Du mont Canigou', 'De la Sagrada Família', 'De Montserrat'], 0],
  ['Avec quoi accompagne-t-on la coca de Sant Joan ?', ['Du cava', 'Du café', 'Du vermouth'], 0],
]),

];

const READING_BY_ID = new Map(READINGS.map(r => [r.id, r]));
