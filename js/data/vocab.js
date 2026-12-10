'use strict';
/* ===== Vocabulaire par thèmes =====
   Une ligne = « espagnol | français | exemple (facultatif) | traduction de l'exemple »
   « a / b » côté espagnol = deux réponses acceptées ; « (x) » = partie facultative. */

/** Phrase complète (« ¿cómo te llamas? », « estoy aprendiendo español ») plutôt qu'un mot ou une courte
    expression (« el billete », « por favor ») : 3 mots ou plus, ou une question / exclamation.
    Un groupe nominal (« la tarjeta de transporte ») reste du vocabulaire, sauf avec un verbe (« el agua está helada »). */
function isPhrase(es) {
  const s = norm(es.split(ALT_SEP)[0].replace(OPTIONAL, ' '));
  const asked = /[¿?¡!]/.test(es);
  if (ARTICLES.test(s) && !asked && !es.includes(',') && !/ (es|está|están|son|hay|era|fue) /.test(` ${s} `)) return false;
  const n = s.replace(ARTICLES, '').split(' ').filter(Boolean).length;
  return n >= 3 || (n >= 2 && asked);
}

// Noms féminins qui prennent « el » au singulier (a- accentué) : el agua, el aula…
const FEM_WITH_EL = /^(agua|aula|área|arma|alma|águila|hambre|hacha|hada|ala|ancla|arpa|asa|haba)$/;
/** Genre d'un nom espagnol, d'après son article : 'm', 'f', 'm pl', 'f pl', ou plusieurs
    séparés par « / » (« el amigo / la amiga » → 'm/f'). '' si ce n'est pas un nom avec article. */
