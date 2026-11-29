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

L('mercados', '🍅', 'Los mercados de Barcelona', 'Les marchés de Barcelone', 'A2', [
  ['Barcelona tiene casi cuarenta mercados municipales, uno en cada barrio. Para muchos vecinos, el mercado es mucho más que un sitio para comprar: es un lugar para charlar con los vendedores, saludar a los vecinos y enterarse de las novedades del barrio.',
   'Barcelone compte presque quarante marchés municipaux, un dans chaque quartier. Pour beaucoup d’habitants, le marché est bien plus qu’un endroit où faire ses courses : c’est un lieu où l’on bavarde avec les commerçants, où l’on salue ses voisins et où l’on apprend les nouvelles du quartier.'],
  ['El más famoso es la Boqueria, en plena Rambla. Sus puestos de fruta y de zumos de colores aparecen en todas las fotos, pero hoy está llena de turistas. Si quieres comprar tranquilamente, es mejor ir a otros mercados, como el de Santa Caterina, con su techo ondulado de mil colores, o el de Sant Antoni, que los domingos por la mañana se llena de puestos de libros antiguos y cómics.',
   'Le plus célèbre est la Boqueria, en pleine Rambla. Ses étals de fruits et de jus colorés apparaissent sur toutes les photos, mais aujourd’hui il est plein de touristes. Si tu veux faire tes courses tranquillement, mieux vaut aller dans d’autres marchés, comme celui de Santa Caterina, avec son toit ondulé aux mille couleurs, ou celui de Sant Antoni, qui se remplit le dimanche matin d’étals de vieux livres et de BD.'],
  ['En el mercado, las cosas funcionan de una manera un poco diferente. Cuando llegas a un puesto con mucha gente, tienes que preguntar «¿Quién es el último?» o «¿Quién da la vez?». Así sabes después de quién te toca. Luego pides lo que quieres: «¿Me pone medio kilo de tomates, por favor?». El vendedor te preguntará «¿Algo más?» hasta que digas «Nada más, gracias».',
   'Au marché, les choses fonctionnent un peu différemment. Quand tu arrives à un étal où il y a du monde, il faut demander « Qui est le dernier ? » ou « C’est à qui après ? ». Comme ça, tu sais après qui c’est ton tour. Ensuite, tu demandes ce que tu veux : « Vous me mettez un demi-kilo de tomates, s’il vous plaît ? ». Le vendeur te demandera « Autre chose ? » jusqu’à ce que tu dises « Rien d’autre, merci ».'],
  ['Un consejo: ve por la mañana. Casi todos los mercados abren de lunes a sábado, pero muchos puestos cierran por la tarde, sobre todo los lunes. Y no te olvides de probar algo en los bares del mercado: allí se come producto fresquísimo, a menudo de pie en la barra, rodeado de vecinos que desayunan antes de hacer la compra.',
   'Un conseil : vas-y le matin. Presque tous les marchés sont ouverts du lundi au samedi, mais beaucoup d’étals ferment l’après-midi, surtout le lundi. Et n’oublie pas de goûter quelque chose dans les bars du marché : on y mange des produits ultra-frais, souvent debout au comptoir, entouré d’habitants qui prennent leur petit-déjeuner avant de faire leurs courses.'],
], `
el puesto|l'étal, le stand
charlar|bavarder
enterarse de|apprendre (une nouvelle)
el techo|le toit, le plafond
ondulado / ondulada|ondulé / ondulée
¿quién es el último?|qui est le dernier ? (pour faire la queue)
dar la vez|indiquer son tour (dans une file)
la barra|le comptoir
`, [
  ['Pourquoi éviter la Boqueria pour faire ses courses ?', ['Elle est pleine de touristes', 'Elle est fermée le samedi', 'Elle est très loin du centre'], 0],
  ['Que demande-t-on en arrivant à un étal où il y a du monde ?', ['¿Quién es el último?', '¿Cuánto cuesta?', '¿Me cobras?'], 0],
  ['Que trouve-t-on le dimanche matin au marché de Sant Antoni ?', ['De vieux livres et des BD', 'Des fleurs', 'Du poisson'], 0],
]),

