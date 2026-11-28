'use strict';
/* ===== Dialogues de situations réelles à Barcelone =====
   Lignes : « A ou B | espagnol | français ». Vocabulaire : « espagnol | français ».
   Quiz : [question, [options], index de la bonne réponse]
   Le rôle de l'apprenant est celui qui s'appelle « Tú ». */

function D(id, icon, title, level, roles, context, rawLines, rawVocab, quiz) {
  const me = Object.keys(roles).find(k => roles[k] === 'Tú') || 'B';
  const other = me === 'A' ? 'B' : 'A';
  return {
    id, icon, title, level, roles, context, me,
    // Chaque personnage garde la même voix partout (lecture complète, jeu de rôle)
    voice: { [me]: { alt: true, pitch: 1.1 }, [other]: { pitch: 0.95 } },
    lines: parseRows(rawLines).map(([s, es, fr]) => ({ s, es, fr })),
    vocab: parseRows(rawVocab),
    quiz,
  };
}

const DIALOGUES = [

D('bar', '🍻', 'Au bar à tapas', 'A1', { A: 'Camarero', B: 'Tú' },
  'Tu entres dans un petit bar du quartier de Gràcia pour boire un verre et grignoter quelques tapas.', `
A|¡Buenas! ¿Qué te pongo?|Salut ! Qu'est-ce que je te sers ?
B|Hola, una caña, por favor.|Bonjour, un demi, s'il te plaît.
A|¿Algo para picar?|Quelque chose à grignoter ?
B|Sí, ¿qué me recomiendas?|Oui, qu'est-ce que tu me conseilles ?
A|Las bravas y las croquetas de jamón están muy buenas.|Les bravas et les croquettes au jambon sont très bonnes.
B|Vale, pues unas bravas y una ración de croquetas.|D'accord, alors des bravas et une portion de croquettes.
A|¿Quieres pan con tomate también?|Tu veux aussi du pain à la tomate ?
B|Sí, perfecto. ¿Tenéis algo vegetariano?|Oui, parfait. Vous avez quelque chose de végétarien ?
A|Sí, tenemos pimientos de Padrón y tortilla de patatas.|Oui, on a des poivrons de Padrón et de l'omelette aux pommes de terre.
B|Genial, unos pimientos también.|Génial, des poivrons aussi.
B|Perdona, ¿me cobras?|Excuse-moi, je peux payer ?
A|Claro. Son dieciocho euros con cincuenta.|Bien sûr. Ça fait dix-huit euros cinquante.
B|¿Puedo pagar con tarjeta?|Je peux payer par carte ?
A|Sí, sin problema. ¡Gracias, que vaya bien!|Oui, sans problème. Merci, bonne continuation !
`, `
¿qué te pongo?|qu'est-ce que je te sers ?
algo para picar|quelque chose à grignoter
una ración|une portion (à partager)
¿me cobras?|je peux payer ? (tu m'encaisses ?)
¡que vaya bien!|bonne continuation !
`, [
  ["Qu'est-ce que la personne boit ?", ['Una caña', 'Un vino', 'Un café'], 0],
  ['Comment demande-t-on à payer ?', ['¿Me cobras?', '¿Me pones?', '¿Me recomiendas?'], 0],
  ['Combien coûte le tout ?', ['18,50 €', '15,80 €', '8,50 €'], 0],
]),

D('mercado', '🍅', 'Au marché', 'A1', { A: 'Vendedor', B: 'Tú' },
  'Samedi matin au marché de Santa Caterina : tu fais tes courses de fruits et légumes.', `
A|¡Buenos días! ¿Quién va ahora?|Bonjour ! C'est à qui ?
B|Yo. ¿Me pone un kilo de tomates?|Moi. Vous me mettez un kilo de tomates ?
A|¿Para ensalada o para pan con tomate?|Pour une salade ou pour du pain à la tomate ?
B|Para pan con tomate.|Pour du pain à la tomate.
A|Entonces estos son los mejores. ¿Algo más?|Alors ceux-ci sont les meilleurs. Autre chose ?
B|Sí, medio kilo de fresas. ¿Son de aquí?|Oui, un demi-kilo de fraises. Elles sont d'ici ?
A|Sí, son del Maresme, muy dulces. ¿Quieres probar una?|Oui, elles viennent du Maresme, très sucrées. Tu veux en goûter une ?
B|¡Mmm, qué ricas! Póngame también una docena de huevos.|Mmm, délicieuses ! Mettez-moi aussi une douzaine d'œufs.
A|Aquí tienes. ¿Algo más?|Voilà. Autre chose ?
B|Nada más, gracias. ¿Cuánto es?|Ce sera tout, merci. C'est combien ?
A|Son nueve euros con ochenta.|Ça fait neuf euros quatre-vingts.
B|Tome, diez euros.|Tenez, dix euros.
A|Veinte céntimos de cambio. ¡Gracias, hasta la próxima!|Vingt centimes de monnaie. Merci, à la prochaine !
`, `
¿quién va ahora?|c'est à qui ?
¿me pone...?|vous me mettez... ?
probar|goûter / essayer
nada más|rien d'autre
el cambio|la monnaie
`, [
  ['Quelle quantité de tomates ?', ['1 kilo', '1/2 kilo', 'une douzaine'], 0],
  ['Combien le vendeur rend-il ?', ['20 centimes', '80 centimes', '2 euros'], 0],
]),

D('metro', '🚇', 'Dans le métro', 'A1', { A: 'Tú', B: 'Señora' },
  'Tu es à la gare de Sants et tu veux aller à la Sagrada Família. Tu demandes de l’aide à une dame.', `
A|Perdone, ¿dónde puedo comprar un billete?|Excusez-moi, où puis-je acheter un ticket ?
B|En las máquinas, allí al lado de la entrada.|Aux distributeurs, là-bas à côté de l'entrée.
A|¿Qué billete me recomienda? Voy a usar mucho el metro.|Quel ticket me conseillez-vous ? Je vais beaucoup utiliser le métro.
B|La T-casual: son diez viajes y sale más barato.|La T-casual : ce sont dix trajets et ça revient moins cher.
A|Gracias. Y para ir a la Sagrada Família, ¿qué línea cojo?|Merci. Et pour aller à la Sagrada Família, quelle ligne je prends ?
B|Coge la línea azul, la L5, dirección Vall d'Hebron.|Prends la ligne bleue, la L5, direction Vall d'Hebron.
A|¿Tengo que hacer transbordo?|Je dois changer ?
B|No, es directo. Son cinco paradas.|Non, c'est direct. C'est à cinq arrêts.
A|¡Muchas gracias! ¿Y cuánto se tarda?|Merci beaucoup ! Et ça prend combien de temps ?
B|Unos quince minutos. ¡Y cuidado con la cartera, eh! Hay muchos carteristas.|Environ quinze minutes. Et attention à ton portefeuille, hein ! Il y a beaucoup de pickpockets.
A|Vale, gracias por el consejo. ¡Adiós!|D'accord, merci du conseil. Au revoir !
`, `
hacer transbordo|changer de ligne
sale más barato|ça revient moins cher
¿cuánto se tarda?|combien de temps ça prend ?
el carterista|le pickpocket
la cartera|le portefeuille
`, [
  ['Combien de trajets contient la T-casual ?', ['10', '20', 'illimité'], 0],
  ['Faut-il changer de ligne ?', ['Non, c’est direct', 'Oui, à Diagonal', 'Oui, deux fois'], 0],
  ['De quoi la dame dit-elle de se méfier ?', ['Des pickpockets', 'Des retards', 'Des contrôleurs'], 0],
]),

D('intercambio', '🗣️', 'Échange linguistique', 'A2', { A: 'Pau', B: 'Tú' },
  'Premier soir à un « intercambio » dans un bar du Born : des Barcelonais apprennent le français, toi l’espagnol.', `
A|¡Hola! ¿Es tu primera vez en el intercambio?|Salut ! C'est ta première fois à l'échange linguistique ?
B|Sí, es la primera vez. Soy de Francia y acabo de llegar.|Oui, c'est la première fois. Je viens de France et je viens d'arriver.
A|¡Qué bien! Yo me llamo Pau, soy de aquí, de Barcelona.|Super ! Moi je m'appelle Pau, je suis d'ici, de Barcelone.
B|¿Pau? ¿Es un nombre catalán?|Pau ? C'est un prénom catalan ?
A|Sí, es Pablo en catalán. ¿Cuánto tiempo vas a estar aquí?|Oui, c'est Pablo en catalan. Combien de temps vas-tu rester ici ?
B|Seis meses, hasta junio. Hago unas prácticas en una empresa.|Six mois, jusqu'en juin. Je fais un stage dans une entreprise.
A|¡Qué guay! ¿Y qué tal tu español?|Trop bien ! Et ton espagnol, ça va ?
B|Bueno, lo entiendo bastante, pero me cuesta hablar.|Bon, je le comprends assez bien, mais j'ai du mal à parler.
A|¡Pues hablas muy bien! Yo estoy aprendiendo francés, pero es dificilísimo.|Eh bien tu parles très bien ! Moi j'apprends le français, mais c'est super difficile.
B|Si quieres, podemos quedar cada semana: una hora en español y una en francés.|Si tu veux, on peut se voir chaque semaine : une heure en espagnol et une en français.
A|¡Me parece genial! ¿Te van bien los jueves por la tarde?|Ça me paraît génial ! Le jeudi après-midi, ça te va ?
B|Perfecto. ¿Me das tu número?|Parfait. Tu me donnes ton numéro ?
A|Claro, apunta. Te mando un WhatsApp y así tienes el mío.|Bien sûr, note. Je t'envoie un WhatsApp comme ça tu as le mien.
`, `
acabo de llegar|je viens d'arriver
me cuesta hablar|j'ai du mal à parler
quedar|se voir, se donner rendez-vous
¿te va bien?|ça te va ?
apunta|note (impératif)
`, [
  ['D’où vient Pau ?', ['De Barcelone', 'De Madrid', 'De France'], 0],
  ['Quand vont-ils se voir ?', ['Le jeudi après-midi', 'Le lundi matin', 'Le week-end'], 0],
  ['« Me cuesta hablar » veut dire…', ['J’ai du mal à parler', 'Ça me coûte cher', 'Je parle beaucoup'], 0],
]),

D('piso', '🏠', 'Visiter une colocation', 'A2', { A: 'Laura', B: 'Tú' },
  'Tu as trouvé une annonce sur internet. Laura, qui habite déjà l’appartement, te fait visiter la chambre.', `
A|¡Hola! ¿Vienes a ver la habitación?|Salut ! Tu viens voir la chambre ?
B|Sí, hablamos ayer por WhatsApp.|Oui, on a parlé hier sur WhatsApp.
A|Pasa, pasa. Mira, esta es la cocina y aquí está el salón.|Entre, entre. Regarde, voici la cuisine et ici c'est le salon.
B|¡Qué luminoso! ¿Cuántas personas vivís aquí?|Comme c'est lumineux ! Vous êtes combien à vivre ici ?
A|Ahora somos dos: Marc, que es de aquí, y yo.|Pour l'instant on est deux : Marc, qui est d'ici, et moi.
B|¿Y la habitación?|Et la chambre ?
A|Es esta. Es exterior y tiene un armario muy grande.|C'est celle-ci. Elle donne sur la rue et elle a une très grande armoire.
B|Me gusta mucho. ¿Cuánto es el alquiler?|Elle me plaît beaucoup. C'est combien le loyer ?
A|Son cuatrocientos cincuenta euros al mes, gastos incluidos.|C'est quatre cent cinquante euros par mois, charges comprises.
B|¿Hay que pagar fianza?|Il faut payer une caution ?
A|Sí, un mes de fianza. Y el contrato es hasta junio.|Oui, un mois de caution. Et le contrat va jusqu'en juin.
B|¡Perfecto! Me quedo en Barcelona hasta junio.|Parfait ! Je reste à Barcelone jusqu'en juin.
A|¡Genial! ¿Cuándo podrías entrar?|Génial ! Quand pourrais-tu emménager ?
B|A principios de enero. ¿Te va bien?|Début janvier. Ça te va ?
A|Sí. Lo hablo con Marc y te digo algo mañana.|Oui. J'en parle à Marc et je te dis quelque chose demain.
`, `
exterior|côté rue
el alquiler|le loyer
gastos incluidos|charges comprises
la fianza|la caution
a principios de enero|début janvier
`, [
  ['Combien coûte le loyer ?', ['450 €, charges comprises', '450 € sans les charges', '540 €'], 0],
  ['Jusqu’à quand va le contrat ?', ['Juin', 'Janvier', 'Décembre'], 0],
  ['Combien de personnes vivent déjà là ?', ['Deux', 'Trois', 'Une'], 0],
]),

D('quedar', '📱', 'Organiser une sortie', 'A2', { A: 'Marta', B: 'Tú' },
  'Marta, une collègue, t’écrit sur WhatsApp pour le week-end.', `
A|¡Hola! ¿Qué haces este sábado?|Salut ! Tu fais quoi ce samedi ?
B|Nada especial, ¿por?|Rien de spécial, pourquoi ?
A|Vamos a hacer un pícnic en la playa de la Barceloneta. ¿Te apuntas?|On va faire un pique-nique sur la plage de la Barceloneta. Tu viens avec nous ?
B|¡Claro que me apunto! ¿A qué hora quedamos?|Bien sûr que je viens ! On se retrouve à quelle heure ?
A|A las doce en la salida del metro Barceloneta.|À midi à la sortie du métro Barceloneta.
B|Perfecto. ¿Llevo algo?|Parfait. J'apporte quelque chose ?
A|Si quieres, trae algo de beber. Nosotros llevamos la comida.|Si tu veux, apporte quelque chose à boire. Nous, on apporte à manger.
B|Vale, llevo unos refrescos y agua. ¿Viene mucha gente?|D'accord, j'apporte des sodas et de l'eau. Il vient beaucoup de monde ?
A|Unos ocho, gente del curro y algunos amigos. Son muy majos.|Environ huit, des gens du boulot et quelques amis. Ils sont très sympas.
B|¡Genial! Me hace mucha ilusión.|Génial ! J'ai trop hâte.
A|Y después, si queréis, vamos a tomar algo al Born.|Et après, si vous voulez, on va boire un verre dans le Born.
B|¡Me parece un planazo! Nos vemos el sábado.|Ça me paraît un super plan ! On se voit samedi.
A|¡Hasta el sábado! Si llegas tarde, mándame un mensaje.|À samedi ! Si tu arrives en retard, envoie-moi un message.
`, `
¿te apuntas?|tu viens avec nous ?
¿a qué hora quedamos?|on se retrouve à quelle heure ?
¿llevo algo?|j'apporte quelque chose ?
el curro|le boulot (familier)
me hace ilusión|j'ai hâte, ça me fait plaisir
un planazo|un super plan
`, [
  ['Où se retrouvent-ils ?', ['À la sortie du métro Barceloneta', 'Sur la plage', 'Dans le Born'], 0],
  ['« ¿Te apuntas? » veut dire…', ['Tu viens avec nous ?', 'Tu prends des notes ?', 'Tu as faim ?'], 0],
  ['Que doit apporter la personne ?', ['Quelque chose à boire', 'À manger', 'Rien'], 0],
]),

D('tienda', '👕', 'Les soldes', 'A2', { A: 'Dependienta', B: 'Tú' },
  'En janvier, il fait plus frais que prévu. Tu profites des « rebajas » pour acheter un manteau.', `
A|Hola, ¿te puedo ayudar en algo?|Bonjour, je peux t'aider ?
B|Sí, estoy buscando un abrigo. En enero hace más frío de lo que pensaba.|Oui, je cherche un manteau. En janvier il fait plus froid que je ne pensais.
A|¡Pues estás de suerte! Están todos rebajados un treinta por ciento.|Eh bien tu as de la chance ! Ils sont tous soldés à trente pour cent.
B|¡Qué bien! Me gusta este azul. ¿Lo tenéis en la talla M?|Super ! J'aime bien ce bleu. Vous l'avez en taille M ?
A|Déjame mirar... Sí, aquí tienes. Los probadores están al fondo.|Laisse-moi regarder… Oui, voilà. Les cabines d'essayage sont au fond.
A|¿Qué tal te queda?|Comment il te va ?
B|Me queda un poco grande. ¿Tienes una talla menos?|Il est un peu grand pour moi. Tu as une taille en dessous ?
A|Sí, la S. Toma.|Oui, le S. Tiens.
B|Este me queda perfecto. Me lo llevo.|Celui-ci me va parfaitement. Je le prends.
A|¡Genial! Son cincuenta y seis euros. ¿Efectivo o tarjeta?|Génial ! Ça fait cinquante-six euros. Espèces ou carte ?
B|Con tarjeta. Si no me convence, ¿lo puedo devolver?|Par carte. S'il ne me convainc pas, je peux le rendre ?
A|Sí, tienes treinta días con el ticket.|Oui, tu as trente jours avec le ticket.
`, `
rebajado / rebajada|soldé(e)
la talla|la taille
el probador|la cabine d'essayage
me queda grande|c'est trop grand pour moi
me lo llevo|je le prends
devolver|rendre, se faire rembourser
`, [
  ['Quelle est la réduction ?', ['30 %', '50 %', '20 %'], 0],
  ['Quelle taille la personne prend-elle finalement ?', ['S', 'M', 'L'], 0],
  ['Combien de temps pour rendre l’article ?', ['30 jours', '15 jours', 'Impossible'], 0],
]),

D('farmacia', '💊', 'À la pharmacie', 'A2', { A: 'Farmacéutica', B: 'Tú' },
  'Tu as attrapé un rhume. Tu passes à la pharmacie (la croix verte) en bas de chez toi.', `
A|Hola, buenas tardes. ¿Qué necesitas?|Bonjour. De quoi as-tu besoin ?
B|Hola. Creo que tengo un resfriado: me duele la garganta y tengo tos.|Bonjour. Je crois que j'ai un rhume : j'ai mal à la gorge et je tousse.
A|¿Tienes fiebre?|Tu as de la fièvre ?
B|Un poco, treinta y siete y medio.|Un peu, trente-sept et demi.
A|Vale. Te puedo dar un jarabe para la tos y unas pastillas para la garganta.|D'accord. Je peux te donner un sirop pour la toux et des pastilles pour la gorge.
B|¿Necesito receta?|Il me faut une ordonnance ?
A|No, no hace falta. ¿Tienes alergia a algún medicamento?|Non, ce n'est pas nécessaire. Tu es allergique à un médicament ?
B|No, a ninguno.|Non, à aucun.
A|Pues toma el jarabe tres veces al día, después de las comidas.|Alors prends le sirop trois fois par jour, après les repas.
B|¿Y las pastillas?|Et les pastilles ?
A|Una cada cuatro horas, como máximo seis al día. Y bebe mucha agua.|Une toutes les quatre heures, six par jour maximum. Et bois beaucoup d'eau.
B|Muy bien. ¿Cuánto es?|Très bien. C'est combien ?
A|Son doce euros con veinte. ¡Que te mejores!|Ça fait douze euros vingt. Bon rétablissement !
`, `
el resfriado|le rhume
la tos|la toux
la receta|l'ordonnance
no hace falta|ce n'est pas nécessaire
cada cuatro horas|toutes les quatre heures
¡que te mejores!|bon rétablissement !
`, [
  ['Combien de fois par jour prendre le sirop ?', ['3', '4', '6'], 0],
  ['Faut-il une ordonnance ?', ['Non', 'Oui'], 0],
  ['« ¡Que te mejores! » veut dire…', ['Bon rétablissement !', 'Bonne journée !', 'À bientôt !'], 0],
]),

D('padron', '📋', 'S’inscrire à la mairie', 'B1', { A: 'Funcionaria', B: 'Tú' },
  'Tu as pris rendez-vous (« cita previa ») à l’Oficina d’Atenció Ciutadana pour l’« empadronamiento ».', `
B|Buenos días. Quería empadronarme.|Bonjour. Je voudrais m'inscrire au registre municipal.
A|Buenos días. ¿Tiene cita previa?|Bonjour. Vous avez rendez-vous ?
B|Sí, a las diez y cuarto. Aquí tiene mi pasaporte.|Oui, à dix heures et quart. Voici mon passeport.
A|Muy bien. ¿Trae el contrato de alquiler?|Très bien. Vous avez apporté le contrat de location ?
B|Sí, aquí está. Es un piso compartido.|Oui, le voici. C'est une colocation.
A|Entonces necesito también una autorización del titular del contrato y una copia de su DNI.|Alors il me faut aussi une autorisation du titulaire du contrat et une copie de sa carte d'identité.
B|Vale, lo tengo todo aquí.|D'accord, j'ai tout ici.
A|Perfecto. Rellene este formulario y firme aquí abajo.|Parfait. Remplissez ce formulaire et signez ici en bas.
B|¿Tengo que poner mi número de teléfono?|Je dois mettre mon numéro de téléphone ?
A|Sí, y su dirección completa con el código postal.|Oui, et votre adresse complète avec le code postal.
B|Ya está. ¿Cuándo tendré el certificado?|Voilà. Quand aurai-je le certificat ?
A|Se lo doy ahora mismo.|Je vous le donne tout de suite.
B|¡Qué rápido! Muchas gracias.|C'est rapide ! Merci beaucoup.
A|De nada. Que tenga un buen día.|De rien. Bonne journée.
`, `
empadronarse|s'inscrire au registre municipal
la cita previa|le rendez-vous
el titular del contrato|le titulaire du contrat
rellenar|remplir
firmar|signer
ahora mismo|tout de suite
`, [
  ['Que doit fournir le colocataire titulaire du contrat ?', ['Une autorisation et une copie de sa carte d’identité', 'Son passeport original', 'Rien du tout'], 0],
  ['Quand reçoit-on le certificat ?', ['Tout de suite', 'Dans un mois', 'Par courrier'], 0],
  ['La personne vouvoie la fonctionnaire. Quel mot le montre ?', ['Aquí tiene', 'Aquí tienes'], 0],
]),

D('banco', '🏦', 'Ouvrir un compte en banque', 'B1', { A: 'Empleado', B: 'Tú' },
  'Pour recevoir ton salaire et payer ton loyer, tu ouvres un compte dans une agence bancaire.', `
B|Buenos días. Me gustaría abrir una cuenta bancaria.|Bonjour. J'aimerais ouvrir un compte bancaire.
A|Por supuesto. ¿Es usted residente en España?|Bien sûr. Vous êtes résident en Espagne ?
B|Sí, vivo en Barcelona desde enero. Ya tengo el NIE.|Oui, je vis à Barcelone depuis janvier. J'ai déjà le NIE.
A|Perfecto. Necesito su pasaporte, el NIE y un justificante de domicilio.|Parfait. Il me faut votre passeport, le NIE et un justificatif de domicile.
B|Aquí tiene. ¿La cuenta tiene comisiones?|Voici. Le compte a des frais ?
A|Si domicilia su nómina, no tiene ninguna comisión.|Si vous faites verser votre salaire ici, il n'y a aucuns frais.
B|¿Y si no tengo nómina?|Et si je n'ai pas de salaire ?
A|Tenemos una cuenta para menores de treinta años, también sin comisiones.|Nous avons un compte pour les moins de trente ans, aussi sans frais.
B|Muy bien. ¿Me dan una tarjeta de débito?|Très bien. Vous me donnez une carte de débit ?
A|Sí, la recibirá en su domicilio en una semana. ¿Quiere descargar también nuestra app?|Oui, vous la recevrez chez vous dans une semaine. Voulez-vous aussi télécharger notre application ?
B|Sí, claro. ¿Dónde tengo que firmar?|Oui, bien sûr. Où dois-je signer ?
A|Aquí y aquí. ¡Listo! Su cuenta ya está abierta.|Ici et ici. C'est fait ! Votre compte est ouvert.
`, `
las comisiones|les frais bancaires
domiciliar la nómina|faire verser son salaire
el justificante de domicilio|le justificatif de domicile
la tarjeta de débito|la carte de débit
¡listo!|c'est fait ! / prêt !
`, [
  ['Quand recevra-t-on la carte ?', ['Dans une semaine', 'Tout de suite', 'Dans un mois'], 0],
  ['« Domiciliar la nómina » veut dire…', ['Faire verser son salaire sur le compte', 'Changer d’adresse', 'Payer son loyer'], 0],
]),

D('averia', '🔧', 'Une panne dans l’appartement', 'B1', { A: 'Jordi (casero)', B: 'Tú' },
  'Plus d’eau chaude depuis hier ! Tu appelles Jordi, le propriétaire.', `
A|¿Sí? ¿Dígame?|Allô ?
B|Hola, Jordi. Te llamo del piso de la calle Verdi.|Bonjour Jordi. Je t'appelle de l'appartement de la rue Verdi.
A|Ah, hola. ¿Qué tal? ¿Pasa algo?|Ah, bonjour. Ça va ? Il y a un problème ?
B|Pues sí, desde ayer no hay agua caliente. Creo que el calentador está roto.|Eh bien oui, depuis hier il n'y a pas d'eau chaude. Je crois que le chauffe-eau est cassé.
A|Vaya, lo siento. ¿Has mirado si está encendido?|Mince, désolé. Tu as regardé s'il est allumé ?
B|Sí, está encendido, pero sale una luz roja.|Oui, il est allumé, mais il y a une lumière rouge.
A|Vale. Voy a llamar al técnico. ¿Cuándo estás en casa?|D'accord. Je vais appeler le technicien. Quand es-tu à la maison ?
B|Mañana por la mañana estoy, hasta las doce.|Demain matin je suis là, jusqu'à midi.
A|Perfecto, le digo que vaya mañana sobre las diez.|Parfait, je lui dis de passer demain vers dix heures.
B|Muchas gracias. Y otra cosa: la ventana del baño no cierra bien.|Merci beaucoup. Et autre chose : la fenêtre de la salle de bain ferme mal.
A|Vale, se lo comento también al técnico.|D'accord, j'en parle aussi au technicien.
B|Genial. ¡Gracias por todo, Jordi!|Super. Merci pour tout, Jordi !
A|Nada. Cualquier cosa, me llamas.|De rien. Au moindre souci, tu m'appelles.
`, `
¿dígame?|allô ? (en décrochant)
el calentador|le chauffe-eau
encendido / encendida|allumé(e)
el técnico|le technicien
sobre las diez|vers dix heures
cualquier cosa|au moindre souci
`, [
  ['Quel est le problème ?', ['Pas d’eau chaude', 'Pas d’électricité', 'Pas de wifi'], 0],
  ['Quand vient le technicien ?', ['Demain vers 10 h', 'Aujourd’hui à midi', 'La semaine prochaine'], 0],
  ['« Le digo que vaya » utilise…', ['le subjonctif', 'le futur', 'l’imparfait'], 0],
]),

D('medico', '🩺', 'Chez le médecin (CAP)', 'B1', { A: 'Médica', B: 'Tú' },
  'Depuis quelques jours tu as mal au ventre. Tu as rendez-vous au CAP, le centre de santé du quartier.', `
A|Buenos días, siéntese. ¿Qué le pasa?|Bonjour, asseyez-vous. Qu'est-ce qui vous arrive ?
B|Buenos días. Desde hace tres días me duele mucho el estómago.|Bonjour. Depuis trois jours, j'ai très mal à l'estomac.
A|¿Tiene fiebre o vómitos?|Vous avez de la fièvre ou des vomissements ?
B|Fiebre no, pero tengo náuseas por las mañanas.|Pas de fièvre, mais j'ai des nausées le matin.
A|¿Ha comido algo diferente estos días?|Avez-vous mangé quelque chose d'inhabituel ces jours-ci ?
B|El sábado comí marisco en un restaurante.|Samedi, j'ai mangé des fruits de mer au restaurant.
A|Vale. Túmbese aquí, voy a explorarle. ¿Le duele aquí?|D'accord. Allongez-vous ici, je vais vous examiner. Ça vous fait mal ici ?
B|Sí, un poco.|Oui, un peu.
A|Parece una gastroenteritis, nada grave. Le voy a recetar algo para el dolor.|On dirait une gastro-entérite, rien de grave. Je vais vous prescrire quelque chose contre la douleur.
B|¿Tengo que hacer dieta?|Je dois faire un régime ?
A|Sí: arroz blanco, pollo a la plancha y mucha agua. Nada de alcohol ni de café.|Oui : riz blanc, poulet grillé et beaucoup d'eau. Pas d'alcool ni de café.
B|¿Y si no mejoro?|Et si je ne vais pas mieux ?
A|Si en tres días sigue igual, vuelva y pida otra cita.|Si dans trois jours c'est pareil, revenez et prenez un autre rendez-vous.
B|Muy bien, muchas gracias, doctora.|Très bien, merci beaucoup, docteure.
`, `
¿qué le pasa?|qu'est-ce qui vous arrive ?
desde hace tres días|depuis trois jours
túmbese|allongez-vous
recetar|prescrire
a la plancha|grillé (sur plaque)
mejorar|aller mieux
`, [
  ['Depuis quand la personne a-t-elle mal ?', ['3 jours', '1 semaine', 'Hier'], 0],
  ['Que doit-elle éviter ?', ['L’alcool et le café', 'Le riz et le poulet', 'L’eau'], 0],
  ['Que doit-elle faire si ça ne va pas mieux ?', ['Revenir dans 3 jours', 'Aller aux urgences tout de suite', 'Rien'], 0],
]),

D('aeropuerto', '✈️', 'Arrivée à l’aéroport', 'A1', { A: 'Informador', B: 'Tú' },
  'Tu viens d’atterrir à l’aéroport du Prat avec ta valise. Au point d’information, tu demandes comment aller en ville.', `
B|¡Hola! Perdone, ¿cómo puedo ir al centro de Barcelona?|Bonjour ! Excusez-moi, comment je peux aller dans le centre de Barcelone ?
A|Tiene varias opciones: el Aerobús, el tren o el metro.|Vous avez plusieurs options : l'Aerobús, le train ou le métro.
B|¿Cuál es el más rápido?|Lequel est le plus rapide ?
A|El Aerobús. Sale cada diez minutos y tarda unos treinta y cinco minutos hasta plaza Catalunya.|L'Aerobús. Il part toutes les dix minutes et met environ trente-cinq minutes jusqu'à la place de Catalogne.
B|¿Y cuánto cuesta el billete?|Et combien coûte le billet ?
A|Unos siete euros solo ida. Puede pagar con tarjeta en el autobús.|Environ sept euros l'aller simple. Vous pouvez payer par carte dans le bus.
B|Vale. Pero voy a vivir cerca de la estación de Sants.|D'accord. Mais je vais habiter près de la gare de Sants.
A|Entonces le recomiendo el tren: la línea R2 Nord va directa a Sants.|Alors je vous conseille le train : la ligne R2 Nord va directement à Sants.
B|¡Genial! ¿Dónde está la estación de tren?|Génial ! Où est la gare ?
A|En la terminal 2. Desde aquí hay un autobús gratuito, la lanzadera.|Au terminal 2. D'ici, il y a un bus gratuit, la navette.
B|¿Y dónde compro el billete?|Et où est-ce que j'achète le billet ?
A|En las máquinas de la estación. Si se queda varios meses, pregunte por la T-usual.|Aux distributeurs de la gare. Si vous restez plusieurs mois, demandez la T-usual.
B|Perfecto, muchas gracias por su ayuda.|Parfait, merci beaucoup pour votre aide.
A|De nada. ¡Que disfrute de Barcelona!|De rien. Profitez bien de Barcelone !
`, `
¿cómo puedo ir a…?|comment je peux aller à… ?
tardar|mettre (du temps)
solo ida|aller simple
ida y vuelta|aller-retour
la lanzadera|la navette
la máquina|le distributeur (de billets)
`, [
  ['Quel est le moyen le plus rapide pour aller place de Catalogne ?', ['L’Aerobús', 'Le métro', 'Le taxi'], 0],
  ['Quelle ligne va directement à Sants ?', ['La R2 Nord', 'La L9 Sud', 'L’Aerobús'], 0],
  ['Comment aller au terminal 2 ?', ['Avec la navette gratuite', 'À pied', 'En taxi'], 0],
]),

D('menu', '🍽️', 'Le menu du jour', 'A1', { A: 'Camarera', B: 'Tú' },
  'Il est 14 h, l’heure du déjeuner. Tu entres dans un petit restaurant de l’Eixample qui propose un « menú del día ».', `
A|¡Hola! ¿Cuántos sois?|Bonjour ! Vous êtes combien ?
B|Solo yo. ¿Tenéis menú del día?|Juste moi. Vous avez un menu du jour ?
A|Sí, son catorce euros con bebida, pan y postre o café. Siéntate donde quieras.|Oui, c'est quatorze euros avec boisson, pain et dessert ou café. Assieds-toi où tu veux.
A|Mira, de primero hay ensalada, macarrones o crema de calabaza.|Regarde, en entrée il y a de la salade, des macaronis ou du velouté de potiron.
B|Para mí, la crema de calabaza.|Pour moi, le velouté de potiron.
A|¿Y de segundo? Tenemos pollo al horno, merluza a la plancha o albóndigas.|Et en plat ? On a du poulet au four, du merlu grillé ou des boulettes de viande.
B|¿Las albóndigas llevan cerdo?|Il y a du porc dans les boulettes ?
A|Sí, son de cerdo y ternera.|Oui, elles sont au porc et au bœuf.
B|Entonces la merluza, por favor.|Alors le merlu, s'il te plaît.
A|Muy bien. ¿Y para beber?|Très bien. Et comme boisson ?
B|Agua del grifo, por favor.|Une carafe d'eau, s'il te plaît.
A|¿Postre o café?|Dessert ou café ?
B|Un cortado. ¿Y me traes la cuenta cuando puedas?|Un noisette. Et tu m'apportes l'addition quand tu peux ?
A|¡Claro! Ahora mismo.|Bien sûr ! Tout de suite.
`, `
el menú del día|le menu du jour (entrée, plat, dessert)
de primero / de segundo|en entrée / en plat
¿lleva…?|est-ce qu'il y a… dedans ?
agua del grifo|eau du robinet (une carafe d'eau)
la cuenta|l'addition
ahora mismo|tout de suite
`, [
  ['Combien coûte le menu ?', ['14 €', '12 €', '18 €'], 0],
  ['Pourquoi la personne ne prend pas les boulettes ?', ['Il y a du porc dedans', 'Elles sont froides', 'Il n’y en a plus'], 0],
  ['Que prend-elle à la fin du repas ?', ['Un cortado', 'Un dessert', 'Rien'], 0],
]),

D('sim', '📶', 'Prendre une carte SIM', 'A2', { A: 'Dependiente', B: 'Tú' },
  'Ton forfait français coûte cher à l’étranger. Tu entres dans une boutique de téléphonie pour prendre une carte SIM espagnole.', `
B|Hola, buenas. Quería una tarjeta SIM de prepago.|Bonjour. Je voudrais une carte SIM prépayée.
A|Muy bien. ¿Cuántos datos necesitas al mes?|Très bien. De combien de données as-tu besoin par mois ?
B|Bastantes, uso mucho el móvil. ¿Qué tarifas tenéis?|Pas mal, j'utilise beaucoup mon portable. Quels forfaits vous avez ?
A|Tenemos una de quince euros al mes con cincuenta gigas y llamadas ilimitadas.|On en a un à quinze euros par mois avec cinquante gigas et les appels illimités.
B|Suena bien. ¿Hay permanencia?|Ça a l'air bien. Il y a un engagement ?
A|No, es de prepago: recargas cada mes y lo dejas cuando quieras.|Non, c'est du prépayé : tu recharges chaque mois et tu arrêtes quand tu veux.
B|Perfecto, me la quedo. ¿Qué necesitas?|Parfait, je la prends. De quoi as-tu besoin ?
A|Tu pasaporte o tu documento de identidad.|Ton passeport ou ta carte d'identité.
B|Aquí tienes mi carné de identidad francés.|Voici ma carte d'identité française.
A|Gracias. ¿Te pongo la tarjeta en el móvil para comprobar que funciona?|Merci. Je te mets la carte dans le portable pour vérifier qu'elle marche ?
B|Sí, por favor. ¿Puedo seguir usando WhatsApp con mi número francés?|Oui, s'il te plaît. Je peux continuer à utiliser WhatsApp avec mon numéro français ?
A|Sí, WhatsApp sigue funcionando igual. Ya está, ¡aquí tienes tu nuevo número!|Oui, WhatsApp continue de marcher pareil. C'est bon, voilà ton nouveau numéro !
B|¡Genial! ¿Y cómo recargo el mes que viene?|Génial ! Et comment je recharge le mois prochain ?
A|Desde la aplicación, con tarjeta, o aquí en la tienda.|Depuis l'application, par carte, ou ici en boutique.
`, `
de prepago|prépayé
la tarifa|le forfait / le tarif
los datos / los gigas|les données / les gigas
llamadas ilimitadas|appels illimités
la permanencia|la durée d'engagement
recargar|recharger
`, [
  ['Combien coûte le forfait ?', ['15 € par mois', '50 € par mois', '5 € par mois'], 0],
  ['Y a-t-il un engagement ?', ['Non, on arrête quand on veut', 'Oui, 12 mois', 'Oui, 24 mois'], 0],
  ['Quel document faut-il montrer ?', ['Un passeport ou une carte d’identité', 'Un relevé bancaire', 'Un contrat de location'], 0],
]),

D('peluqueria', '💇', 'Chez le coiffeur', 'A2', { A: 'Peluquera', B: 'Tú' },
  'Tes cheveux ont besoin d’une coupe. Tu entres sans rendez-vous dans un salon de coiffure de ton quartier.', `
B|Hola, ¿tenéis hueco ahora o tengo que pedir cita?|Bonjour, vous avez de la place maintenant ou je dois prendre rendez-vous ?
A|Si esperas diez minutos, te atiendo yo.|Si tu attends dix minutes, je m'occupe de toi.
B|Vale, espero. ¿Cuánto cuesta un corte?|D'accord, j'attends. Combien coûte une coupe ?
A|Dieciocho euros, con el lavado incluido.|Dix-huit euros, shampoing compris.
A|Ya puedes pasar. ¿Qué te hacemos hoy?|Tu peux venir. Qu'est-ce qu'on te fait aujourd'hui ?
B|Quiero cortarme las puntas, pero no mucho.|Je voudrais couper les pointes, mais pas beaucoup.
A|¿Unos dos dedos?|Environ deux doigts ?
B|Sí, más o menos. Y un poco más corto por los lados.|Oui, à peu près. Et un peu plus court sur les côtés.
A|¿Te corto también el flequillo o lo dejo así?|Je te coupe aussi la frange ou je la laisse comme ça ?
B|Déjalo así, me gusta largo.|Laisse-la comme ça, je l'aime longue.
A|¿Qué tal? ¿Te gusta cómo ha quedado?|Alors ? Le résultat te plaît ?
B|¡Me encanta! Muchas gracias.|J'adore ! Merci beaucoup.
A|De nada. La próxima vez, si quieres, pide cita por WhatsApp.|De rien. La prochaine fois, si tu veux, prends rendez-vous par WhatsApp.
`, `
tener hueco|avoir de la place, un créneau
pedir cita|prendre rendez-vous
un corte (de pelo)|une coupe (de cheveux)
las puntas|les pointes
el flequillo|la frange
¿cómo ha quedado?|ça donne quoi ? (le résultat)
`, [
  ['Combien de temps faut-il attendre ?', ['10 minutes', '1 heure', 'Pas du tout'], 0],
  ['Que veut la personne ?', ['Couper un peu les pointes', 'Tout couper très court', 'Une couleur'], 0],
  ['Que fait la coiffeuse avec la frange ?', ['Elle la laisse comme ça', 'Elle la coupe', 'Elle la colore'], 0],
]),

D('reserva', '📞', 'Réserver une table par téléphone', 'A2', { A: 'Encargado', B: 'Tú' },
  'Samedi, c’est l’anniversaire d’une amie. Tu appelles un restaurant de la Barceloneta pour réserver une table.', `
A|Restaurante La Barca, ¿dígame?|Restaurant La Barca, j'écoute ?
B|Hola, buenas tardes. Quería reservar una mesa para el sábado por la noche.|Bonjour. Je voudrais réserver une table pour samedi soir.
A|¿Para cuántas personas?|Pour combien de personnes ?
B|Para seis. ¿Tenéis algo a las nueve?|Pour six. Vous avez quelque chose à neuf heures ?
A|A las nueve está completo. Os puedo ofrecer a las nueve y media o a las diez.|À neuf heures, c'est complet. Je peux vous proposer neuf heures et demie ou dix heures.
B|A las nueve y media está bien. ¿Puede ser en la terraza?|Neuf heures et demie, c'est bien. C'est possible en terrasse ?
A|Sí, pero si hace mal tiempo os ponemos dentro. ¿A nombre de quién?|Oui, mais s'il fait mauvais on vous met à l'intérieur. Au nom de qui ?
B|A nombre de Dupont.|Au nom de Dupont.
A|¿Me lo deletreas, por favor?|Tu me l'épelles, s'il te plaît ?
B|De, u, pe, o, ene, te.|D, U, P, O, N, T.
A|Perfecto. ¿Y un número de teléfono?|Parfait. Et un numéro de téléphone ?
B|Seis, uno, dos, treinta y cuatro, cincuenta y seis, setenta y ocho.|Six, un, deux, trente-quatre, cinquante-six, soixante-dix-huit.
B|Ah, es un cumpleaños. ¿Podemos traer una tarta?|Ah, c'est un anniversaire. On peut apporter un gâteau ?
A|Sí, claro, os la guardamos en la nevera.|Oui, bien sûr, on vous le garde au frigo.
A|Pues ya está: el sábado a las nueve y media, seis personas, en la terraza.|Bon, c'est noté : samedi à neuf heures et demie, six personnes, en terrasse.
B|Genial, muchas gracias. ¡Hasta el sábado!|Génial, merci beaucoup. À samedi !
`, `
¿dígame?|allô ? / j'écoute (au téléphone)
reservar una mesa|réserver une table
está completo|c'est complet
¿a nombre de quién?|au nom de qui ?
deletrear|épeler
la tarta|le gâteau
`, [
  ['Pour combien de personnes est la réservation ?', ['6', '9', '10'], 0],
  ['À quelle heure ?', ['21 h 30', '21 h', '22 h'], 0],
  ['Pourquoi est-ce une soirée spéciale ?', ['C’est un anniversaire', 'C’est un mariage', 'C’est Noël'], 0],
]),

D('fiesta', '🎉', 'Rencontrer des gens en soirée', 'A2', { A: 'Álex', B: 'Tú' },
  'Une amie t’a invité(e) à une fête dans un appartement du Born. Sur le balcon, quelqu’un vient te parler.', `
A|¡Hola! No nos conocemos, ¿no? Soy Álex, el compañero de piso de Lucía.|Salut ! On ne se connaît pas, non ? Moi c'est Álex, le colocataire de Lucía.
B|¡Hola, qué tal! Conocí a Lucía en un intercambio de idiomas.|Salut, ça va ! J'ai rencontré Lucía dans un échange linguistique.
A|¡Ah, qué bien! Entonces no eres de aquí. ¿De dónde eres?|Ah, super ! Alors tu n'es pas d'ici. Tu viens d'où ?
B|Soy de Francia, de Lyon.|Je viens de France, de Lyon.
A|¡Qué guay! ¿Y cuánto tiempo llevas en Barcelona?|Trop bien ! Et ça fait combien de temps que tu es à Barcelone ?
B|Llevo solo tres semanas. Me quedo hasta junio.|Seulement trois semaines. Je reste jusqu'en juin.
A|¿Y qué tal? ¿Te está gustando?|Et alors ? Ça te plaît ?
B|Me encanta. La gente es muy maja y siempre hay algo que hacer.|J'adore. Les gens sont très sympas et il y a toujours quelque chose à faire.
A|Pues hablas muy bien español, ¿eh?|En tout cas tu parles très bien espagnol, hein !
B|¡Qué va! Todavía me cuesta cuando la gente habla rápido.|Mais non ! J'ai encore du mal quand les gens parlent vite.
A|Si quieres practicar, el jueves vamos a un concierto en Gràcia. ¿Te apuntas?|Si tu veux pratiquer, jeudi on va à un concert à Gràcia. Ça te dit de venir ?
B|¡Me apunto! ¿Me pasas tu número?|Carrément ! Tu me donnes ton numéro ?
A|Claro. Te meto en el grupo de WhatsApp y os paso la ubicación.|Bien sûr. Je te mets dans le groupe WhatsApp et je vous envoie la localisation.
B|¡Perfecto! Oye, ¿vamos a por algo de beber?|Parfait ! Dis, on va se chercher quelque chose à boire ?
A|¡Venga, vamos!|Allez, on y va !
`, `
el compañero de piso|le colocataire
¿cuánto tiempo llevas aquí?|ça fait combien de temps que tu es là ?
majo / maja|sympa
¡qué va!|mais non ! / pas du tout !
me cuesta|j'ai du mal
¿te apuntas?|tu viens ? / ça te tente ?
`, [
  ['Qui est Álex ?', ['Le colocataire de Lucía', 'Le frère de Lucía', 'Un collègue de travail'], 0],
  ['Depuis combien de temps la personne est-elle à Barcelone ?', ['3 semaines', '3 mois', '3 jours'], 0],
  ['Que propose Álex ?', ['Un concert jeudi à Gràcia', 'Un match de foot', 'Un dîner samedi'], 0],
]),

/* ---------- Pour continuer à progresser sur place ---------- */

D('devolucion', '🧾', 'Rendre un article', 'B1', { A: 'Dependiente', B: 'Tú' },
  'La semaine dernière, tu as acheté des baskets dans une boutique du Passeig de Gràcia. Elles te font mal aux pieds : tu viens les rendre.', `
B|Hola, buenas. Quería devolver estas zapatillas.|Bonjour. Je voudrais rendre ces baskets.
A|Claro. ¿Les pasa algo?|Bien sûr. Il y a un problème ?
B|Me hacen daño al andar. Las compré la semana pasada, pero solo me las he puesto una vez.|Elles me font mal quand je marche. Je les ai achetées la semaine dernière, mais je ne les ai mises qu'une fois.
A|¿Tienes el tique de compra?|Tu as le ticket de caisse ?
B|Sí, aquí lo tienes.|Oui, le voilà.
A|Vale. Te las puedo cambiar por otro número o por otro modelo.|D'accord. Je peux te les échanger contre une autre pointure ou un autre modèle.
B|Preferiría que me devolvierais el dinero, si es posible.|Je préférerais que vous me remboursiez, si c'est possible.
A|Lo siento, pero en rebajas no devolvemos el dinero. Solo hacemos cambios o te damos un vale.|Désolé, mais pendant les soldes on ne rembourse pas. On fait seulement des échanges ou on te donne un avoir.
B|¡Vaya! Nadie me lo dijo cuando las compré.|Mince ! Personne ne me l'a dit quand je les ai achetées.
A|Está indicado en el tique, mira, aquí abajo.|C'est indiqué sur le ticket, regarde, ici en bas.
B|Bueno... ¿Y hasta cuándo es válido el vale?|Bon... Et jusqu'à quand l'avoir est-il valable ?
A|Tres meses, y lo puedes usar en cualquiera de nuestras tiendas.|Trois mois, et tu peux l'utiliser dans n'importe laquelle de nos boutiques.
B|Entonces me llevo el vale, y así miro con calma.|Alors je prends l'avoir, comme ça je regarde tranquillement.
A|Perfecto. Firma aquí, por favor. ¡Y perdona las molestias!|Parfait. Signe ici, s'il te plaît. Et désolé pour le dérangement !
`, `
devolver|rendre (un article), rembourser
hacer daño|faire mal
el tique de compra|le ticket de caisse
el número|la pointure (chaussures)
las rebajas|les soldes
el vale|l'avoir, le bon d'achat
perdona las molestias|désolé pour le dérangement
`, [
  ['Pourquoi la personne rend-elle les baskets ?', ['Elles lui font mal', 'Elles sont trop chères', 'La couleur ne lui plaît pas'], 0],
  ['Pourquoi ne peut-elle pas être remboursée ?', ['C’est la période des soldes', 'Elle n’a pas le ticket', 'Elle les a trop portées'], 0],
  ['Combien de temps l’avoir est-il valable ?', ['3 mois', '1 mois', '1 an'], 0],
]),

D('entrevista', '💼', 'Entretien pour un petit boulot', 'B1', { A: 'Encargada', B: 'Tú' },
  'Tu cherches un petit boulot pour le week-end. Tu as un entretien avec la responsable d’un café du quartier de Gràcia.', `
A|Hola, siéntate. Así que buscas trabajo para los fines de semana, ¿no?|Bonjour, assieds-toi. Alors tu cherches du travail pour le week-end, c'est ça ?
B|Sí, eso es. Estoy en Barcelona hasta junio y me gustaría trabajar unas horas.|Oui, c'est ça. Je suis à Barcelone jusqu'en juin et j'aimerais travailler quelques heures.
A|¿Has trabajado antes en hostelería?|Tu as déjà travaillé dans la restauration ?
B|Sí, trabajé dos veranos en un restaurante en Francia, en Biarritz.|Oui, j'ai travaillé deux étés dans un restaurant en France, à Biarritz.
A|¡Ah, muy bien! ¿Y qué hacías allí?|Ah, très bien ! Et qu'est-ce que tu faisais là-bas ?
B|Servía mesas, preparaba cafés y a veces ayudaba en la cocina.|Je servais en salle, je préparais les cafés et parfois j'aidais en cuisine.
A|¿Hablas otros idiomas? Aquí vienen muchos turistas.|Tu parles d'autres langues ? Ici, il vient beaucoup de touristes.
B|Hablo francés, inglés y, bueno, ¡cada día un poco mejor español!|Je parle français, anglais et, bon, espagnol un peu mieux chaque jour !
A|Ja, ja, se nota. ¿Qué disponibilidad tienes?|Haha, ça se voit. Quelles sont tes disponibilités ?
B|Los sábados y los domingos, todo el día. Entre semana no puedo, salvo los viernes por la tarde.|Le samedi et le dimanche, toute la journée. En semaine, je ne peux pas, sauf le vendredi après-midi.
A|Perfecto. Sería un contrato de doce horas semanales. ¿Tienes NIE y número de la Seguridad Social?|Parfait. Ce serait un contrat de douze heures par semaine. Tu as un NIE et un numéro de Sécurité sociale ?
B|Tengo el NIE. El número de la Seguridad Social lo estoy tramitando.|J'ai le NIE. Le numéro de Sécurité sociale, je suis en train de faire la demande.
A|Vale, no hay problema. ¿Podrías venir el sábado a hacer una prueba?|D'accord, pas de problème. Tu pourrais venir samedi faire un essai ?
B|¡Claro! ¿A qué hora tendría que estar aquí?|Bien sûr ! À quelle heure je devrais être là ?
A|A las nueve. Si todo va bien, empiezas la semana que viene.|À neuf heures. Si tout se passe bien, tu commences la semaine prochaine.
`, `
la hostelería|la restauration, l'hôtellerie
servir mesas|servir en salle
la disponibilidad|les disponibilités
entre semana|en semaine
tramitar|faire les démarches (pour un papier)
hacer una prueba|faire un essai
`, [
  ['Où la personne a-t-elle déjà travaillé ?', ['Dans un restaurant à Biarritz', 'Dans un hôtel à Paris', 'Dans un café à Barcelone'], 0],
  ['Quand est-elle disponible ?', ['Le week-end', 'Le matin en semaine', 'Seulement le soir'], 0],
  ['Que doit-elle faire samedi ?', ['Un essai à 9 h', 'Signer le contrat', 'Apporter son CV'], 0],
]),

D('calcotada', '🧅', 'Une calçotada entre amis', 'B1', { A: 'Núria', B: 'Tú' },
  'Fin février, des amis catalans t’invitent à une calçotada à la campagne, près de Valls. C’est ta première fois.', `
A|¡Por fin llegas! ¿Es tu primera calçotada?|Enfin tu arrives ! C'est ta première calçotada ?
B|Sí, la primera. ¿Qué son exactamente los calçots?|Oui, la première. C'est quoi exactement, les calçots ?
A|Son una especie de cebolletas largas que se asan a la brasa. Es típico de Cataluña en invierno.|C'est une sorte de longs oignons qu'on grille sur la braise. C'est typique de la Catalogne en hiver.
B|¿Y por qué están tan negros?|Et pourquoi ils sont si noirs ?
A|Porque se queman por fuera. Luego los envolvemos en papel de periódico para que se hagan por dentro.|Parce qu'ils brûlent à l'extérieur. Ensuite, on les enveloppe dans du papier journal pour qu'ils cuisent à l'intérieur.
B|¿Y cómo se comen?|Et comment ça se mange ?
A|Mira: coges el calçot por arriba, tiras de la parte quemada y lo mojas en la salsa romesco.|Regarde : tu prends le calçot par le haut, tu tires sur la partie brûlée et tu le trempes dans la sauce romesco.
B|¿Qué lleva la salsa?|Qu'est-ce qu'il y a dans la sauce ?
A|Tomate, ajo, almendras, avellanas, pimientos secos y aceite. ¡Ponte el babero, que te vas a manchar!|Tomate, ail, amandes, noisettes, piments secs et huile. Mets le bavoir, tu vas te tacher !
B|¡Ja, ja! Ahora entiendo por qué todo el mundo lleva babero.|Haha ! Maintenant je comprends pourquoi tout le monde porte un bavoir.
A|Y después de los calçots viene la carne a la brasa, con butifarra y alcachofas.|Et après les calçots, il y a la viande grillée, avec de la saucisse catalane et des artichauts.
B|Madre mía, ¡cuánta comida! ¿Cuántos calçots se suelen comer?|Oh là là, que de nourriture ! On en mange combien, d'habitude ?
A|Depende... ¡Hay gente que se come más de treinta!|Ça dépend... Il y a des gens qui en mangent plus de trente !
B|Pues yo voy a intentar llegar a diez. ¡Están buenísimos!|Eh bien moi, je vais essayer d'arriver à dix. Ils sont délicieux !
`, `
a la brasa|grillé sur la braise
envolver|envelopper
tirar de|tirer sur
mojar|tremper
el babero|le bavoir
mancharse|se tacher
`, [
  ['Comment cuit-on les calçots ?', ['Sur la braise', 'À l’eau', 'Au four'], 0],
  ['Dans quoi les trempe-t-on ?', ['La sauce romesco', 'L’aïoli', 'L’huile d’olive'], 0],
  ['Pourquoi tout le monde porte-t-il un bavoir ?', ['Pour ne pas se tacher', 'C’est un costume traditionnel', 'Il fait froid'], 0],
]),

D('santjordi', '🌹', 'La Sant Jordi', 'A2', { A: 'Librera', B: 'Tú' },
  'Le 23 avril, les rues de Barcelone se remplissent de stands de livres et de roses. Tu cherches un cadeau pour ta colocataire.', `
B|¡Hola! ¡Cuánta gente hay hoy en la calle!|Bonjour ! Qu'est-ce qu'il y a comme monde dans la rue aujourd'hui !
A|¡Es Sant Jordi! Es el día más bonito del año en Barcelona. ¿Buscas algún libro?|C'est la Sant Jordi ! C'est le plus beau jour de l'année à Barcelone. Tu cherches un livre ?
B|Sí, es para mi compañera de piso. Le gusta mucho la novela negra.|Oui, c'est pour ma colocataire. Elle aime beaucoup les romans policiers.
A|Entonces te recomiendo este. Es de un autor barcelonés y pasa en el barrio del Raval.|Alors je te conseille celui-ci. Il est d'un auteur barcelonais et ça se passe dans le quartier du Raval.
B|¡Qué buena pinta! ¿Está en castellano o en catalán?|Il a l'air super ! Il est en espagnol ou en catalan ?
A|Lo tenemos en los dos idiomas.|On l'a dans les deux langues.
B|En castellano, por favor. Mi catalán todavía no es tan bueno.|En espagnol, s'il te plaît. Mon catalan n'est pas encore assez bon.
A|Hoy tiene un diez por ciento de descuento. Son diecinueve euros. ¿Te lo envuelvo para regalo?|Aujourd'hui, il y a dix pour cent de réduction. Ça fait dix-neuf euros. Je te fais un paquet cadeau ?
B|Sí, por favor. ¿Y dónde puedo comprar una rosa?|Oui, s'il te plaît. Et où est-ce que je peux acheter une rose ?
A|En el puesto de al lado. Muchas asociaciones venden rosas para recaudar dinero.|Au stand d'à côté. Beaucoup d'associations vendent des roses pour récolter de l'argent.
B|¿Es verdad que antes los chicos regalaban una rosa y las chicas un libro?|C'est vrai qu'avant, les garçons offraient une rose et les filles un livre ?
A|Sí, era así, pero ahora cada uno regala lo que quiere. ¡Lo importante es regalar!|Oui, c'était comme ça, mais maintenant chacun offre ce qu'il veut. L'important, c'est d'offrir !
B|Me encanta esta tradición. ¡Gracias y feliz Sant Jordi!|J'adore cette tradition. Merci et bonne Sant Jordi !
A|¡Igualmente! Que lo disfrute tu compañera.|Toi aussi ! Que ta colocataire en profite bien.
`, `
el puesto|le stand
la novela negra|le roman policier
tener buena pinta|avoir l'air bon, prometteur
el descuento|la réduction
envolver para regalo|faire un paquet cadeau
recaudar dinero|récolter de l'argent
`, [
  ['Quel genre de livre la colocataire aime-t-elle ?', ['Les romans policiers', 'La poésie', 'Les livres de cuisine'], 0],
  ['Combien coûte le livre ?', ['19 €', '10 €', '29 €'], 0],
  ['Qui vend souvent les roses ?', ['Des associations', 'La mairie', 'Seulement les libraires'], 0],
]),

D('fianza', '🔑', 'Récupérer sa caution', 'B2', { A: 'Casera', B: 'Tú' },
  'Fin juin, tu quittes l’appartement. La propriétaire vient vérifier son état avant de te rendre la caution.', `
A|Bueno, vamos a ver cómo está el piso.|Bon, voyons dans quel état est l'appartement.
B|Lo he limpiado todo a fondo esta mañana.|J'ai tout nettoyé à fond ce matin.
A|Sí, se nota. La cocina está impecable. Pero ¿qué es esta mancha en la pared?|Oui, ça se voit. La cuisine est impeccable. Mais qu'est-ce que c'est que cette tache sur le mur ?
B|Ya estaba cuando llegué. La apuntamos en el inventario que firmamos en enero, ¿no se acuerda?|Elle y était déjà quand je suis arrivé(e). On l'a notée dans l'inventaire qu'on a signé en janvier, vous ne vous souvenez pas ?
A|Ah, puede ser. Déjeme mirar el documento... Sí, aquí está. Tiene razón.|Ah, c'est possible. Laissez-moi regarder le document... Oui, c'est là. Vous avez raison.
B|Además, le mandé fotos el primer día, por si acaso.|En plus, je vous ai envoyé des photos le premier jour, au cas où.
A|Muy bien hecho. ¿Y la persiana de la habitación? No sube bien.|Bien vu. Et le volet de la chambre ? Il ne monte pas bien.
B|Se rompió hace un mes. Se lo dije por WhatsApp y me contestó que lo arreglaría el técnico.|Il s'est cassé il y a un mois. Je vous l'ai dit par WhatsApp et vous m'avez répondu que le technicien le réparerait.
A|Es verdad, se me olvidó llamarlo. Eso es cosa mía, no se preocupe.|C'est vrai, j'ai oublié de l'appeler. Ça, c'est pour moi, ne vous inquiétez pas.
B|Entonces, ¿cuándo me devolverá la fianza?|Alors, quand est-ce que vous me rendrez la caution ?
A|Tengo que descontar la última factura de la luz, que todavía no ha llegado.|Je dois déduire la dernière facture d'électricité, qui n'est pas encore arrivée.
B|De acuerdo, pero le agradecería que me la devolviera antes de finales de julio.|D'accord, mais je vous serais reconnaissant(e) de me la rendre avant la fin juillet.
A|Sin problema. En cuanto llegue la factura, le hago una transferencia.|Pas de problème. Dès que la facture arrive, je vous fais un virement.
B|Perfecto. Aquí tiene las llaves. ¡Ha sido un placer vivir aquí!|Parfait. Voici les clés. Ça a été un plaisir de vivre ici !
`, `
la fianza|la caution
limpiar a fondo|nettoyer à fond
la mancha|la tache
el inventario|l'inventaire (état des lieux)
la persiana|le volet roulant
descontar|déduire
la transferencia|le virement
`, [
  ['La tache sur le mur…', ['était déjà là à l’arrivée', 'a été faite par la personne', 'n’existe pas'], 0],
  ['Pourquoi la propriétaire garde-t-elle encore la caution ?', ['Elle attend la dernière facture d’électricité', 'Le volet est cassé', 'Le ménage n’est pas fait'], 0],
  ['Comment la caution sera-t-elle rendue ?', ['Par virement', 'En espèces', 'Par chèque'], 0],
]),

D('despedida', '👋', 'Au revoir, Barcelone', 'B1', { A: 'Marta', B: 'Tú' },
  'C’est ton dernier soir à Barcelone. Tu prends un dernier verre avec Marta, en terrasse, sur la plaça del Sol à Gràcia.', `
A|No me puedo creer que te vayas mañana. ¡Qué rápido han pasado estos seis meses!|Je n'arrive pas à croire que tu partes demain. Ces six mois sont passés si vite !
B|Ya ves. Parece que fue ayer cuando llegué con mi maleta sin saber decir casi nada.|Eh oui. On dirait que c'était hier, quand je suis arrivé(e) avec ma valise sans savoir dire presque rien.
A|¡Y mírate ahora! Hablas español de maravilla... bueno, casi.|Et regarde-toi maintenant ! Tu parles espagnol à merveille... enfin, presque.
B|Gracias a vosotros. Si no os hubiera conocido, no habría aprendido tanto.|Grâce à vous. Si je ne vous avais pas rencontrés, je n'aurais pas autant appris.
A|¿Qué es lo que más vas a echar de menos?|Qu'est-ce qui va te manquer le plus ?
B|Muchas cosas: el mar, las terrazas, el vermut de los domingos... y a vosotros, claro.|Plein de choses : la mer, les terrasses, le vermouth du dimanche... et vous, bien sûr.
A|Tienes que prometerme que volverás pronto.|Tu dois me promettre que tu reviendras vite.
B|Te lo prometo. Y tú tienes que venir a verme a Francia.|Promis. Et toi, tu dois venir me voir en France.
A|¡Hecho! Cuando tenga vacaciones, te aviso.|Marché conclu ! Quand j'aurai des vacances, je te préviens.
B|Ojalá pudiera quedarme un año más...|Si seulement je pouvais rester un an de plus...
A|¿Y por qué no? Siempre puedes buscar trabajo aquí.|Et pourquoi pas ? Tu peux toujours chercher du travail ici.
B|No te digo que no... ¡Quién sabe!|Je ne dis pas non... Qui sait !
A|Bueno, brindemos: ¡por Barcelona y por los reencuentros!|Bon, trinquons : à Barcelone et aux retrouvailles !
B|¡Por Barcelona! Y que no se pierda la costumbre de hablar en español.|À Barcelone ! Et qu'on ne perde pas l'habitude de parler espagnol.
`, `
parece que fue ayer|on dirait que c'était hier
echar de menos|manquer (quelqu'un, quelque chose)
prometer|promettre
¡hecho!|marché conclu !
avisar|prévenir
el reencuentro|les retrouvailles
`, [
  ['Combien de temps la personne est-elle restée à Barcelone ?', ['6 mois', '1 an', '3 mois'], 0],
  ['Que promet Marta ?', ['De prévenir quand elle aura des vacances', 'De venir à l’aéroport demain', 'De lui écrire en catalan'], 0],
  ['« Ojalá pudiera quedarme un año más » veut dire…', ['Si seulement je pouvais rester un an de plus', 'Je vais rester un an de plus', 'Je ne veux pas rester'], 0],
]),

];

const DIALOGUE_BY_ID = new Map(DIALOGUES.map(d => [d.id, d]));