function nounGender(es) {
  const genders = new Set();
  for (const form of es.split(ALT_SEP)) {
    const m = form.trim().toLowerCase().match(/^(el|la|los|las|un|una|unos|unas) ([^\s(]+)/);
    if (!m) return '';
    const fem = /^(la|las|una|unas)$/.test(m[1]) || FEM_WITH_EL.test(m[2]);
    genders.add((fem ? 'f' : 'm') + (m[1].endsWith('s') ? ' pl' : ''));
  }
  return [...genders].join('/');
}

function V(id, icon, title, level, raw, extra = {}) {
  const lang = extra.lang || 'es';
  const words = parseRows(raw).map(([es, fr, ex, exFr]) => {
    const phrase = isPhrase(es);
    return { id: `${id}::${es}`, theme: id, es, fr, ex, exFr, lang, phrase, gender: lang === 'es' && !phrase ? nounGender(es) : '' };
  });
  return { id, icon, title, level, href: `#/vocab/${id}`, words, ...extra };
}

const VOCAB = [

V('bases', '👋', 'Salutations & politesse', 'A1', `
hola|salut / bonjour
buenos días|bonjour (le matin)|Buenos días, ¿qué tal?|Bonjour, ça va ?
buenas tardes|bonjour / bonsoir (l'après-midi)
buenas noches|bonsoir / bonne nuit
buenas|salut (familier, à toute heure)
adiós|au revoir
hasta luego|à plus tard / au revoir
hasta mañana|à demain
nos vemos|on se voit / à plus
por favor|s'il te plaît / s'il vous plaît
gracias|merci
muchas gracias|merci beaucoup
de nada|de rien
perdón|pardon
perdona|excuse-moi (pour interpeller)|Perdona, ¿dónde está el metro?|Excuse-moi, où est le métro ?
lo siento|je suis désolé(e)
sí|oui
no|non
vale|d'accord / OK|Vale, nos vemos a las ocho.|D'accord, on se voit à huit heures.
¿qué tal?|comment ça va ?
bien, ¿y tú?|bien, et toi ?
muy bien|très bien
regular|bof / comme ci comme ça
encantado / encantada|enchanté(e)
mucho gusto|enchanté (plus formel)
bienvenido / bienvenida|bienvenue
¿cómo te llamas?|comment tu t'appelles ?
me llamo...|je m'appelle...
no entiendo|je ne comprends pas
¿puedes repetir, por favor?|tu peux répéter, s'il te plaît ?
más despacio, por favor|plus lentement, s'il te plaît
¿cómo se dice ... en español?|comment dit-on ... en espagnol ?
¿hablas francés?|tu parles français ?
un momento|un instant
claro|bien sûr
¡que aproveche!|bon appétit !
¡salud!|santé ! / à tes souhaits !
`),

V('presentarse', '🙋', 'Se présenter', 'A1', `
el nombre|le prénom / le nom
el apellido|le nom de famille
¿de dónde eres?|d'où es-tu ?
soy de Francia|je viens de France
soy francés / soy francesa|je suis français(e)
vivo en Barcelona|j'habite à Barcelone
¿cuántos años tienes?|quel âge as-tu ?
tengo veinticinco años|j'ai vingt-cinco ans
¿a qué te dedicas?|qu'est-ce que tu fais dans la vie ?
soy estudiante|je suis étudiant(e)
trabajo en...|je travaille à / chez...
estudio...|j'étudie...
el idioma|la langue
hablo un poco de español|je parle un peu espagnol
estoy aprendiendo español|j'apprends l'espagnol|Estoy aprendiendo español para vivir en Barcelona.|J'apprends l'espagnol pour vivre à Barcelone.
el país|le pays
la ciudad|la ville
la nacionalidad|la nationalité
francés / francesa|français(e)
español / española|espagnol(e)
catalán / catalana|catalan(e)
inglés / inglesa|anglais(e)
alemán / alemana|allemand(e)
italiano / italiana|italien(ne)
voy a vivir aquí seis meses|je vais vivre ici six mois
llegué en enero|je suis arrivé(e) en janvier
el cumpleaños|l'anniversaire
estoy soltero / estoy soltera|je suis célibataire
tengo novio / tengo novia|j'ai un copain / une copine
mi número de teléfono es...|mon numéro de téléphone est...
el correo electrónico|l'e-mail
¿me das tu número?|tu me donnes ton numéro ?
¿tienes Instagram?|tu as Instagram ?
`),

V('numeros', '🔢', 'Nombres, prix & heure', 'A1', `
cero|zéro
uno|un
dos|deux
tres|trois
cuatro|quatre
cinco|cinq
seis|six
siete|sept
ocho|huit
nueve|neuf
diez|dix
once|onze
doce|douze
trece|treize
catorce|quatorze
quince|quinze
dieciséis|seize
veinte|vingt
veintiuno|vingt et un
treinta|trente
cuarenta|quarante
cincuenta|cinquante
sesenta|soixante
setenta|soixante-dix
ochenta|quatre-vingts
noventa|quatre-vingt-dix
cien|cent
ciento cincuenta|cent cinquante
doscientos|deux cents
quinientos|cinq cents
mil|mille
el primero / la primera|le premier / la première
la mitad|la moitié
¿cuánto cuesta?|combien ça coûte ?|¿Cuánto cuesta este café?|Combien coûte ce café ?
¿cuánto es?|c'est combien ? (au total)
son tres euros con cincuenta|ça fait trois euros cinquante
¿qué hora es?|quelle heure est-il ?
es la una|il est une heure
son las dos y media|il est deux heures et demie
son las cinco menos cuarto|il est cinq heures moins le quart
son las ocho y cuarto|il est huit heures et quart
a las nueve|à neuf heures
en punto|pile (pour l'heure)
de la mañana|du matin
de la tarde|de l'après-midi / du soir
de la noche|du soir / de la nuit
el mediodía|midi
`),

V('calendario', '📅', 'Jours, mois & moments', 'A1', `
lunes|lundi
martes|mardi
miércoles|mercredi
jueves|jeudi
viernes|vendredi
sábado|samedi
domingo|dimanche
el fin de semana|le week-end
enero|janvier
febrero|février
marzo|mars
abril|avril
mayo|mai
junio|juin
el mes|le mois
la semana|la semaine
el año|l'année
el día|le jour
hoy|aujourd'hui
mañana|demain
ayer|hier
pasado mañana|après-demain
anteayer|avant-hier
la mañana|le matin
la tarde|l'après-midi / le soir
la noche|la nuit / le soir
ahora|maintenant
luego|plus tard / ensuite
pronto|bientôt
tarde|tard
temprano|tôt
siempre|toujours
nunca|jamais
a veces|parfois
todos los días|tous les jours
la próxima semana|la semaine prochaine
el año pasado|l'année dernière
el invierno|l'hiver
la primavera|le printemps
el verano|l'été
el otoño|l'automne
¿qué día es hoy?|quel jour sommes-nous ?
`),

V('tiempo', '⏳', 'Le temps qui passe', 'A2', `
hace dos días|il y a deux jours
hace un rato|il y a un moment
dentro de una semana|dans une semaine|Me mudo dentro de una semana.|Je déménage dans une semaine.
dentro de poco|bientôt / d'ici peu
desde hace|depuis (+ durée)|Vivo aquí desde hace tres meses.|J'habite ici depuis trois mois.
¿desde cuándo?|depuis quand ?
al cabo de|au bout de|Al cabo de una hora, llegó el técnico.|Au bout d'une heure, le technicien est arrivé.
de vez en cuando|de temps en temps
a menudo|souvent
casi nunca|presque jamais
¿cada cuánto?|tous les combien ?
enseguida|tout de suite|Enseguida vuelvo.|Je reviens tout de suite.
aún|encore / toujours (= todavía)
de momento|pour l'instant
mientras tanto|pendant ce temps / en attendant
a la vez|en même temps
últimamente|ces derniers temps
a tiempo|à temps
con antelación|à l'avance|Hay que reservar con antelación.|Il faut réserver à l'avance.
cuanto antes|le plus tôt possible|Llámame cuanto antes.|Appelle-moi dès que possible.
hasta que|jusqu'à ce que
durar|durer
la madrugada|le petit matin (entre minuit et l'aube)|Volvimos a casa a las cuatro de la madrugada.|On est rentrés à quatre heures du matin.
madrugar|se lever tôt
a primera hora|à la première heure, tôt le matin
a última hora|au dernier moment / en fin de journée
a principios de|au début de
a mediados de|vers le milieu de|Llego a mediados de enero.|J'arrive vers la mi-janvier.
a finales de|à la fin de
el finde|le week-end (familier)
la quincena|la quinzaine
el siglo|le siècle
`),

V('gente', '👨‍👩‍👧', 'Les gens & la famille', 'A1', `
la familia|la famille
los padres|les parents
el padre|le père
la madre|la mère
el hermano|le frère
la hermana|la sœur
el hijo|le fils
la hija|la fille (enfant)
el abuelo|le grand-père
la abuela|la grand-mère
el tío|l'oncle (et « mec » en familier)
la tía|la tante
el primo / la prima|le cousin / la cousine
el marido|le mari
la mujer|la femme
el hombre|l'homme
el chico / la chica|le garçon / la fille (jeune)
el niño / la niña|l'enfant (garçon / fille)
el bebé|le bébé
el amigo / la amiga|l'ami(e)
el novio / la novia|le copain / la copine
el vecino / la vecina|le voisin / la voisine
la gente|les gens
alto / alta|grand(e)
bajo / baja|petit(e) (taille)
joven|jeune
mayor|âgé(e) / plus âgé(e)
guapo / guapa|beau / belle
simpático / simpática|sympathique
majo / maja|sympa (Espagne)
moreno / morena|brun(e) / bronzé(e)
rubio / rubia|blond(e)
pelirrojo / pelirroja|roux / rousse
tiene el pelo largo|il / elle a les cheveux longs
lleva gafas|il / elle porte des lunettes
`),

V('ciudad', '🏙️', 'En ville & directions', 'A1', `
la calle|la rue
la plaza|la place
la avenida|l'avenue
el barrio|le quartier|Vivo en el barrio de Gràcia.|J'habite dans le quartier de Gràcia.
el centro|le centre
el ayuntamiento|la mairie
la playa|la plage
el puerto|le port
el parque|le parc
la iglesia|l'église
el museo|le musée
el mercado|le marché
el supermercado|le supermarché
la farmacia|la pharmacie
el banco|la banque / le banc
el cajero (automático)|le distributeur de billets
la biblioteca|la bibliothèque
el edificio|l'immeuble / le bâtiment
la esquina|le coin (de rue)
el semáforo|le feu (de circulation)
el paso de cebra|le passage piéton
¿dónde está...?|où est... ?
¿está lejos?|c'est loin ?
está cerca|c'est près
a la derecha|à droite
a la izquierda|à gauche
todo recto|tout droit|Sigue todo recto y gira a la derecha.|Continue tout droit et tourne à droite.
gira / gire|tourne / tournez
cruza / cruce|traverse / traversez
al lado de|à côté de
enfrente de|en face de
detrás de|derrière
delante de|devant
al final de la calle|au bout de la rue
la primera calle a la izquierda|la première rue à gauche
a cinco minutos andando|à cinq minutes à pied
perdido / perdida|perdu(e)
`),

V('barrio', '🏘️', 'La vie de quartier', 'A2', `
la manzana (de casas)|le pâté de maisons|Mi piso está a dos manzanas de la playa.|Mon appart est à deux pâtés de maisons de la plage.
el chaflán|le pan coupé (les angles coupés des immeubles de l'Eixample)
el portal|l'entrée de l'immeuble|Te espero en el portal.|Je t'attends en bas de l'immeuble.
el telefonillo|l'interphone
el timbre|la sonnette
el buzón|la boîte aux lettres
la escalera|l'escalier
el rellano|le palier
el bajo|le rez-de-chaussée
el entresuelo|l'entresol (entre le rez-de-chaussée et le 1er)
el principal|le « principal » (l'étage noble, au-dessus de l'entresol)
primero segunda|1er étage, porte 2 (adresse à Barcelone : 1º 2ª)|Vivo en la calle Verdi, número diez, primero segunda.|J'habite au 10 rue Verdi, 1er étage, porte 2.
el estanco|le bureau de tabac (timbres, recharges…)|En el estanco venden sellos.|Au bureau de tabac, on vend des timbres.
el sello|le timbre (poste)
Correos|la Poste
el paquete|le colis
recoger un paquete|récupérer un colis
el punto de recogida|le point relais
la panadería|la boulangerie
la frutería|le primeur (fruits et légumes)
la carnicería|la boucherie
la pescadería|la poissonnerie
la ferretería|la quincaillerie
la droguería|la droguerie (produits ménagers)
la lavandería|la laverie
la tintorería|le pressing
el colmado|l'épicerie de quartier (mot catalan)
el quiosco|le kiosque à journaux
las obras|les travaux|Hay obras en mi calle desde hace un mes.|Il y a des travaux dans ma rue depuis un mois.
el vecindario|le voisinage
el bar de la esquina|le bar du coin
¿hay alguna farmacia por aquí?|il y a une pharmacie par ici ?
`),

V('transporte', '🚇', 'Transports', 'A1', `
el metro|le métro
la parada|l'arrêt
la estación|la gare / la station
el andén|le quai
la línea|la ligne|Coge la línea verde hasta Diagonal.|Prends la ligne verte jusqu'à Diagonal.
el autobús / el bus|le bus
el tren|le train
el tranvía|le tramway
el taxi|le taxi
el aeropuerto|l'aéroport
el billete|le billet / le ticket
la tarjeta de transporte|la carte de transport
la T-casual|le titre de 10 trajets (Barcelone)
la T-usual|l'abonnement mensuel (Barcelone)
el abono|l'abonnement
la bici / la bicicleta|le vélo
el patinete|la trottinette
el coche|la voiture
coger el metro|prendre le métro
bajar(se) del tren|descendre du train
subir(se) al autobús|monter dans le bus
hacer transbordo|faire une correspondance
la salida|la sortie
la entrada|l'entrée
el horario|les horaires
el retraso|le retard
llegar tarde|arriver en retard
ir andando / ir a pie|aller à pied
la próxima parada|le prochain arrêt
¿qué línea va a...?|quelle ligne va à... ?
ida y vuelta|aller-retour
solo ida|aller simple
el vuelo|le vol
la maleta|la valise
el carril bici|la piste cyclable
`),

V('piso', '🏠', 'Logement & colocation', 'A2', `
el piso|l'appartement|Busco un piso cerca de la playa.|Je cherche un appartement près de la plage.
compartir piso|être en colocation
la habitación|la chambre
el alquiler|le loyer / la location
alquilar|louer
el casero / la casera|le / la propriétaire (bailleur)
el compañero de piso / la compañera de piso|le / la colocataire
el contrato|le contrat
la fianza|la caution (dépôt de garantie)
los gastos incluidos|charges comprises
las facturas|les factures
la luz|l'électricité / la lumière
el agua caliente|l'eau chaude
la calefacción|le chauffage
el aire acondicionado|la climatisation
amueblado / amueblada|meublé(e)
exterior|côté rue (avec fenêtre sur la rue)
interior|côté cour
luminoso / luminosa|lumineux / lumineuse
el ascensor|l'ascenseur
la planta|l'étage
el ático|le dernier étage
el balcón|le balcon
la terraza|la terrasse
la llave|la clé
mudarse|déménager
la mudanza|le déménagement
la inmobiliaria|l'agence immobilière
el anuncio|l'annonce
¿está disponible?|il / elle est disponible ?
¿cuánto es al mes?|c'est combien par mois ?
¿se puede visitar?|on peut visiter ?
la comunidad|les charges de copropriété
el portero / el conserje|le gardien / le concierge
el ruido|le bruit
la humedad|l'humidité
el vecino de arriba|le voisin du dessus
está roto / está rota|c'est cassé
`),

V('casa', '🛋️', 'Dans la maison', 'A1', `
la cocina|la cuisine
el baño|la salle de bain / les toilettes
el salón|le salon
el dormitorio|la chambre (à coucher)
la cama|le lit
la mesa|la table
la silla|la chaise
el sofá|le canapé
el armario|l'armoire / le placard
la puerta|la porte
la ventana|la fenêtre
la pared|le mur
el suelo|le sol
el techo|le plafond
la nevera|le frigo
el horno|le four
el microondas|le micro-ondes
la lavadora|la machine à laver
el lavavajillas|le lave-vaisselle
la ducha|la douche
el váter|les toilettes (la cuvette)
el espejo|le miroir
la toalla|la serviette (de bain)
la sábana|le drap
la almohada|l'oreiller
el enchufe|la prise électrique
la bombilla|l'ampoule
la basura|la poubelle / les ordures
reciclar|recycler
limpiar|nettoyer
fregar los platos|faire la vaisselle
poner la lavadora|lancer une machine
tender la ropa|étendre le linge
la sartén|la poêle
la olla|la marmite / la casserole
el vaso|le verre
la taza|la tasse
el plato|l'assiette / le plat
el tenedor|la fourchette
el cuchillo|le couteau
la cuchara|la cuillère
`),

V('hogar', '🧹', 'Ménage & petits travaux', 'A2', `
barrer|balayer
la escoba|le balai
la fregona|le balai serpillière
fregar el suelo|laver le sol
pasar la aspiradora|passer l'aspirateur
quitar el polvo|faire la poussière
hacer la cama|faire le lit
planchar|repasser
la plancha|le fer à repasser
sacar la basura|sortir les poubelles
te toca|c'est ton tour|Hoy te toca sacar la basura.|Aujourd'hui, c'est à toi de sortir les poubelles.
el turno de limpieza|le planning de ménage
ordenar|ranger
recoger|ranger / débarrasser|Recoge tus cosas del salón, porfa.|Range tes affaires du salon, stp.
la secadora|le sèche-linge
el tendedero|l'étendoir
la pinza|la pince à linge
el detergente|la lessive
el suavizante|l'adoucissant
la lejía|l'eau de Javel
la bayeta|la lavette
el estropajo|l'éponge à récurer
el fregadero|l'évier
el lavabo|le lavabo (parfois aussi : les toilettes)
el grifo|le robinet
gotear|goutter / fuir|El grifo gotea toda la noche.|Le robinet goutte toute la nuit.
atascado / atascada|bouché(e)|El fregadero está atascado.|L'évier est bouché.
la cerradura|la serrure
cambiar una bombilla|changer une ampoule
el destornillador|le tournevis
el martillo|le marteau
el taladro|la perceuse
colgar un cuadro|accrocher un tableau
el fontanero / la fontanera|le plombier / la plombière
el electricista|l'électricien / l'électricienne
`),

V('comida', '🛒', 'Nourriture & courses', 'A1', `
la comida|la nourriture / le déjeuner
el desayuno|le petit-déjeuner
la cena|le dîner
desayunar|prendre le petit-déjeuner
comer|manger / déjeuner
cenar|dîner
el pan|le pain
la barra de pan|la baguette
el agua|l'eau
la leche|le lait
el café|le café
el zumo|le jus
el vino|le vin
la cerveza|la bière
la carne|la viande
el pollo|le poulet
el cerdo|le porc
la ternera|le veau / le bœuf
el pescado|le poisson
el marisco|les fruits de mer
el jamón|le jambon
el queso|le fromage
el huevo|l'œuf
el arroz|le riz
la pasta|les pâtes
la verdura|les légumes
la fruta|les fruits
la manzana|la pomme
la naranja|l'orange
el plátano|la banane
el tomate|la tomate
la patata|la pomme de terre
la cebolla|l'oignon
el ajo|l'ail
el aceite (de oliva)|l'huile (d'olive)
la sal|le sel
el azúcar|le sucre
la mantequilla|le beurre
un kilo de|un kilo de
medio kilo|un demi-kilo
una docena|une douzaine
una bolsa|un sac
la caja|la caisse / la boîte
¿me pone...?|vous me mettez... ? (pour commander)|¿Me pone medio kilo de tomates?|Vous me mettez un demi-kilo de tomates ?
¿algo más?|autre chose ?
nada más, gracias|ce sera tout, merci
fresco / fresca|frais / fraîche
vegetariano / vegetariana|végétarien(ne)
`),

V('bar', '🍷', 'Au bar & au restaurant', 'A1', `
el camarero / la camarera|le serveur / la serveuse
la carta|la carte (le menu)
el menú del día|la formule du midi
la tapa|la tapa (petite portion)
la ración|la portion (à partager)
el pincho|la petite bouchée sur pain
una caña|un demi (bière pression)|Una caña y unas bravas, por favor.|Un demi et des patatas bravas, s'il vous plaît.
un vermut|un vermouth (l'apéro typique de Barcelone)
un café con leche|un café au lait
un cortado|un café noisette
un café solo|un expresso
una botella de agua|une bouteille d'eau
el agua del grifo|l'eau du robinet
el primer plato|l'entrée
el segundo plato|le plat principal
el postre|le dessert
la cuenta|l'addition|La cuenta, por favor.|L'addition, s'il vous plaît.
la propina|le pourboire
¿tienen mesa para dos?|vous avez une table pour deux ?
para mí...|pour moi...
quería...|je voudrais...
de primero|en entrée
de segundo|en plat
¿qué me recomienda?|que me conseillez-vous ?
estoy lleno / estoy llena|je n'ai plus faim (je suis rassasié)
¡qué rico!|c'est délicieux !
las patatas bravas|pommes de terre sauce piquante
el pan con tomate|le pain frotté à la tomate
la tortilla (de patatas)|l'omelette (aux pommes de terre)
los calamares|les calamars
las croquetas|les croquettes
para llevar|à emporter
¿se puede pagar con tarjeta?|on peut payer par carte ?
invito yo|c'est moi qui invite
pagamos a medias|on partage (l'addition)
el baño / el servicio|les toilettes
`),

V('compras', '🛍️', 'Shopping & argent', 'A2', `
la tienda|le magasin
comprar|acheter
vender|vendre
pagar|payer
el dinero|l'argent
el efectivo|les espèces|¿Puedo pagar en efectivo?|Je peux payer en espèces ?
la tarjeta|la carte (bancaire)
el cambio|la monnaie / le change
el precio|le prix
caro / cara|cher / chère
barato / barata|bon marché
las rebajas|les soldes
la oferta|la promotion
el descuento|la réduction
la talla|la taille (vêtements)
el número|la pointure / le numéro
el probador|la cabine d'essayage
probarse|essayer (un vêtement)
¿puedo probármelo?|je peux l'essayer ?
me queda bien|ça me va bien
me queda grande|c'est trop grand pour moi
la ropa|les vêtements
la camiseta|le t-shirt
los pantalones|le pantalon
la falda|la jupe
el vestido|la robe
la chaqueta|la veste
el abrigo|le manteau
los zapatos|les chaussures
las zapatillas|les baskets / les chaussons
el bolso|le sac à main
el ticket|le ticket de caisse
devolver|rendre / se faire rembourser
cambiar|échanger
solo estoy mirando|je regarde seulement
abierto|ouvert
cerrado|fermé
`),

V('ropa', '👕', 'Vêtements & accessoires', 'A1', `
la camisa|la chemise
el jersey|le pull
la sudadera|le sweat
los vaqueros|le jean
los pantalones cortos|le short
el pijama|le pyjama
la ropa interior|les sous-vêtements
los calcetines|les chaussettes
las medias|les collants
las botas|les bottes
las sandalias|les sandales
las chanclas|les tongs
la bufanda|l'écharpe
los guantes|les gants
el gorro|le bonnet
la gorra|la casquette
el cinturón|la ceinture
el traje|le costume
la corbata|la cravate
el chubasquero|l'imperméable / le K-way
las gafas de sol|les lunettes de soleil
el reloj|la montre (et l'horloge)
los pendientes|les boucles d'oreilles
el collar|le collier
el anillo|la bague
ponerse|mettre (un vêtement)|Ponte el abrigo, que hace frío.|Mets ton manteau, il fait froid.
quitarse|enlever (un vêtement)
vestirse|s'habiller
de manga larga|à manches longues
de manga corta|à manches courtes
de rayas|à rayures
de cuadros|à carreaux
de algodón|en coton
de lana|en laine
¿qué me pongo?|qu'est-ce que je mets ?
ir arreglado / ir arreglada|être bien habillé(e)|Para la boda hay que ir arreglado.|Pour le mariage, il faut être bien habillé.
`),

V('trabajo', '💼', 'Études & travail', 'A2', `
el trabajo|le travail / le boulot
trabajar|travailler
la empresa|l'entreprise
la oficina|le bureau (lieu)
el jefe / la jefa|le / la chef, patron(ne)
el compañero de trabajo|le collègue
la reunión|la réunion
el sueldo|le salaire
las prácticas|le stage
el becario / la becaria|le / la stagiaire
el currículum|le CV
la entrevista|l'entretien
buscar trabajo|chercher du travail
contratar|embaucher
la universidad|l'université
la facultad|la faculté
la asignatura|la matière (cours)
la clase|le cours / la classe
el examen|l'examen
aprobar|réussir (un examen)
suspender|rater (un examen)
el profesor / la profesora|le / la professeur
el alumno / la alumna|l'élève / l'étudiant(e)
los apuntes|les notes de cours
la beca|la bourse (d'études)
el ordenador|l'ordinateur
el portátil|l'ordinateur portable
la fecha límite|la date limite
estar de vacaciones|être en vacances
teletrabajar|télétravailler
el turno|le service / le créneau horaire
estoy de Erasmus|je suis en Erasmus
¿en qué trabajas?|tu travailles dans quoi ?
`),

V('administracion', '📋', 'Démarches administratives', 'B1', `
el NIE|le numéro d'identité d'étranger (NIE)
el certificado de registro (de ciudadano de la UE)|le certificat d'enregistrement (citoyens UE)
el empadronamiento|l'inscription au registre municipal
empadronarse|s'inscrire au registre de la mairie|Tengo que empadronarme en el ayuntamiento.|Je dois m'inscrire au registre de la mairie.
el certificado de empadronamiento|le certificat de résidence
la cita previa|le rendez-vous (administratif)
pedir cita|prendre rendez-vous
el trámite|la démarche
el formulario|le formulaire
rellenar|remplir (un formulaire)
firmar|signer
la firma|la signature
el pasaporte|le passeport
el DNI|la carte d'identité (espagnole)
la fotocopia|la photocopie
la tasa|la taxe / les frais
la comisaría|le commissariat
la Seguridad Social|la Sécurité sociale
la tarjeta sanitaria europea|la carte européenne d'assurance maladie
la cuenta bancaria|le compte bancaire
abrir una cuenta|ouvrir un compte
la nómina|la fiche de paie / le salaire
la ventanilla|le guichet
hacer cola|faire la queue
el número de turno|le ticket d'attente
el plazo|le délai
caducado / caducada|expiré(e) / périmé(e)
la dirección|l'adresse
el código postal|le code postal
el justificante|le justificatif
el recibo|le reçu
¿qué documentos necesito?|de quels documents ai-je besoin ?
¿dónde tengo que firmar?|où dois-je signer ?
`),

V('salud', '🏥', 'Santé', 'A2', `
el médico / la médica|le médecin
el CAP|le centre de santé (Catalogne)
el hospital|l'hôpital
las urgencias|les urgences
la farmacia de guardia|la pharmacie de garde
la receta|l'ordonnance
el medicamento|le médicament
la pastilla|le cachet / la pastille
el jarabe|le sirop
estoy enfermo / estoy enferma|je suis malade
me duele la cabeza|j'ai mal à la tête|Me duele mucho la cabeza desde ayer.|J'ai très mal à la tête depuis hier.
me duele la garganta|j'ai mal à la gorge
me duele el estómago|j'ai mal au ventre
tengo fiebre|j'ai de la fièvre
estoy resfriado / estoy resfriada|je suis enrhumé(e)
estoy constipado / estoy constipada|je suis enrhumé(e) (faux ami !)
la tos|la toux
la gripe|la grippe
mareado / mareada|qui a la tête qui tourne / nauséeux
la alergia|l'allergie
soy alérgico a... / soy alérgica a...|je suis allergique à...
la herida|la blessure
la cabeza|la tête
la espalda|le dos
el brazo|le bras
la pierna|la jambe
la mano|la main
el pie|le pied
el ojo|l'œil
la boca|la bouche
el diente|la dent
el dentista|le dentiste
el seguro médico|l'assurance santé
¿necesito receta?|il me faut une ordonnance ?
¿cada cuántas horas?|toutes les combien d'heures ?
me encuentro mal|je ne me sens pas bien
la tirita|le pansement
`),

V('cuerpo', '🧍', 'Le corps & l’apparence', 'A2', `
el cuerpo|le corps
la cara|le visage
el pelo|les cheveux
la nariz|le nez
la oreja|l'oreille
el cuello|le cou
el hombro|l'épaule
el pecho|la poitrine
la barriga|le ventre
el dedo|le doigt
el codo|le coude
la muñeca|le poignet (et la poupée)
la rodilla|le genou
el tobillo|la cheville|Me he torcido el tobillo.|Je me suis tordu la cheville.
la uña|l'ongle
la piel|la peau
los labios|les lèvres
la ceja|le sourcil
el corazón|le cœur
delgado / delgada|mince
fuerte|fort(e), costaud
la barba|la barbe
el bigote|la moustache
calvo / calva|chauve
castaño / castaña|châtain
el pelo rizado|les cheveux bouclés
el pelo liso|les cheveux raides
los ojos azules|les yeux bleus
el tatuaje|le tatouage
parecerse a|ressembler à|Te pareces mucho a tu hermana.|Tu ressembles beaucoup à ta sœur.
¿cómo es físicamente?|il / elle est comment physiquement ?
mide un metro setenta|il / elle mesure 1,70 m
`),

V('ocio', '🎉', 'Sorties & loisirs', 'A2', `
salir|sortir
quedar|se donner rendez-vous|¿Quedamos a las nueve en la plaza?|On se retrouve à neuf heures sur la place ?
¿quedamos?|on se voit ?
la fiesta|la fête
ir de fiesta|faire la fête
la discoteca|la boîte de nuit
el concierto|le concert
la entrada|le billet (spectacle)
el cine|le cinéma
la película|le film
el teatro|le théâtre
la exposición|l'exposition
ir a la playa|aller à la plage
tomar el sol|bronzer
bañarse|se baigner
hacer deporte|faire du sport
el gimnasio|la salle de sport
correr|courir
nadar|nager
la excursión|l'excursion
la montaña|la montagne
hacer senderismo|faire de la randonnée
el partido (de fútbol)|le match (de foot)
tomar algo|boire un verre|¿Vamos a tomar algo?|On va boire un verre ?
el plan|le plan / le programme
¿qué haces esta noche?|tu fais quoi ce soir ?
me apetece...|j'ai envie de...
¿te apetece venir?|ça te dit de venir ?
no puedo, tengo planes|je ne peux pas, j'ai des projets
¡qué buena idea!|quelle bonne idée !
¿te apuntas?|tu viens avec nous ? / tu en es ?
el intercambio de idiomas|l'échange linguistique
la fiesta mayor|la fête de quartier (Catalogne)
la sobremesa|le moment de discussion après le repas
`),

V('deporte', '⚽', 'Sport & forme', 'A2', `
el fútbol|le football
el equipo|l'équipe
el jugador / la jugadora|le joueur / la joueuse
el entrenador / la entrenadora|l'entraîneur / l'entraîneuse
el balón|le ballon
marcar un gol|marquer un but
empatar|faire match nul
el resultado|le score, le résultat
¿cómo van?|où en est le score ?
el estadio|le stade
la afición|les supporters (et la passion)
ser del Barça|être pour le Barça|¿Eres del Barça o del Espanyol?|Tu es pour le Barça ou pour l'Espanyol ?
culé|supporter du Barça
apuntarse al gimnasio|s'inscrire à la salle de sport
la cuota|l'abonnement, la cotisation
la clase de yoga|le cours de yoga
entrenar|s'entraîner
estirar|s'étirer
estar en forma|être en forme (physiquement)
ponerse en forma|se remettre en forme
las agujetas|les courbatures|Tengo agujetas por todo el cuerpo.|J'ai des courbatures partout.
sudar|transpirer
la piscina|la piscine
el polideportivo|le centre sportif
el vestuario|le vestiaire
el pádel|le padel (sport de raquette, très populaire en Espagne)
el baloncesto|le basket
la carrera|la course (et aussi : les études supérieures)
montar en bici|faire du vélo
hacer surf|faire du surf
escalar|faire de l'escalade
las zapatillas de deporte|les baskets, les chaussures de sport
`),

V('playa', '🏖️', 'Plage & mer', 'A2', `
la arena|le sable
la ola|la vague
la orilla|le bord de l'eau
el paseo marítimo|la promenade du bord de mer
la sombrilla|le parasol
la tumbona|le transat
el socorrista / la socorrista|le sauveteur / la sauveteuse
la bandera roja|le drapeau rouge (baignade interdite)
la medusa|la méduse|Cuidado, hoy hay medusas.|Attention, aujourd'hui il y a des méduses.
la marea|la marée
la roca|le rocher
el barco|le bateau
el velero|le voilier
el puerto deportivo|le port de plaisance
bucear|plonger (avec masque et tuba)
las gafas de bucear|le masque de plongée
la tabla de surf|la planche de surf
darse un chapuzón|piquer une tête|¿Nos damos un chapuzón?|On pique une tête ?
ponerse moreno / ponerse morena|bronzer
me he quemado|j'ai pris un coup de soleil
el agua está buenísima|l'eau est super bonne
el agua está helada|l'eau est glacée
la puesta de sol|le coucher de soleil
el amanecer|le lever du soleil
la nevera portátil|la glacière
el bocadillo|le sandwich (dans une baguette)|Llevamos unos bocadillos a la playa.|On emporte des sandwichs à la plage.
el vendedor ambulante|le vendeur ambulant
el castillo de arena|le château de sable
`),

V('naturaleza', '🌿', 'Nature & animaux', 'A2', `
la naturaleza|la nature
el paisaje|le paysage
el árbol|l'arbre
la flor|la fleur
la hoja|la feuille
la hierba|l'herbe
el bosque|la forêt
el río|la rivière, le fleuve
el lago|le lac
la isla|l'île
la colina|la colline
el valle|la vallée
la cueva|la grotte
la piedra|la pierre
el campo|la campagne (et le terrain de sport)|Este finde nos vamos al campo.|Ce week-end, on part à la campagne.
la tierra|la terre
el parque natural|le parc naturel
el pájaro|l'oiseau
la gaviota|la mouette
la paloma|le pigeon (et la colombe)
la cotorra|la perruche (il y en a partout dans les parcs de Barcelone)
el jabalí|le sanglier (ils descendent de Collserola jusqu'en ville !)
el perro|le chien
el gato|le chat
la mascota|l'animal de compagnie
sacar al perro|sortir le chien|Saco al perro dos veces al día.|Je sors le chien deux fois par jour.
el caballo|le cheval
la vaca|la vache
el pez|le poisson (vivant ; dans l'assiette : el pescado)
el mosquito|le moustique
la cucaracha|le cafard
`),

V('clima', '☀️', 'La météo', 'A1', `
el tiempo|le temps (météo)
¿qué tiempo hace?|quel temps fait-il ?
hace sol|il fait soleil
hace calor|il fait chaud
hace frío|il fait froid
hace viento|il y a du vent
hace buen tiempo|il fait beau
hace mal tiempo|il fait mauvais
llueve|il pleut
está lloviendo|il est en train de pleuvoir
la lluvia|la pluie
nieva|il neige
está nublado|c'est nuageux
hay mucha humedad|c'est très humide
el paraguas|le parapluie
la tormenta|l'orage
la temperatura|la température
estamos a veinte grados|il fait vingt degrés
el pronóstico|les prévisions
el bochorno|la chaleur étouffante
la ola de calor|la canicule
el cielo|le ciel
la nube|le nuage
el sol|le soleil
el mar|la mer
la crema solar|la crème solaire
`),

V('emociones', '😊', 'Sentiments & caractère', 'A2', `
contento / contenta|content(e)
feliz|heureux / heureuse
triste|triste
cansado / cansada|fatigué(e)
nervioso / nerviosa|nerveux / nerveuse
enfadado / enfadada|fâché(e) / en colère
preocupado / preocupada|inquiet / inquiète
aburrido / aburrida|qui s'ennuie / ennuyeux
estresado / estresada|stressé(e)
tranquilo / tranquila|calme / tranquille
sorprendido / sorprendida|surpris(e)
tengo miedo|j'ai peur
tengo ganas de...|j'ai envie de...|Tengo muchas ganas de ir a Barcelona.|J'ai très envie d'aller à Barcelone.
echo de menos...|... me manque|Echo de menos a mi familia.|Ma famille me manque.
me da vergüenza|j'ai honte / je suis gêné(e)
me hace ilusión|ça me fait plaisir / j'ai hâte
me encanta|j'adore
odio...|je déteste...
estar de buen humor|être de bonne humeur
estar de mal humor|être de mauvaise humeur
divertido / divertida|drôle / amusant(e)
tímido / tímida|timide
gracioso / graciosa|drôle
pesado / pesada|lourd(e) / casse-pieds
¡qué pena!|quel dommage !
¡qué bien!|super !
¡qué rollo!|quelle barbe !
me da igual|ça m'est égal
`),

V('verbos', '⚡', 'Verbes essentiels', 'A1', `
ser|être (identité, caractéristique)
estar|être (état, lieu)
tener|avoir
haber (hay)|avoir (il y a)
hacer|faire
ir|aller
venir|venir
poder|pouvoir
querer|vouloir / aimer (quelqu'un)
saber|savoir
conocer|connaître
decir|dire
hablar|parler
ver|voir
mirar|regarder
escuchar|écouter
oír|entendre
dar|donner
poner|mettre
salir|sortir / partir
llegar|arriver
volver|revenir / rentrer
quedarse|rester
llevar|porter / emmener
traer|apporter
coger|prendre
tomar|prendre (boire, manger)
dejar|laisser / prêter
buscar|chercher
encontrar|trouver
necesitar|avoir besoin de
pensar|penser
creer|croire
entender|comprendre
empezar|commencer
terminar|finir
abrir|ouvrir
cerrar|fermer
esperar|attendre / espérer
ayudar|aider
preguntar|demander (poser une question)
pedir|demander (quelque chose) / commander
contestar|répondre
leer|lire
escribir|écrire
aprender|apprendre
enseñar|enseigner / montrer
vivir|vivre / habiter
dormir|dormir
levantarse|se lever
ducharse|se doucher
acostarse|se coucher
jugar|jouer
gustar|plaire
olvidar|oublier
recordar|se souvenir
usar|utiliser
cambiar|changer
perder|perdre
ganar|gagner
`),

V('verbos2', '🧩', 'Encore plus de verbes utiles', 'A2', `
aprovechar|profiter de|Aprovecha el buen tiempo para ir a la playa.|Profite du beau temps pour aller à la plage.
apetecer|avoir envie (me apetece = ça me dit)
soler|avoir l'habitude de|Suelo cenar a las nueve.|D'habitude, je dîne à neuf heures.
tardar|mettre (du temps)|¿Cuánto tardas en llegar?|Tu mets combien de temps pour arriver ?
hacer falta|falloir, être nécessaire|No hace falta reservar.|Pas besoin de réserver.
faltar|manquer|Falta sal.|Il manque du sel.
sobrar|rester, être en trop|Ha sobrado mucha comida.|Il reste beaucoup de nourriture.
importar|importer, déranger|¿Te importa cerrar la ventana?|Ça te dérange de fermer la fenêtre ?
molestar|déranger, gêner
doler|faire mal
parecer|sembler
darse cuenta (de)|se rendre compte (de)|No me di cuenta de la hora.|Je ne me suis pas rendu compte de l'heure.
acordarse (de)|se souvenir (de)
equivocarse|se tromper
apañarse|se débrouiller
arreglar|réparer, arranger
conseguir|réussir à, obtenir
intentar|essayer de
probar|goûter, essayer
elegir|choisir
decidir|décider
enterarse (de)|apprendre (une nouvelle), piger|¿Te has enterado de la noticia?|Tu es au courant de la nouvelle ?
quejarse (de)|se plaindre (de)
preocuparse (por)|s'inquiéter (pour)
compartir|partager
prestar|prêter
gastar|dépenser
ahorrar|économiser
cobrar|encaisser, toucher (un salaire)
mejorar|améliorer, s'améliorer
echar|jeter, verser, mettre
caber|tenir, rentrer (dans)|No cabe en la maleta.|Ça ne rentre pas dans la valise.
dejar de|arrêter de|He dejado de fumar.|J'ai arrêté de fumer.
volver a|refaire, re-…|Vuelve a llamar mañana.|Rappelle demain.
acabar de|venir de|Acabo de llegar.|Je viens d'arriver.
cumplir años|fêter son anniversaire|Mañana cumplo treinta años.|Demain, j'ai trente ans.
`),

V('adjetivos', '🎨', 'Adjectifs & couleurs', 'A1', `
grande|grand(e)
pequeño / pequeña|petit(e)
bueno / buena|bon(ne)
malo / mala|mauvais(e)
nuevo / nueva|nouveau / neuve
viejo / vieja|vieux / vieille
bonito / bonita|joli(e)
feo / fea|laid(e)
fácil|facile
difícil|difficile
rápido / rápida|rapide
lento / lenta|lent(e)
caliente|chaud(e) (objet, plat)
frío / fría|froid(e)
limpio / limpia|propre
sucio / sucia|sale
lleno / llena|plein(e)
vacío / vacía|vide
largo / larga|long(ue)
corto / corta|court(e)
mismo / misma|même
otro / otra|autre
importante|important(e)
interesante|intéressant(e)
increíble|incroyable
raro / rara|bizarre
listo / lista|intelligent(e) / prêt(e)
ocupado / ocupada|occupé(e)
libre|libre
mejor|meilleur / mieux
peor|pire
último / última|dernier / dernière
rojo / roja|rouge
azul|bleu(e)
verde|vert(e)
amarillo / amarilla|jaune
negro / negra|noir(e)
blanco / blanca|blanc(he)
gris|gris(e)
marrón|marron
`),

V('conectores', '🔗', 'Mots de liaison & tics de langage', 'A2', `
y|et
o|ou
pero|mais
porque|parce que
¿por qué?|pourquoi ?
entonces|alors / donc
también|aussi
tampoco|non plus
además|en plus
sin embargo|cependant
aunque|bien que / même si
cuando|quand
mientras|pendant que
después|après / ensuite
antes|avant
por eso|c'est pour ça
o sea|c'est-à-dire / bref
es decir|c'est-à-dire
bueno...|bon... / eh bien...
pues|eh bien / alors
a ver|voyons / bon
de hecho|en fait
en realidad|en réalité
por cierto|au fait
al final|finalement
por fin|enfin (soulagement)
de repente|soudain
por ejemplo|par exemple
más o menos|plus ou moins
quizás|peut-être
creo que sí|je crois que oui
creo que no|je crois que non
¿verdad?|n'est-ce pas ?
depende|ça dépend
tienes razón|tu as raison
estoy de acuerdo|je suis d'accord
ya|déjà / ça y est / je vois
todavía|encore / toujours
todavía no|pas encore
casi|presque
sobre todo|surtout
`),

V('coloquial', '😎', 'Espagnol familier d’Espagne', 'B1', `
tío / tía|mec / meuf (familier)
¡qué guay!|trop bien !
mola|c'est cool / ça déchire|¡Cómo mola tu chaqueta!|Elle est trop cool ta veste !
flipar|halluciner / adorer
¡flipo!|j'hallucine !
currar|bosser
el curro|le boulot
la pasta|le fric (et les pâtes)
la peña|les gens / la bande
el colega|le pote
¡qué fuerte!|c'est dingue !
¡vaya!|ça alors ! / mince !
¡madre mía!|oh là là !
¡venga!|allez ! / vas-y !
¡anda!|ça alors !
¡ostras!|mince ! / la vache !
estar hecho polvo|être crevé
ser un rollo|être barbant
ponerse las pilas|se bouger / s'y mettre
buen rollo|bonne ambiance / bonnes ondes
me da palo|j'ai la flemme / ça me gêne
guiri|touriste étranger
cutre|minable / cheap
chulo / chula|stylé / frimeur
pillar|attraper / piger
¿lo pillas?|tu piges ?
mogollón|un paquet / plein
un montón|beaucoup / plein
a tope|à fond
ni idea|aucune idée
¡ni de coña!|pas question ! (familier)
no pasa nada|c'est pas grave
¿qué pasa?|quoi de neuf ? / qu'est-ce qui se passe ?
¡qué morro!|quel culot !
tener resaca|avoir la gueule de bois
un planazo|un super plan
`),

V('fauxamis', '⚠️', 'Faux amis français-espagnol', 'A2', `
embarazada|enceinte (≠ embarrassée)
constipado / constipada|enrhumé(e) (≠ constipé)
el éxito|le succès (≠ sortie)
la salida|la sortie (≠ saleté)
largo / larga|long(ue) (≠ large)
ancho / ancha|large
la firma|la signature (≠ firme)
el vaso|le verre (≠ vase)
la copa|le verre à pied / le verre d'alcool
el suceso|le fait divers (≠ succès)
la tienda|le magasin / la tente
la boda|le mariage (cérémonie)
el despacho|le bureau (pièce)
quitar|enlever (≠ quitter)
dejar|laisser / quitter (quelqu'un)
contestar|répondre (≠ contester)
la discusión|la dispute / le débat
el sitio|l'endroit / la place
la gamba|la crevette (≠ jambe)
la pierna|la jambe
el rato|le moment (≠ raté)
el aceite|l'huile (≠ acide)
ensuciar|salir (rendre sale)
el oso|l'ours (≠ os)
el hueso|l'os
el burro|l'âne (≠ beurre)
el nombre|le prénom / le nom (≠ nombre)
el número|le nombre / le numéro
la ropa|les vêtements (≠ robe)
el vestido|la robe
la habitación|la chambre (≠ habitation)
la vivienda|le logement
el bufete|le cabinet d'avocat (≠ buffet)
la mesa|la table (≠ messe)
el cuarto|la pièce / le quart
`),

V('tecnologia', '📱', 'Téléphone & internet', 'A2', `
el móvil|le portable (téléphone)
el cargador|le chargeur
la batería|la batterie
cargar el móvil|charger son téléphone
me he quedado sin batería|je n'ai plus de batterie
el wifi|le wifi
la contraseña|le mot de passe|¿Cuál es la contraseña del wifi?|Quel est le mot de passe du wifi ?
los datos (móviles)|les données mobiles
la tarjeta SIM|la carte SIM
la tarifa|le forfait
llamar|appeler
la llamada|l'appel
el mensaje|le message
mandar un mensaje|envoyer un message
el audio|le message vocal
descargar|télécharger
la aplicación / la app|l'application
la pantalla|l'écran
el enlace|le lien
la cobertura|le réseau (couverture)
no tengo cobertura|je n'ai pas de réseau
la foto|la photo
hacer una foto|prendre une photo
el teclado|le clavier
el ratón|la souris
la impresora|l'imprimante
el usuario|l'identifiant / l'utilisateur
iniciar sesión|se connecter
las redes sociales|les réseaux sociaux
¿te mando la ubicación?|je t'envoie la localisation ?
`),

V('emergencias', '🚨', 'Urgences & sécurité', 'A2', `
¡socorro!|au secours !
¡ayuda!|à l'aide !
¡cuidado!|attention !
¡al ladrón!|au voleur !
llame a la policía|appelez la police
llame a una ambulancia|appelez une ambulance
el uno uno dos|le 112 (numéro d'urgence européen)
la policía|la police
los Mossos (d'Esquadra)|la police de Catalogne
la denuncia|la plainte
poner una denuncia|porter plainte
me han robado|on m'a volé|Me han robado el móvil en el metro.|On m'a volé mon portable dans le métro.
el carterista|le pickpocket
la cartera|le portefeuille
he perdido...|j'ai perdu...
el accidente|l'accident
el incendio|l'incendie
los bomberos|les pompiers
estoy herido / estoy herida|je suis blessé(e)
es urgente|c'est urgent
el consulado|le consulat
la embajada|l'ambassade
¡fuego!|au feu !
¿estás bien?|ça va ? (tu vas bien ?)
estoy bien|je vais bien
necesito un médico|j'ai besoin d'un médecin
déjame en paz|laisse-moi tranquille
la salida de emergencia|la sortie de secours
la mochila|le sac à dos
`),

V('catalan', '🟨', 'Catalan de survie', 'A1', `
bon dia|bonjour (esp. buenos días)
bona tarda|bon après-midi (esp. buenas tardes)
bona nit|bonne nuit / bonsoir (esp. buenas noches)
adéu|au revoir (esp. adiós)
fins després|à plus tard (esp. hasta luego)
si us plau|s'il vous plaît (esp. por favor)
gràcies|merci (esp. gracias)
moltes gràcies|merci beaucoup
de res|de rien (esp. de nada)
perdó|pardon (esp. perdón)
d'acord|d'accord (esp. vale)
com estàs?|comment vas-tu ? (esp. ¿cómo estás?)
molt bé|très bien (esp. muy bien)
no ho entenc|je ne comprends pas (esp. no lo entiendo)
parles castellà?|tu parles espagnol ? (esp. ¿hablas castellano?)
em dic...|je m'appelle... (esp. me llamo...)
carrer|rue (esp. calle)
plaça|place (esp. plaza)
platja|plage (esp. playa)
sortida|sortie (esp. salida)
entrada|entrée (esp. entrada)
obert|ouvert (esp. abierto)
tancat|fermé (esp. cerrado)
ajuntament|mairie (esp. ayuntamiento)
estació|gare / station (esp. estación)
avinguda|avenue (esp. avenida)
pa amb tomàquet|pain à la tomate (esp. pan con tomate)
aigua|eau (esp. agua)
cervesa|bière (esp. cerveza)
el compte, si us plau|l'addition, s'il vous plaît (esp. la cuenta, por favor)
quant val?|combien ça coûte ? (esp. ¿cuánto cuesta?)
dilluns|lundi (esp. lunes)
dissabte|samedi (esp. sábado)
diumenge|dimanche (esp. domingo)
avui|aujourd'hui (esp. hoy)
demà|demain (esp. mañana)
bon profit|bon appétit (esp. que aproveche)
Bon Nadal|Joyeux Noël (esp. Feliz Navidad)
`, {
  lang: 'ca',
  note: "À Barcelone, panneaux, menus et annonces du métro sont souvent en catalan. Pas besoin de le parler : le reconnaître suffit, et un « Bon dia ! » fait toujours plaisir. (Prononciation catalane seulement si ton appareil a une voix catalane.)",
}),

/* ---------- Pour continuer à progresser sur place ---------- */

V('opinion', '💭', 'Donner son avis & débattre', 'B1', `
en mi opinión|à mon avis|En mi opinión, el metro es la mejor opción.|À mon avis, le métro est la meilleure option.
desde mi punto de vista|de mon point de vue
me parece que...|il me semble que...|Me parece que va a llover.|J'ai l'impression qu'il va pleuvoir.
¿qué te parece?|qu'est-ce que tu en penses ?|¿Qué te parece el piso?|Qu'est-ce que tu penses de l'appartement ?
estoy de acuerdo|je suis d'accord
no estoy de acuerdo|je ne suis pas d'accord
tienes razón|tu as raison
te equivocas|tu te trompes
depende|ça dépend
por un lado... por otro lado|d'un côté... de l'autre
sin embargo|cependant|Es caro; sin embargo, merece la pena.|C'est cher ; cependant, ça vaut le coup.
en cambio|en revanche
además|en plus / de plus
por lo tanto|donc / par conséquent
es decir|c'est-à-dire
a lo mejor|peut-être|A lo mejor vengo más tarde.|Je viendrai peut-être plus tard.
estar a favor de|être pour
estar en contra de|être contre
merecer la pena|valoir la peine|Merece la pena visitar Girona.|Ça vaut la peine de visiter Gérone.
la ventaja|l'avantage
el inconveniente|l'inconvénient
convencer|convaincre
discutir|discuter / se disputer|Discutimos de política toda la noche.|On a discuté politique toute la nuit.
ni de broma|pas question / même pas en rêve
lo siento, pero...|désolé, mais...
en realidad|en fait|En realidad, no es tan caro.|En fait, ce n'est pas si cher.
la verdad es que...|à vrai dire...
o sea|enfin / bref (familier)
`),

V('fiestas', '🎆', 'Fêtes & traditions', 'A2', `
el día festivo|le jour férié
el puente|le pont (long week-end)|Este puente nos vamos a la montaña.|Pour ce pont, on part à la montagne.
los Reyes Magos|les Rois mages (6 janvier, jour des cadeaux)
la cabalgata|le défilé (des Rois mages)
el roscón de Reyes|la galette des rois espagnole (brioche en couronne)
el Carnaval|le carnaval
disfrazarse|se déguiser|Nos disfrazamos de piratas.|On s'est déguisés en pirates.
el disfraz|le déguisement
la Semana Santa|la semaine sainte (Pâques)
la mona de Pascua|le gâteau de Pâques catalan (offert par le parrain)
Sant Jordi|la Saint-Georges (23 avril : roses et livres)
la rosa|la rose
la verbena de Sant Joan|la nuit de la Saint-Jean (23 juin)
la hoguera|le feu de joie
los petardos|les pétards
los fuegos artificiales|le feu d'artifice
la coca|la coca (galette sucrée catalane)
los castells|les tours humaines catalanes
la calçotada|le repas de calçots (oignons grillés)
la sardana|la sardane (danse catalane)
los gigantes|les géants (figures des défilés)
el desfile|le défilé
celebrar|fêter / célébrer|¿Cómo celebráis la Nochevieja?|Comment vous fêtez le réveillon ?
la Nochevieja|le réveillon du Nouvel An
las uvas|les raisins (12 grains à minuit le 31 décembre)
brindar|trinquer|¡Brindemos por Barcelona!|Trinquons à Barcelone !
¡felicidades!|félicitations ! / bonne fête !
¡feliz cumpleaños!|joyeux anniversaire !
`),

V('escapadas', '🎒', 'Escapades & voyages', 'A2', `
la escapada|l'escapade / le petit voyage|Hacemos una escapada a Girona.|On fait une escapade à Gérone.
el tren de cercanías|le train de banlieue (Rodalies en Catalogne)
el AVE|le TGV espagnol
la estación de autobuses|la gare routière
hacer la maleta|faire sa valise
la mochila|le sac à dos
el alojamiento|le logement (en voyage)
el albergue|l'auberge de jeunesse
reservar|réserver|He reservado dos noches en un hostal.|J'ai réservé deux nuits dans un hostal.
el hostal|le petit hôtel bon marché
la habitación doble|la chambre double
alquilar un coche|louer une voiture
el carné de conducir|le permis de conduire
la autopista|l'autoroute
el peaje|le péage
la gasolinera|la station-service
el pueblo|le village|Es un pueblo precioso cerca de la costa.|C'est un village magnifique près de la côte.
la costa|la côte
la cala|la crique
el mirador|le point de vue (belvédère)
la ruta|l'itinéraire / le parcours
el casco antiguo|la vieille ville
perder el tren|rater le train|Corre, ¡que perdemos el tren!|Cours, on va rater le train !
la consigna|la consigne (à bagages)
la temporada alta|la haute saison
el bañador|le maillot de bain
la toalla|la serviette
la crema solar|la crème solaire
el chiringuito|la buvette de plage
¿a qué hora sale el próximo tren?|à quelle heure part le prochain train ?
`),

V('relaciones', '💞', 'Amitié & relations', 'B1', `
hacer amigos|se faire des amis|Es fácil hacer amigos en un intercambio.|C'est facile de se faire des amis dans un échange linguistique.
llevarse bien con|bien s'entendre avec|Me llevo muy bien con mis compañeros de piso.|Je m'entends très bien avec mes colocataires.
caer bien|plaire (une personne)|Tu amiga me cae muy bien.|Ta copine, je l'aime bien.
caer mal|ne pas plaire (une personne)
la amistad|l'amitié
el novio / la novia|le copain / la copine (en couple)
la pareja|le couple / le ou la partenaire
salir con alguien|sortir avec quelqu'un|Lleva un mes saliendo con un chico de Sevilla.|Ça fait un mois qu'elle sort avec un garçon de Séville.
ligar|draguer (familier)
el ligue|le flirt / la conquête
enamorarse de|tomber amoureux de
la cita|le rendez-vous (amoureux)
confiar en|faire confiance à
contar con alguien|compter sur quelqu'un|Puedes contar conmigo.|Tu peux compter sur moi.
pelearse|se disputer
hacer las paces|se réconcilier
romper con|rompre avec
el corazón roto|le cœur brisé
dar un abrazo|serrer dans ses bras
dar dos besos|faire la bise (deux bises en Espagne)|En España se dan dos besos.|En Espagne, on fait deux bises.
presentar a alguien|présenter quelqu'un|Te presento a mi compañera de piso.|Je te présente ma colocataire.
el vecino / la vecina|le voisin / la voisine
majo / maja|sympa
cotilla|commère / curieux
el cotilleo|les potins
tener celos|être jaloux
`),

V('expresiones', '🎭', 'Expressions idiomatiques', 'B2', `
estar en las nubes|être dans la lune
tomar el pelo|faire marcher quelqu'un|¿Me estás tomando el pelo?|Tu te moques de moi ?
ser pan comido|être du gâteau (très facile)|El examen fue pan comido.|L'examen, c'était du gâteau.
costar un ojo de la cara|coûter les yeux de la tête|Los pisos del centro cuestan un ojo de la cara.|Les appartements du centre coûtent les yeux de la tête.
meter la pata|faire une gaffe|Metí la pata con su novia.|J'ai fait une gaffe avec sa copine.
no tener pelos en la lengua|ne pas mâcher ses mots
estar como una cabra|être complètement fou
ponerse las pilas|s'y mettre sérieusement|Tengo que ponerme las pilas con el español.|Je dois m'y mettre sérieusement avec l'espagnol.
dar la lata|casser les pieds
echar una mano|donner un coup de main
estar hecho polvo|être crevé|Después del viaje estoy hecho polvo.|Après le voyage, je suis crevé.
tirar la casa por la ventana|jeter l'argent par les fenêtres
ser uña y carne|être inséparables
tener mala leche|avoir un sale caractère
hablar por los codos|être un moulin à paroles
quedarse de piedra|rester sans voix
ir al grano|aller droit au but
no pegar ojo|ne pas fermer l'œil|No he pegado ojo en toda la noche.|Je n'ai pas fermé l'œil de la nuit.
estar hasta las narices|en avoir ras le bol
ser la leche|être génial (familier)
más vale tarde que nunca|mieux vaut tard que jamais
en un abrir y cerrar de ojos|en un clin d'œil
dar en el clavo|mettre dans le mille
estar en el quinto pino|être au bout du monde (très loin)|Su piso está en el quinto pino.|Son appart est au bout du monde.
llover a cántaros|pleuvoir des cordes
ser un rollo|être barbant
no hay mal que por bien no venga|à quelque chose malheur est bon
`),

V('actualidad', '📰', 'Actualité & société', 'B2', `
las noticias|les informations / les nouvelles
el periódico|le journal|Leo el periódico en el móvil.|Je lis le journal sur mon portable.
el titular|le gros titre
la prensa|la presse
el gobierno|le gouvernement
el alcalde / la alcaldesa|le maire / la maire
las elecciones|les élections
votar|voter
el partido político|le parti politique
la manifestación|la manifestation|Hay una manifestación en el centro.|Il y a une manifestation dans le centre.
la huelga|la grève|Mañana hay huelga de metro.|Demain, il y a grève du métro.
el paro|le chômage
la crisis|la crise
la vivienda|le logement
la subida de precios|la hausse des prix
el medio ambiente|l'environnement
el cambio climático|le changement climatique
la sequía|la sécheresse|Cataluña ha sufrido una gran sequía.|La Catalogne a connu une grande sécheresse.
el turismo masivo|le tourisme de masse
la independencia|l'indépendance
la ley|la loi
los impuestos|les impôts
la encuesta|le sondage
la igualdad|l'égalité
el reto|le défi
debatir|débattre
según|selon|Según el periódico, mañana hay huelga.|D'après le journal, demain il y a grève.
`),

V('cocina', '🥘', 'Cuisine & recettes', 'A2', `
cocinar|cuisiner
la receta|la recette|¿Me pasas la receta de la tortilla?|Tu me donnes la recette de la tortilla ?
los ingredientes|les ingrédients
pelar|éplucher
cortar|couper|Corta la cebolla en trozos pequeños.|Coupe l'oignon en petits morceaux.
picar|hacher (et grignoter)
freír|frire / faire revenir
hervir|bouillir
asar|rôtir / griller
al horno|au four
a la plancha|grillé (à la plancha)
la sartén|la poêle
la olla|la marmite
el cazo|la casserole
el fuego|le feu
mezclar|mélanger
batir|battre (des œufs)|Bate los huevos con un poco de sal.|Bats les œufs avec un peu de sel.
añadir|ajouter
la pimienta|le poivre
una pizca de|une pincée de
el sofrito|la base d'oignon, tomate et ail revenus
la tortilla de patatas|l'omelette aux pommes de terre
la paella|la paella
estar en su punto|être cuit à point
quemarse|brûler (un plat)|¡Se está quemando el arroz!|Le riz est en train de brûler !
fregar los platos|faire la vaisselle
¡qué rico!|que c'est bon !
`),

V('oficina', '🖥️', 'Au travail : réunions & e-mails', 'B1', `
el correo electrónico|l'e-mail
adjuntar|joindre (un fichier)|Te adjunto el documento.|Je te joins le document.
el archivo|le fichier
el plazo|le délai
el proyecto|le projet
la tarea|la tâche
el orden del día|l'ordre du jour
la propuesta|la proposition
la videollamada|l'appel vidéo
el contrato|le contrat
renovar el contrato|renouveler le contrat
la jornada completa|le temps plein
media jornada|le mi-temps
hacer horas extra|faire des heures sup
la nómina|la fiche de paie
pedir un día libre|demander un jour de congé
estar de baja|être en arrêt maladie
el despacho|le bureau (la pièce)
la impresora|l'imprimante
encargarse de|se charger de|Yo me encargo de la presentación.|Je m'occupe de la présentation.
la presentación|la présentation
el cliente / la clienta|le client / la cliente
el autónomo / la autónoma|le travailleur indépendant / la travailleuse indépendante
despedir|licencier
dimitir|démissionner
estimado / estimada|cher / chère (début d'e-mail formel)
quedo a la espera de|dans l'attente de|Quedo a la espera de su respuesta.|Dans l'attente de votre réponse.
un saludo|cordialement (fin d'e-mail)
la pausa para el café|la pause café
`),

V('cultura', '🎨', 'Culture : séries, musique, art', 'B1', `
la serie|la série
el capítulo|l'épisode
la temporada|la saison
engancharse a|devenir accro à|Me he enganchado a una serie española.|Je suis devenu accro à une série espagnole.
¡no me hagas spoiler!|ne me spoile pas !
en versión original|en version originale (VO)
los subtítulos|les sous-titres
el argumento|l'intrigue, l'histoire
el estreno|la sortie, la première
el actor / la actriz|l'acteur / l'actrice
el director / la directora|le réalisateur / la réalisatrice
el escenario|la scène
la obra de teatro|la pièce de théâtre
la taquilla|le guichet, la billetterie
agotado / agotada|épuisé(e) (complet… ou très fatigué)|Las entradas están agotadas.|Les billets sont épuisés.
el cantante / la cantante|le chanteur / la chanteuse
el grupo|le groupe
la canción|la chanson
la letra|les paroles (d'une chanson)
la gira|la tournée
el festival|le festival
la sala de conciertos|la salle de concert
el cuadro|le tableau
el pintor / la pintora|le peintre / la peintre
la escultura|la sculpture
la obra maestra|le chef-d'œuvre
el libro|le livre
la novela|le roman
el escritor / la escritora|l'écrivain / l'écrivaine
gratis|gratuit, gratuitement|Los domingos por la tarde, muchos museos son gratis.|Le dimanche après-midi, beaucoup de musées sont gratuits.
recomendar|recommander, conseiller
`),

V('universidad', '🎓', 'Fac & cours de langue', 'B1', `
matricularse|s'inscrire (à la fac, à un cours)
la matrícula|l'inscription, les frais d'inscription
el curso|le cours, l'année (scolaire)|¿En qué curso estás?|Tu es en quelle année ?
el cuatrimestre|le semestre (4 mois de cours)
el grado|la licence (diplôme universitaire)
el máster|le master
la nota|la note
sacar buena nota|avoir une bonne note|He sacado un notable en el examen.|J'ai eu « notable » à l'examen.
el aprobado|la moyenne (5 sur 10)
el notable|mention bien (7 ou 8 sur 10)
el sobresaliente|mention très bien (9 ou 10 sur 10)
el suspenso|la note en dessous de la moyenne
la recuperación|le rattrapage
el trabajo en grupo|le travail de groupe
entregar|rendre (un devoir)|Tengo que entregar el trabajo el viernes.|Je dois rendre le devoir vendredi.
los deberes|les devoirs
la redacción|la rédaction
empollar|bûcher, potasser (familier)
la residencia (de estudiantes)|la résidence universitaire
el campus|le campus
la tutoría|la permanence du prof
el profe / la profe|le / la prof (familier)
el compañero de clase / la compañera de clase|le / la camarade de classe
el horario de clases|l'emploi du temps
faltar a clase|manquer un cours
la academia de idiomas|l'école de langues
el nivel|le niveau|¿Qué nivel de español tienes?|Tu as quel niveau d'espagnol ?
la prueba de nivel|le test de niveau
el DELE|le DELE (diplôme officiel d'espagnol langue étrangère)
el bolígrafo / el boli|le stylo
el cuaderno|le cahier
`),

V('medioambiente', '♻️', 'Écologie & recyclage', 'B1', `
el reciclaje|le recyclage
el contenedor|le conteneur (la poubelle de rue)
el contenedor amarillo|le conteneur jaune (plastique, canettes, briques)
el contenedor azul|le conteneur bleu (papier, carton)
el contenedor verde|le conteneur vert (verre)
el contenedor marrón|le conteneur marron (déchets organiques)
el contenedor gris|le conteneur gris (tout le reste)
el vidrio|le verre (matière)|El vidrio va al contenedor verde.|Le verre va dans le conteneur vert.
el cartón|le carton
los envases|les emballages
los residuos|les déchets
la bolsa de plástico|le sac en plastique
de usar y tirar|jetable
reutilizar|réutiliser
ahorrar agua|économiser l'eau
malgastar|gaspiller
la contaminación|la pollution
contaminar|polluer
la calidad del aire|la qualité de l'air
sostenible|durable, écoresponsable
la energía renovable|l'énergie renouvelable
las placas solares|les panneaux solaires
la zona de bajas emisiones|la zone à faibles émissions (ZFE)
el punto limpio|la déchetterie (à Barcelone : punt verd)
la huella de carbono|l'empreinte carbone
el consumo|la consommation
el calentamiento global|le réchauffement climatique
el embalse|le réservoir (lac de barrage)|Los embalses están al veinte por ciento.|Les réservoirs sont remplis à vingt pour cent.
las restricciones de agua|les restrictions d'eau
proteger|protéger
concienciar|sensibiliser
`),

];

const ALL_WORDS = VOCAB.flatMap(t => t.words);
const WORD_BY_ID = new Map(ALL_WORDS.map(w => [w.id, w]));
const THEME_BY_ID = new Map(VOCAB.map(t => [t.id, t]));