L('cafe', '☕', 'Pedir un café en España', 'Commander un café en Espagne', 'A2', [
  ['En España, el café es casi una religión, pero no se pide igual que en Francia. Si pides «un café», el camarero te preguntará: «¿Solo, cortado o con leche?». El café solo es un expreso pequeño y fuerte. El cortado lleva un poco de leche, y el café con leche, mitad café y mitad leche, se sirve en una taza o en un vaso.',
   'En Espagne, le café est presque une religion, mais on ne le commande pas comme en France. Si tu demandes « un café », le serveur te demandera : « Solo, cortado ou con leche ? ». Le café solo est un expresso petit et fort. Le cortado contient un peu de lait, et le café con leche, moitié café, moitié lait, se sert dans une tasse ou dans un verre.'],
  ['Hay muchas más opciones. El café bombón, típico de Valencia, lleva leche condensada. El carajillo es un café con un chorrito de coñac o de ron. En verano se toma el café con hielo: te sirven un café solo y un vaso con hielo, y tú mismo lo echas por encima. ¡Con cuidado, que salpica!',
   'Il y a beaucoup d’autres options. Le café bombón, typique de Valence, contient du lait concentré sucré. Le carajillo est un café avec une goutte de cognac ou de rhum. En été, on prend le café con hielo : on te sert un café solo et un verre avec des glaçons, et tu le verses toi-même par-dessus. Attention, ça éclabousse !'],
  ['Los españoles también son muy precisos con la leche: puedes pedirla caliente, templada o fría, entera, desnatada o sin lactosa, y cada vez más gente la pide de avena. Y si prefieres un café más suave, pide un americano: un expreso con más agua caliente.',
   'Les Espagnols sont aussi très précis avec le lait : tu peux le demander chaud, tiède ou froid, entier, écrémé ou sans lactose, et de plus en plus de gens le demandent à l’avoine. Et si tu préfères un café plus léger, demande un americano : un expresso allongé avec de l’eau chaude.'],
  ['El café se toma a cualquier hora: por la mañana con una tostada con tomate o un cruasán, a media mañana en la pausa del trabajo y, sobre todo, después de comer. Lo normal es tomarlo de pie en la barra, en dos minutos, charlando con el camarero. Y al final, solo hay que decir: «¿Me cobras?».',
   'On boit du café à toute heure : le matin avec une tartine à la tomate ou un croissant, en milieu de matinée pendant la pause au travail et, surtout, après le déjeuner. Le plus courant, c’est de le prendre debout au comptoir, en deux minutes, en discutant avec le serveur. Et à la fin, il suffit de dire : « Je peux payer ? ».'],
], `
el café solo|l'expresso
el cortado|le café noisette
la leche condensada|le lait concentré sucré
un chorrito|un filet, une goutte
el hielo|la glace, les glaçons
salpicar|éclabousser
templado / templada|tiède
desnatado / desnatada|écrémé / écrémée
`, [
  ['Que contient un café bombón ?', ['Du lait concentré sucré', 'Du cognac', 'Des glaçons'], 0],
  ['Comment sert-on le café con hielo ?', ['Un café solo et un verre de glaçons à part', 'Un café froid déjà préparé', 'Un café avec une boule de glace'], 0],
  ['Que veut dire « templada » pour le lait ?', ['Tiède', 'Écrémé', 'Froid'], 0],
]),

L('moverse', '🚇', 'Moverse por Barcelona', 'Se déplacer à Barcelone', 'A2', [
  ['Barcelona es una ciudad compacta y bastante plana cerca del mar, así que muchos trayectos se pueden hacer andando. Para ir más lejos, el metro es la opción más práctica: tiene más de diez líneas, cada una con su número y su color, y llega a casi todos los barrios.',
   'Barcelone est une ville compacte et assez plate près de la mer, donc beaucoup de trajets peuvent se faire à pied. Pour aller plus loin, le métro est l’option la plus pratique : il compte plus de dix lignes, chacune avec son numéro et sa couleur, et il dessert presque tous les quartiers.'],
  ['El horario del metro cambia según el día: de domingo a jueves cierra a medianoche, los viernes a las dos de la madrugada y los sábados funciona toda la noche. Cuando el metro está cerrado, puedes coger los autobuses nocturnos, los «Nitbus», muchos de los cuales pasan por la plaza de Catalunya.',
   'Les horaires du métro changent selon le jour : du dimanche au jeudi, il ferme à minuit, le vendredi à deux heures du matin, et le samedi il fonctionne toute la nuit. Quand le métro est fermé, tu peux prendre les bus de nuit, les « Nitbus », dont beaucoup passent par la place de Catalogne.'],
  ['Para ahorrar, no compres billetes sencillos. La T-casual permite hacer diez viajes y sirve en el metro, el autobús, el tranvía y los trenes de cercanías dentro de la misma zona. Si vas a quedarte varios meses, la T-usual es todavía mejor: es un abono mensual con viajes ilimitados. Y con la misma tarjeta, puedes hacer transbordo durante una hora y cuarto sin pagar otro viaje.',
   'Pour économiser, n’achète pas de tickets à l’unité. La T-casual permet de faire dix trajets et elle est valable dans le métro, le bus, le tram et les trains de banlieue dans une même zone. Si tu restes plusieurs mois, la T-usual est encore mieux : c’est un abonnement mensuel avec trajets illimités. Et avec le même titre, tu peux faire des correspondances pendant une heure et quart sans payer un autre trajet.'],
  ['La bici también es muy popular: la ciudad tiene más de doscientos kilómetros de carril bici. Eso sí, ten cuidado con los patinetes, que van muy rápido, y no dejes nunca la bici sin un buen candado. Y si te pierdes, no te preocupes: pregunta «¿Qué línea tengo que coger para ir a…?». Los barceloneses suelen ayudar con mucho gusto.',
   'Le vélo est aussi très populaire : la ville compte plus de deux cents kilomètres de pistes cyclables. Attention quand même aux trottinettes, qui vont très vite, et ne laisse jamais ton vélo sans un bon antivol. Et si tu te perds, pas de panique : demande « Quelle ligne je dois prendre pour aller à… ? ». Les Barcelonais aident en général très volontiers.'],
], `
plano / plana|plat / plate
el trayecto|le trajet
la madrugada|le petit matin
el billete sencillo|le ticket à l'unité
el abono mensual|l'abonnement mensuel
hacer transbordo|changer (de ligne)
el carril bici|la piste cyclable
el candado|l'antivol, le cadenas
`, [
  ['Quel jour le métro fonctionne-t-il toute la nuit ?', ['Le samedi', 'Le vendredi', 'Le dimanche'], 0],
  ['Qu’est-ce que la T-usual ?', ['Un abonnement mensuel illimité', 'Un ticket de dix trajets', 'Un ticket de nuit'], 0],
  ['Combien de temps as-tu pour faire une correspondance ?', ['Une heure et quart', 'Trente minutes', 'Trois heures'], 0],
]),

L('tapas', '🍢', 'Ir de tapas', 'La culture des tapas', 'B1', [
  ['Ir de tapas es una de las costumbres más españolas que existen. Consiste en ir de bar en bar con amigos, tomando algo de beber y picando pequeñas raciones de comida. Más que una manera de comer, es una manera de relacionarse: se come de pie, se comparte todo y se habla mucho.',
   'Aller manger des tapas est l’une des coutumes les plus espagnoles qui soient. Ça consiste à aller de bar en bar entre amis, en buvant un verre et en grignotant de petites portions. Plus qu’une façon de manger, c’est une façon d’être ensemble : on mange debout, on partage tout et on parle beaucoup.'],
  ['Sobre el origen de la palabra hay muchas leyendas. La más conocida cuenta que, en el siglo XIII, el rey Alfonso X ordenó que en las tabernas se sirviera el vino con algo de comida, para que la gente no se emborrachara. Otra dice que se ponía una loncha de jamón o un trozo de pan encima del vaso para «taparlo» y evitar que entraran moscas. Sea cual sea la verdad, la palabra «tapa» viene del verbo «tapar».',
   'Il existe beaucoup de légendes sur l’origine du mot. La plus connue raconte qu’au XIIIᵉ siècle, le roi Alphonse X ordonna qu’on serve le vin avec un peu de nourriture dans les tavernes, pour que les gens ne s’enivrent pas. Une autre dit qu’on posait une tranche de jambon ou un morceau de pain sur le verre pour le « couvrir » et empêcher les mouches d’y entrer. Quelle que soit la vérité, le mot « tapa » vient du verbe « tapar » (couvrir).'],
  ['Las costumbres cambian según la región. En Granada o en León, con cada bebida te ponen una tapa gratis. En el País Vasco se toman pintxos, pequeñas obras de arte sobre una rebanada de pan, y al final se cuentan los palillos para saber cuánto pagar. En Barcelona, en cambio, las tapas casi nunca son gratis: se piden y se pagan aparte, como las bravas, las croquetas o las bombas de la Barceloneta.',
   'Les coutumes changent selon la région. À Grenade ou à León, avec chaque boisson, on te sert une tapa gratuite. Au Pays basque, on mange des pintxos, de petites œuvres d’art sur une tranche de pain, et à la fin on compte les cure-dents pour savoir combien payer. À Barcelone, en revanche, les tapas ne sont presque jamais gratuites : on les commande et on les paie à part, comme les bravas, les croquettes ou les « bombas » de la Barceloneta.'],
  ['Para no quedar como un guiri, sigue estos consejos: no pidas una tapa para cada uno, sino varias para el centro; no te sientes enseguida si el bar tiene barra, porque la barra es el mejor sitio; y no te sorprendas si ves servilletas en el suelo de algún bar tradicional: ¡dicen que es señal de que la comida es buena! Aunque hoy en día cada vez quedan menos bares así.',
   'Pour ne pas passer pour un touriste, suis ces conseils : ne commande pas une tapa chacun, mais plusieurs à partager au milieu ; ne t’assieds pas tout de suite si le bar a un comptoir, car le comptoir est la meilleure place ; et ne sois pas surpris si tu vois des serviettes par terre dans un bar traditionnel : on dit que c’est le signe que la cuisine est bonne ! Même si, de nos jours, il reste de moins en moins de bars comme ça.'],
], `
picar|grignoter
la ración|la portion
emborracharse|s'enivrer
la loncha|la tranche (de jambon, de fromage)
tapar|couvrir, boucher
el palillo|le cure-dent
quedar como|passer pour
la servilleta|la serviette (en papier)
`, [
  ['D’où vient le mot « tapa » ?', ['Du verbe « tapar », couvrir', 'Du nom d’un roi', 'D’un mot catalan'], 0],
  ['À Barcelone, les tapas sont en général…', ['payantes et commandées à part', 'offertes avec chaque boisson', 'comptées avec des cure-dents'], 0],
  ['Que signifient des serviettes par terre dans un bar traditionnel ?', ['Que la cuisine est bonne', 'Que le bar est mal tenu', 'Que le bar va fermer'], 0],
]),

L('navidad', '🎄', 'La Navidad en Cataluña', 'Noël en Catalogne', 'B1', [
  ['La Navidad en Cataluña tiene tradiciones que sorprenden a cualquier visitante. La más curiosa es el «tió», un tronco de madera con una cara sonriente y una manta roja. A partir del 8 de diciembre, los niños lo «alimentan» cada noche con un poco de pan o de fruta y lo tapan con la manta para que no tenga frío.',
   'Noël en Catalogne a des traditions qui surprennent n’importe quel visiteur. La plus curieuse est le « tió », une bûche de bois avec un visage souriant et une couverture rouge. À partir du 8 décembre, les enfants la « nourrissent » chaque soir avec un peu de pain ou de fruits et la couvrent avec la couverture pour qu’elle n’ait pas froid.'],
  ['El día de Nochebuena o de Navidad, los niños golpean el tió con palos mientras cantan una canción tradicional, y el tronco «caga» regalos y dulces, como turrones y caramelos. Sí, has leído bien: en catalán, la tradición se llama «fer cagar el tió». Y en los belenes catalanes hay otro personaje sorprendente: el «caganer», un campesino agachado que hace sus necesidades en un rincón.',
   'Le soir ou le jour de Noël, les enfants frappent le tió avec des bâtons en chantant une chanson traditionnelle, et la bûche « fait caca » des cadeaux et des friandises, comme du turrón et des bonbons. Oui, tu as bien lu : en catalan, la tradition s’appelle « fer cagar el tió ». Et dans les crèches catalanes, il y a un autre personnage surprenant : le « caganer », un paysan accroupi qui fait ses besoins dans un coin.'],
  ['En Cataluña, el 26 de diciembre, Sant Esteve, también es festivo. Ese día las familias vuelven a reunirse y comen canelones, que tradicionalmente se preparaban con la carne que había sobrado de la comida de Navidad. Y el 31 de diciembre, en toda España, se comen doce uvas con las doce campanadas de medianoche para tener suerte durante el año.',
   'En Catalogne, le 26 décembre, la Saint-Étienne, est aussi férié. Ce jour-là, les familles se réunissent de nouveau et mangent des cannellonis, qui étaient traditionnellement préparés avec la viande restée du repas de Noël. Et le 31 décembre, dans toute l’Espagne, on mange douze grains de raisin aux douze coups de minuit pour avoir de la chance toute l’année.'],
  ['Pero para los niños, el día más esperado llega al final: el 6 de enero, día de Reyes. La tarde del 5, los Reyes Magos desfilan por las calles en la cabalgata, tirando caramelos. Esa noche, los niños dejan sus zapatos y un poco de comida para los camellos, y por la mañana encuentran sus regalos… o carbón, si se han portado mal. Ese día se come el roscón («tortell» en catalán), un bollo en forma de corona que esconde una sorpresa: ¡a quien le toque el haba le toca pagar el roscón!',
   'Mais pour les enfants, le jour le plus attendu arrive à la fin : le 6 janvier, le jour des Rois. Le 5 au soir, les Rois mages défilent dans les rues pendant la cavalcade, en lançant des bonbons. Cette nuit-là, les enfants laissent leurs chaussures et un peu de nourriture pour les chameaux, et le matin ils trouvent leurs cadeaux… ou du charbon, s’ils n’ont pas été sages. Ce jour-là, on mange le roscón (« tortell » en catalan), une brioche en forme de couronne qui cache une surprise : celui qui tombe sur la fève doit payer le roscón !'],
], `
el tronco|la bûche, le tronc
la manta|la couverture
golpear|frapper
el belén|la crèche
agachado / agachada|accroupi / accroupie
sobrar|rester (en trop)
las campanadas|les coups (de cloche)
portarse mal|ne pas être sage
el haba|la fève
`, [
  ['Que fait le tió le jour de Noël ?', ['Il « fait caca » des cadeaux', 'Il chante une chanson', 'Il brûle dans la cheminée'], 0],
  ['Que mange-t-on le 26 décembre en Catalogne ?', ['Des cannellonis', 'Des calçots', 'Une paella'], 0],
  ['Que doit faire celui qui trouve la fève dans le roscón ?', ['Payer le roscón', 'Faire un vœu', 'Chanter une chanson'], 0],
]),

L('barca', '⚽', 'El Barça, más que un club', 'Le Barça, plus qu’un club', 'B1', [
  ['Para muchos barceloneses, el Fútbol Club Barcelona no es solo un equipo: es una parte de su identidad. Su lema lo dice todo: «Més que un club», más que un club. Fundado en 1899 por un grupo de jóvenes liderado por el suizo Joan Gamper, el Barça pertenece a sus socios, que votan para elegir al presidente.',
   'Pour beaucoup de Barcelonais, le FC Barcelone n’est pas seulement une équipe : c’est une partie de leur identité. Sa devise dit tout : « Més que un club », plus qu’un club. Fondé en 1899 par un groupe de jeunes mené par le Suisse Joan Gamper, le Barça appartient à ses socios (ses adhérents), qui votent pour élire le président.'],
  ['Durante la dictadura de Franco, cuando el uso del catalán estaba muy limitado, el estadio se convirtió en uno de los pocos lugares donde la gente podía expresar su identidad catalana. Por eso el club tiene todavía hoy un fuerte valor simbólico, y en su estadio, el Camp Nou, uno de los más grandes de Europa, se oyen gritos y canciones en catalán.',
   'Pendant la dictature de Franco, quand l’usage du catalan était très limité, le stade est devenu l’un des rares lieux où les gens pouvaient exprimer leur identité catalane. C’est pour cela que le club a encore aujourd’hui une forte valeur symbolique, et que dans son stade, le Camp Nou, l’un des plus grands d’Europe, on entend des cris et des chants en catalan.'],
  ['A los aficionados del Barça se les llama «culés». La palabra tiene un origen muy curioso: a principios del siglo XX, el antiguo campo del club era tan pequeño que muchos espectadores se sentaban encima del muro. Desde la calle, los que pasaban solo veían una fila de traseros, «culs» en catalán. Y así se quedó el nombre.',
   'On appelle les supporters du Barça les « culés ». Le mot a une origine très curieuse : au début du XXᵉ siècle, l’ancien terrain du club était si petit que beaucoup de spectateurs s’asseyaient sur le mur. Depuis la rue, les passants ne voyaient qu’une rangée de derrières, « culs » en catalan. Et le nom est resté.'],
  ['El partido más esperado de la temporada es el clásico contra el Real Madrid, una rivalidad que va mucho más allá del deporte. Esos días, la ciudad se paraliza: los bares se llenan, las calles se quedan vacías y, si el Barça gana algo importante, miles de personas lo celebran en la fuente de Canaletes, en lo alto de la Rambla. Aunque no te guste el fútbol, vale la pena vivirlo al menos una vez.',
   'Le match le plus attendu de la saison est le Clásico contre le Real Madrid, une rivalité qui va bien au-delà du sport. Ces jours-là, la ville s’arrête : les bars se remplissent, les rues se vident et, si le Barça gagne quelque chose d’important, des milliers de personnes font la fête à la fontaine de Canaletes, en haut de la Rambla. Même si tu n’aimes pas le foot, ça vaut la peine de le vivre au moins une fois.'],
], `
el lema|la devise
el socio / la socia|l'adhérent / l'adhérente
pertenecer a|appartenir à
la dictadura|la dictature
el aficionado / la aficionada|le supporter, l'amateur
el muro|le mur (d'enceinte)
el trasero|le derrière
valer la pena|valoir la peine
`, [
  ['À qui appartient le Barça ?', ['À ses socios (adhérents)', 'À un milliardaire', 'À la mairie de Barcelone'], 0],
  ['D’où vient le mot « culé » ?', ['Des spectateurs assis sur le mur, vus de dos', 'Du nom d’un joueur', 'D’un mot basque'], 0],
  ['Où les supporters fêtent-ils les grandes victoires ?', ['À la fontaine de Canaletes', 'Sur la plage', 'Devant la Sagrada Família'], 0],
]),

L('mar', '🌊', 'Barcelona mira al mar', 'Barcelone se tourne vers la mer', 'B1', [
  ['Hoy es difícil imaginar Barcelona sin sus playas, pero durante mucho tiempo la ciudad vivió de espaldas al mar. Hasta los años ochenta, gran parte de la costa estaba ocupada por fábricas, vías de tren y almacenes. El agua estaba contaminada y casi nadie pensaba en bañarse allí.',
   'Aujourd’hui, il est difficile d’imaginer Barcelone sans ses plages, mais pendant longtemps la ville a vécu le dos tourné à la mer. Jusqu’aux années quatre-vingt, une grande partie de la côte était occupée par des usines, des voies ferrées et des entrepôts. L’eau était polluée et presque personne ne pensait à s’y baigner.'],
  ['Todo cambió con los Juegos Olímpicos de 1992. Para prepararlos, la ciudad se transformó por completo: se derribaron fábricas, se construyó la Villa Olímpica, se abrieron nuevas avenidas y se crearon kilómetros de playas con arena traída de otros lugares. El antiguo barrio industrial de Poblenou se abrió al mar.',
   'Tout a changé avec les Jeux olympiques de 1992. Pour les préparer, la ville s’est complètement transformée : on a démoli des usines, construit le Village olympique, ouvert de nouvelles avenues et créé des kilomètres de plages avec du sable apporté d’ailleurs. L’ancien quartier industriel de Poblenou s’est ouvert sur la mer.'],
  ['El resultado fue un éxito: hoy Barcelona tiene más de cuatro kilómetros de playas urbanas, un paseo marítimo lleno de corredores y ciclistas, y un puerto olímpico. Muchos barceloneses van a la playa después del trabajo para darse un baño, jugar al vóley o simplemente ver cómo cae la noche.',
   'Le résultat a été un succès : aujourd’hui, Barcelone compte plus de quatre kilomètres de plages urbaines, une promenade en bord de mer pleine de coureurs et de cyclistes, et un port olympique. Beaucoup de Barcelonais vont à la plage après le travail pour se baigner, jouer au volley ou simplement regarder la nuit tomber.'],
  ['Pero el éxito también trajo problemas. En verano, las playas más céntricas se llenan de turistas, y los vecinos de la Barceloneta se quejan del ruido y de los precios. Además, el mar se lleva parte de la arena cada invierno, y el Ayuntamiento tiene que reponerla. Por eso, cada vez más barceloneses prefieren las playas del norte de la ciudad o las calas de la Costa Brava, a poco más de una hora en tren.',
   'Mais le succès a aussi apporté des problèmes. En été, les plages les plus centrales se remplissent de touristes, et les habitants de la Barceloneta se plaignent du bruit et des prix. En plus, la mer emporte une partie du sable chaque hiver, et la mairie doit en remettre. C’est pour cela que de plus en plus de Barcelonais préfèrent les plages du nord de la ville ou les criques de la Costa Brava, à un peu plus d’une heure de train.'],
], `
vivir de espaldas a|vivre le dos tourné à
la fábrica|l'usine
el almacén|l'entrepôt
derribar|démolir
traer|apporter
el corredor / la corredora|le coureur / la coureuse
quejarse de|se plaindre de
reponer|remettre, réapprovisionner
`, [
  ['Qu’est-ce qui a transformé le bord de mer de Barcelone ?', ['Les Jeux olympiques de 1992', 'L’Exposition universelle de 1888', 'Un nouveau port en 2010'], 0],
  ['D’où vient une partie du sable des plages ?', ['Il a été apporté d’ailleurs', 'Il est là depuis toujours', 'Il est fabriqué en usine'], 0],
  ['Pourquoi la mairie doit-elle remettre du sable ?', ['La mer en emporte chaque hiver', 'Les touristes en emportent', 'Il devient trop chaud'], 0],
]),

L('turismo', '🧳', 'Barcelona y el turismo', 'Barcelone et le tourisme', 'B2', [
  ['Barcelona es una de las ciudades más visitadas de Europa. Cada año llegan millones de turistas atraídos por su arquitectura, sus playas, su gastronomía y su clima. El turismo representa una parte importante de la economía local y da trabajo a miles de personas en hoteles, restaurantes, tiendas y museos.',
   'Barcelone est l’une des villes les plus visitées d’Europe. Chaque année, des millions de touristes arrivent, attirés par son architecture, ses plages, sa gastronomie et son climat. Le tourisme représente une part importante de l’économie locale et fait travailler des milliers de personnes dans les hôtels, les restaurants, les magasins et les musées.'],
  ['Sin embargo, en los últimos años ha crecido el malestar entre los vecinos. En algunos barrios, como el Gòtic o la Barceloneta, se quejan de que las calles estén saturadas, de que los comercios de toda la vida hayan sido sustituidos por tiendas de souvenirs y de que el ruido no los deje dormir. Algunos incluso se han manifestado con pancartas que decían «Tourists go home».',
   'Pourtant, ces dernières années, le malaise a grandi chez les habitants. Dans certains quartiers, comme le Gòtic ou la Barceloneta, ils se plaignent que les rues soient saturées, que les commerces de toujours aient été remplacés par des boutiques de souvenirs et que le bruit les empêche de dormir. Certains ont même manifesté avec des pancartes qui disaient « Tourists go home ».'],
  ['Uno de los problemas más graves es el de los pisos turísticos. Muchos propietarios prefieren alquilar sus pisos a turistas por días, porque ganan más que con un alquiler normal. Como consecuencia, hay menos viviendas para los vecinos y los precios suben. Para frenar esta tendencia, el Ayuntamiento anunció en 2024 que quería eliminar todas las licencias de pisos turísticos antes de 2028.',
   'L’un des problèmes les plus graves est celui des appartements touristiques. Beaucoup de propriétaires préfèrent louer leur appartement à des touristes à la nuitée, parce qu’ils gagnent plus qu’avec une location classique. En conséquence, il y a moins de logements pour les habitants et les prix augmentent. Pour freiner cette tendance, la mairie a annoncé en 2024 qu’elle voulait supprimer toutes les licences d’appartements touristiques d’ici 2028.'],
  ['El debate sigue abierto. Algunos defienden que el turismo es imprescindible para la ciudad y que el problema no son los turistas, sino la falta de regulación. Otros piden limitar el número de cruceros, subir la tasa turística o repartir mejor a los visitantes por toda Cataluña. Lo que está claro es que encontrar el equilibrio entre recibir a los visitantes y proteger la vida de los vecinos es uno de los grandes retos de la Barcelona del siglo XXI.',
   'Le débat reste ouvert. Certains soutiennent que le tourisme est indispensable à la ville et que le problème, ce ne sont pas les touristes, mais le manque de régulation. D’autres demandent de limiter le nombre de croisières, d’augmenter la taxe de séjour ou de mieux répartir les visiteurs dans toute la Catalogne. Ce qui est clair, c’est que trouver l’équilibre entre accueillir les visiteurs et protéger la vie des habitants est l’un des grands défis de la Barcelone du XXIᵉ siècle.'],
], `
el malestar|le malaise, le mécontentement
saturado / saturada|saturé / saturée
de toda la vida|de toujours
la pancarta|la pancarte
el propietario / la propietaria|le / la propriétaire
frenar|freiner
imprescindible|indispensable
el crucero|la croisière, le bateau de croisière
el reto|le défi
`, [
  ['Pourquoi beaucoup de propriétaires louent-ils aux touristes ?', ['Ils gagnent plus qu’avec une location classique', 'C’est obligatoire', 'Les touristes restent plus longtemps'], 0],
  ['Qu’a annoncé la mairie en 2024 ?', ['Supprimer les licences d’appartements touristiques d’ici 2028', 'Interdire les croisières', 'Fermer la Sagrada Família aux touristes'], 0],
  ['Selon certains, quel est le vrai problème ?', ['Le manque de régulation', 'Les habitants', 'Le climat'], 0],
]),

];

const READING_BY_ID = new Map(READINGS.map(r => [r.id, r]));
