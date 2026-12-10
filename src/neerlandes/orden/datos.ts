// Frases para practicar el orden de las palabras, agrupadas por la estructura
// que entrenan. Están pensadas para el error típico de quien piensa en inglés:
// poner el sujeto antes del verbo cuando no toca y dejar el verbo en medio
// cuando debería ir al final.
//
// Cómo se escribe cada frase:
// - codigo: su código permanente (O12). Con él se revisa y de él sale su id,
//   así que corregir la frase no le quita el historial. Una frase nueva lleva
//   el siguiente número libre; un código no se cambia ni se reutiliza (ver
//   ids-fijos.ts).
// - fichas: los trozos que se ordenan, separados por «|», tal como van en mitad
//   de frase (la mayúscula inicial y el punto los pone la app).
// - final: «?» en las preguntas.
// - otras: otras formas buenas de decirla. Las que usan las mismas fichas valen
//   también al ordenar; todas valen al traducir. Al dictar solo vale la que suena.
//   Las formas tónicas del sujeto (wij por we, mij por me, zij por ze al principio)
//   no hace falta apuntarlas: al traducir se añaden solas (conFormasTonicas).
//   jij, jou y jouw por je sí hay que apuntarlas, porque je es sujeto, objeto o
//   posesivo según la frase.
// - pista: lo que se enseña al traducir para que salga la estructura.
//
// Pendiente de revisión por una persona nativa (ver docs/revision.md).

/** Todas las combinaciones de unas partes: combinar(['kun', 'kan'], ['je', 'jij'], ['helpen']) da «kun je helpen», «kun jij helpen», «kan je helpen» y «kan jij helpen». Una parte vacía no deja hueco. */
function combinar(...partes: readonly (readonly string[])[]): string[] {
  return partes.reduce<string[]>((frases, opciones) => frases.flatMap((f) => opciones.map((o) => [f, o].filter((x) => x !== '').join(' '))), ['']);
}

// Los grupos se abren en este orden. Lo nuevo va al final: un grupo metido en medio cerraría lo nuevo de los de
// detrás a quien ya los había empezado, hasta ver el grupo metido entero (gruposDesbloqueados).
export const GRUPOS_ORDEN = ['inversion', 'modal', 'perfectum', 'separables', 'niet', 'preguntas', 'subordinada', 'subordinada-delante', 'conectores', 'futuro', 'om-te', 'relativas', 'er'] as const;

export type GrupoOrden = (typeof GRUPOS_ORDEN)[number];

export const NOMBRES_GRUPO_ORDEN: Readonly<Record<GrupoOrden, string>> = {
  inversion: 'Inversión',
  modal: 'Verbos modales',
  perfectum: 'Perfectum',
  separables: 'Verbos separables',
  niet: '«Niet» y «geen»',
  preguntas: 'Preguntas',
  subordinada: 'Subordinadas',
  'subordinada-delante': 'Subordinada delante',
  conectores: 'Conectores',
  futuro: 'Futuro',
  'om-te': '«Om … te»',
  relativas: 'Relativas',
  er: '«Er»',
};

/** La regla de cada grupo, en una o dos frases, para presentarla y recordarla al corregir. */
export const REGLAS_ORDEN: Readonly<Record<GrupoOrden, string>> = {
  inversion:
    'Si la frase empieza por algo que no es el sujeto («morgen, vandaag, in het weekend…»), el verbo va en segunda posición y el sujeto justo detrás. En inglés se dice “Now I have time”; en neerlandés, «Nu heb ik tijd». «En», «maar» y «want» no cuentan: detrás va el orden normal («want ik ben moe»).',
  modal:
    'Con «willen», «kunnen», «moeten», «mogen», «zullen» o «gaan» + infinitivo, ese verbo va en segunda posición (en primera si es una pregunta de sí o no: «Kun je me helpen?») y el infinitivo se va al final.',
  perfectum:
    'En el perfectum, «hebben» o «zijn» van en segunda posición (en primera si es una pregunta de sí o no: «Heb je al gegeten?») y el participio se va al final de la frase.',
  separables:
    'En los verbos separables («opbellen, opstaan, meenemen…»), cuando el verbo va conjugado en la frase principal, en presente o en pasado, la partícula se separa y se va al final. Un complemento con preposición puede ir aún detrás: «ik bel je op na het eten». Con un modal o en una subordinada va pegada al verbo: «Ik wil je opbellen», «omdat ik je opbel».',
  niet: '«Niet» va detrás del verbo, de las palabras que dicen cuándo («morgen, vandaag, vanavond…») y del objeto definido («de film, mijn fiets, het, hem»), pero delante del participio, del infinitivo, de la partícula, del adjetivo y del lugar. Con un sustantivo sin artículo o con «een», se usa «geen».',
  preguntas:
    'En las preguntas el verbo va primero, o justo detrás de la palabra interrogativa («wat, waar, hoe…»). Si el sujeto es «jij» o «je» y va detrás del verbo, el verbo pierde la -t: «Drink jij koffie?». Si «je» es “tu”, la -t se queda: «Waar werkt je vriend?».',
  subordinada:
    'Después de «dat», «omdat», «als», «of» (si), «waar»… el verbo conjugado se va al final de esa parte de la frase: «omdat ik moe ben». Si hay también un infinitivo o un participio, los verbos van juntos al final: «dat ik morgen moet werken», «dat ik het heb gezien» o «dat ik het gezien heb».',
  'subordinada-delante':
    'Si la frase empieza por la subordinada, esa subordinada ocupa la primera posición y se cierra con una coma: la principal sigue con el verbo y después el sujeto («Als het regent, neem ik de tram»).',
  conectores:
    'Hay dos clases de conectores. «En», «maar», «of», «want» y «dus» unen dos frases principales y no cambian el orden: «want het regent». «Omdat», «dat», «als», «terwijl», «hoewel», «voordat», «nadat» y «zodat» abren una subordinada y mandan el verbo conjugado al final: «omdat het regent». Detrás de «dus» también puede ir el verbo: «dus gaan we».',
  futuro:
    'Para el futuro casi siempre basta el presente con una palabra de tiempo: «Morgen werk ik thuis». Para lo que vas a hacer, «gaan» + infinitivo; para prometer, predecir o proponer, «zullen» + infinitivo. Con los dos, el infinitivo se va al final, como con los modales.',
  'om-te':
    'Para decir “para” + infinitivo se usa «om … te» + infinitivo: primero «om», después lo demás y al final «te» con el infinitivo: «Ik leer Nederlands om met mijn buren te praten». En inglés lo demás va detrás (“to talk with my neighbours”); en neerlandés, delante de «te». Con un separable, «te» va entre la partícula y el verbo: «om op te staan».',
  relativas:
    '«Die» y «dat» son el “que” de “la mujer que…”. Con una palabra de «de» y con todos los plurales, «die»; con una palabra de «het» en singular, «dat», también con «een»: «een huis dat…». La relativa es una subordinada: su verbo conjugado se va al final («de vrouw die naast ons woont»).',
  er: 'Para decir “hay” se usa «er is» con una cosa y «er zijn» con varias: «Er is nog tijd», «Er zijn twee problemen». Como en inglés “there is”, pero con el verbo en segunda posición: si empiezas por otra cosa, «er» va justo detrás del verbo («Vandaag is er markt»). Con una cosa que está de pie o tumbada se dice a menudo «er staat» o «er ligt». «Er» también es “allí” para un sitio ya dicho: «Amsterdam? Ik woon er al jaren».',
};

export interface DatosFrase {
  /** Código permanente para revisarlo y para su id (ver ids-fijos.ts): no cambia aunque cambie el texto. */
  readonly codigo: string;
  readonly grupo: GrupoOrden;
  readonly fichas: string;
  readonly es: string;
  readonly final?: '.' | '?';
  readonly otras?: readonly string[];
  readonly pista?: string;
}

export const FRASES: readonly DatosFrase[] = [
  // Inversión
  { codigo: 'O1', grupo: 'inversion', fichas: 'morgen|ga|ik|naar mijn schoonouders', es: 'Mañana voy a casa de mis suegros.', otras: ['ik ga morgen naar mijn schoonouders'], pista: 'Empieza por «Morgen».' },
  { codigo: 'O2', grupo: 'inversion', fichas: 'vandaag|werk|ik|thuis', es: 'Hoy trabajo en casa.', otras: ['ik werk vandaag thuis'], pista: 'Empieza por «Vandaag».' },
  {
    codigo: 'O3',
    grupo: 'inversion',
    fichas: 'in het weekend|fietsen|we|vaak naar het strand',
    es: 'El fin de semana vamos a menudo en bici a la playa.',
    otras: [
      'we fietsen in het weekend vaak naar het strand',
      'in het weekend gaan we vaak met de fiets naar het strand',
      'we gaan in het weekend vaak met de fiets naar het strand',
      'in het weekend gaan we vaak op de fiets naar het strand',
      'we gaan in het weekend vaak op de fiets naar het strand',
    ],
    pista: 'Empieza por «In het weekend»; usa «fietsen».',
  },
  { codigo: 'O4', grupo: 'inversion', fichas: "'s avonds|kijken|we|samen een serie", es: 'Por la noche vemos una serie juntos.', otras: ["we kijken 's avonds samen een serie", "'s avonds kijken we samen naar een serie", "we kijken 's avonds samen naar een serie"], pista: "Empieza por «'s Avonds»." },
  { codigo: 'O5', grupo: 'inversion', fichas: 'gisteren|was|het|heel koud', es: 'Ayer hizo mucho frío.', otras: ['het was gisteren heel koud', 'gisteren was het erg koud', 'het was gisteren erg koud'], pista: 'Empieza por «Gisteren».' },
  { codigo: 'O6', grupo: 'inversion', fichas: 'na het eten|drinken|we|koffie', es: 'Después de comer tomamos café.', otras: ['we drinken na het eten koffie', 'we drinken koffie na het eten'], pista: 'Empieza por «Na het eten».' },
  {
    codigo: 'O7',
    grupo: 'inversion',
    fichas: 'volgende week|heb|ik|een afspraak bij de tandarts',
    es: 'La semana que viene tengo cita con el dentista.',
    otras: ['ik heb volgende week een afspraak bij de tandarts'],
    pista: 'Empieza por «Volgende week».',
  },
  { codigo: 'O8', grupo: 'inversion', fichas: 'meestal|eten|we|om zes uur', es: 'Normalmente cenamos a las seis.', otras: ['we eten meestal om zes uur', 'om zes uur eten we meestal'], pista: 'Empieza por «Meestal».' },

  // Verbos modales
  { codigo: 'O9', grupo: 'modal', fichas: 'ik|wil|morgen|een nieuwe fiets|kopen', es: 'Mañana quiero comprar una bici nueva.', otras: ['morgen wil ik een nieuwe fiets kopen'], pista: 'Con «willen»: el infinitivo al final.' },
  {
    codigo: 'O10',
    grupo: 'modal',
    fichas: 'kun|je|het zout|even|aangeven',
    es: '¿Puedes pasarme la sal?',
    final: '?',
    // Kun o kan, je o jij, con me o sin él y con even en un sitio u otro o sin él: todas valen.
    otras: combinar(['kun', 'kan'], ['je', 'jij'], ['', 'me'], ['het zout even', 'even het zout', 'het zout'], ['aangeven']).filter((f) => f !== 'kun je het zout even aangeven'),
    pista: 'Empieza por «Kun je»; usa «aangeven».',
  },
  { codigo: 'O11', grupo: 'modal', fichas: 'we|moeten|om acht uur|bij mijn ouders|zijn', es: 'Tenemos que estar en casa de mis padres a las ocho.', otras: ['om acht uur moeten we bij mijn ouders zijn'], pista: 'Con «moeten».' },
  { codigo: 'O12', grupo: 'modal', fichas: 'ik|ga|vanavond|voor iedereen|koken', es: 'Esta noche voy a cocinar para todos.', otras: ['vanavond ga ik voor iedereen koken'], pista: 'Con «gaan» + infinitivo.' },
  { codigo: 'O13', grupo: 'modal', fichas: 'mag|ik|je|iets|vragen', es: '¿Puedo preguntarte una cosa?', final: '?', otras: ['mag ik je wat vragen', 'mag ik jou iets vragen', 'mag ik jou wat vragen'], pista: 'Empieza por «Mag ik».' },
  { codigo: 'O14', grupo: 'modal', fichas: 'jullie|kunnen|bij ons|blijven slapen', es: 'Podéis quedaros a dormir en nuestra casa.', pista: 'Con «kunnen» y «blijven slapen».' },
  { codigo: 'O15', grupo: 'modal', fichas: 'ik|wil|elke dag|Nederlands|spreken', es: 'Quiero hablar neerlandés todos los días.', otras: ['elke dag wil ik Nederlands spreken', 'ik wil iedere dag Nederlands spreken', 'iedere dag wil ik Nederlands spreken'], pista: 'Con «willen».' },
  { codigo: 'O16', grupo: 'modal', fichas: 'zullen we|morgen|naar de markt|gaan', es: '¿Vamos mañana al mercado?', final: '?', pista: 'Empieza por «Zullen we».' },

  // Perfectum
  { codigo: 'O17', grupo: 'perfectum', fichas: 'ik|heb|gisteren|de hele dag|gewerkt', es: 'Ayer trabajé todo el día.', otras: ['gisteren heb ik de hele dag gewerkt'], pista: 'En perfectum, con «werken».' },
  { codigo: 'O18', grupo: 'perfectum', fichas: 'we|zijn|in het weekend|naar Utrecht|gegaan', es: 'El fin de semana fuimos a Utrecht.', otras: ['in het weekend zijn we naar Utrecht gegaan'], pista: 'En perfectum, con «gaan».' },
  { codigo: 'O19', grupo: 'perfectum', fichas: 'heb|je|goed|geslapen', es: '¿Has dormido bien?', final: '?', otras: ['heb jij goed geslapen'], pista: 'En perfectum, con «slapen».' },
  { codigo: 'O20', grupo: 'perfectum', fichas: 'ik|heb|mijn sleutels|vergeten', es: 'Me he olvidado las llaves.', otras: ['ik ben mijn sleutels vergeten'], pista: 'En perfectum, con «vergeten».' },
  { codigo: 'O21', grupo: 'perfectum', fichas: 'mijn schoonmoeder|heeft|een taart|gebakken', es: 'Mi suegra ha hecho una tarta.', pista: 'En perfectum, con «bakken».' },
  { codigo: 'O22', grupo: 'perfectum', fichas: 'ze|zijn|vorig jaar|naar Spanje|verhuisd', es: 'Se mudaron a España el año pasado.', otras: ['vorig jaar zijn ze naar Spanje verhuisd', 'vorig jaar zijn zij naar Spanje verhuisd'], pista: 'En perfectum, con «verhuizen».' },
  { codigo: 'O23', grupo: 'perfectum', fichas: 'we|hebben|veel|gelachen', es: 'Nos hemos reído mucho.', pista: 'En perfectum, con «lachen».' },
  { codigo: 'O24', grupo: 'perfectum', fichas: 'hij|is|om tien uur|thuisgekomen', es: 'Llegó a casa a las diez.', otras: ['om tien uur is hij thuisgekomen'], pista: 'En perfectum, con «thuiskomen»; él es «hij».' },

  // Verbos separables
  // Sin op también vale: bellen es llamar por teléfono, igual que opbellen.
  {
    codigo: 'O25',
    grupo: 'separables',
    fichas: 'ik|bel|je|morgen|op',
    es: 'Te llamo mañana.',
    otras: ['morgen bel ik je op', 'ik bel jou morgen op', 'morgen bel ik jou op', 'ik bel je morgen', 'morgen bel ik je', 'ik bel jou morgen', 'morgen bel ik jou'],
    pista: 'Con «opbellen».',
  },
  { codigo: 'O26', grupo: 'separables', fichas: 'hoe laat|sta|je|op', es: '¿A qué hora te levantas?', final: '?', otras: ['hoe laat sta jij op'], pista: 'Con «opstaan».' },
  { codigo: 'O27', grupo: 'separables', fichas: 'neem|jij|de wijn|mee', es: '¿Traes tú el vino?', final: '?', otras: ['neem je de wijn mee'], pista: 'Con «meenemen».' },
  { codigo: 'O28', grupo: 'separables', fichas: 'de trein|komt|om vijf uur|aan', es: 'El tren llega a las cinco.', otras: ['om vijf uur komt de trein aan', 'de trein komt aan om vijf uur'], pista: 'Con «aankomen».' },
  { codigo: 'O29', grupo: 'separables', fichas: 'we|ruimen|na het eten|de keuken|op', es: 'Después de comer recogemos la cocina.', otras: ['na het eten ruimen we de keuken op', 'we ruimen de keuken na het eten op', 'we ruimen de keuken op na het eten'], pista: 'Con «opruimen».' },
  { codigo: 'O30', grupo: 'separables', fichas: 'ik|nodig|mijn vrienden|voor zaterdag|uit', es: 'Invito a mis amigos para el sábado.', otras: ['ik nodig mijn vrienden uit voor zaterdag'], pista: 'Con «uitnodigen».' },
  { codigo: 'O31', grupo: 'separables', fichas: 'wanneer|kom|je|terug', es: '¿Cuándo vuelves?', final: '?', otras: ['wanneer kom jij terug'], pista: 'Con «terugkomen».' },
  { codigo: 'O32', grupo: 'separables', fichas: 'ze|legt|het|nog een keer|uit', es: 'Ella lo explica otra vez.', otras: ['zij legt het nog een keer uit', 'ze legt het nog eens uit', 'ze legt het opnieuw uit', 'ze legt het weer uit'], pista: 'Con «uitleggen».' },

  // Niet y geen
  { codigo: 'O33', grupo: 'niet', fichas: 'ik|kom|morgen|niet', es: 'Mañana no vengo.', otras: ['morgen kom ik niet'], pista: 'Con «niet».' },
  { codigo: 'O34', grupo: 'niet', fichas: 'ik|heb|het|niet|gezien', es: 'No lo he visto.', otras: ['ik heb hem niet gezien', 'dat heb ik niet gezien'], pista: 'Con «niet».' },
  { codigo: 'O35', grupo: 'niet', fichas: 'dat|is|niet|waar', es: 'Eso no es verdad.', pista: 'Con «niet».' },
  { codigo: 'O36', grupo: 'niet', fichas: 'we|gaan|vanavond|niet|uit', es: 'Esta noche no salimos.', otras: ['vanavond gaan we niet uit'], pista: 'Con «uitgaan» y «niet».' },
  { codigo: 'O37', grupo: 'niet', fichas: 'ik|begrijp|het|niet', es: 'No lo entiendo.', otras: ['ik snap het niet', 'dat begrijp ik niet', 'dat snap ik niet'], pista: 'Con «niet».' },
  { codigo: 'O38', grupo: 'niet', fichas: 'hij|wil|niet|meekomen', es: 'No quiere venir con nosotros.', otras: ['hij wil niet met ons meekomen'], pista: 'Con «meekomen» y «niet»; él es «hij».' },
  { codigo: 'O39', grupo: 'niet', fichas: 'ik|heb|vandaag|geen tijd', es: 'Hoy no tengo tiempo.', otras: ['vandaag heb ik geen tijd'], pista: 'Con «geen».' },
  { codigo: 'O40', grupo: 'niet', fichas: 'ik|woon|niet|in het centrum', es: 'No vivo en el centro.', pista: 'Con «niet».' },

  // Preguntas
  { codigo: 'O41', grupo: 'preguntas', fichas: 'werk|jij|morgen', es: '¿Trabajas mañana?', final: '?', otras: ['werk je morgen'], pista: 'Con «jij» detrás del verbo.' },
  { codigo: 'O42', grupo: 'preguntas', fichas: 'waar|woont|je zus', es: '¿Dónde vive tu hermana?', final: '?', otras: ['waar woont jouw zus'] },
  { codigo: 'O43', grupo: 'preguntas', fichas: 'wat|ga|je|dit weekend|doen', es: '¿Qué vas a hacer este fin de semana?', final: '?', otras: ['wat ga jij dit weekend doen'] },
  { codigo: 'O44', grupo: 'preguntas', fichas: 'heb|je|zin|in koffie', es: '¿Te apetece un café?', final: '?', otras: ['heb jij zin in koffie', 'heb je zin in een kopje koffie', 'heb jij zin in een kopje koffie'], pista: 'Con «zin hebben in».' },
  { codigo: 'O45', grupo: 'preguntas', fichas: 'hoe|gaat|het|met je moeder', es: '¿Qué tal está tu madre?', final: '?', otras: ['hoe gaat het met jouw moeder', 'hoe is het met je moeder', 'hoe is het met jouw moeder'] },
  { codigo: 'O46', grupo: 'preguntas', fichas: 'kom|jij|ook|naar het feest', es: '¿Tú también vienes a la fiesta?', final: '?', otras: ['kom je ook naar het feest'] },
  { codigo: 'O47', grupo: 'preguntas', fichas: 'hoelang|woon|je|al|in Nederland', es: '¿Cuánto tiempo llevas viviendo en los Países Bajos?', final: '?', otras: ['hoelang woon jij al in Nederland', 'hoe lang woon je al in Nederland', 'hoe lang woon jij al in Nederland'], pista: 'Con «hoelang… al».' },
  { codigo: 'O48', grupo: 'preguntas', fichas: 'waarom|lach|je', es: '¿Por qué te ríes?', final: '?', otras: ['waarom lach jij'] },

  // Subordinadas
  { codigo: 'O49', grupo: 'subordinada', fichas: 'ik blijf thuis|omdat|ik|niet lekker|ben', es: 'Me quedo en casa porque no me encuentro bien.', pista: 'Con «omdat» y «niet lekker zijn».' },
  { codigo: 'O50', grupo: 'subordinada', fichas: 'ik denk|dat|het|morgen|gaat regenen', es: 'Creo que mañana va a llover.', pista: 'Con «dat».' },
  { codigo: 'O51', grupo: 'subordinada', fichas: 'weet je|of|ze|vanavond|komt', es: '¿Sabes si viene esta noche?', final: '?', otras: ['weet jij of ze vanavond komt', 'weet je of zij vanavond komt', 'weet jij of zij vanavond komt'], pista: 'Con «of»; ella es «ze».' },
  { codigo: 'O52', grupo: 'subordinada', fichas: 'ze zegt|dat|ze|geen tijd|heeft', es: 'Dice que no tiene tiempo.', otras: ['zij zegt dat ze geen tijd heeft', 'ze zegt dat zij geen tijd heeft'], pista: 'Con «dat»; ella es «ze».' },
  { codigo: 'O53', grupo: 'subordinada', fichas: 'ik bel je|als|ik|thuis|ben', es: 'Te llamo cuando esté en casa.', otras: [
      'als ik thuis ben, bel ik je',
      'ik bel je op als ik thuis ben',
      'als ik thuis ben, bel ik je op',
      'ik bel jou als ik thuis ben',
      'als ik thuis ben, bel ik jou',
      'ik bel jou op als ik thuis ben',
      'als ik thuis ben, bel ik jou op',
    ], pista: 'Con «als».' },
  { codigo: 'O54', grupo: 'subordinada', fichas: 'hij weet niet|waar|de sleutels|liggen', es: 'No sabe dónde están las llaves.', pista: 'Con «waar»; él es «hij»; las llaves «liggen».' },
  { codigo: 'O55', grupo: 'subordinada', fichas: 'ik ben blij|dat|jullie|er|zijn', es: 'Me alegro de que estéis aquí.', pista: 'Con «dat» y «er zijn».' },
  { codigo: 'O56', grupo: 'subordinada', fichas: 'we gaan naar binnen|omdat|het|koud|is', es: 'Entramos porque hace frío.', pista: 'Con «omdat».' },

  // Subordinada delante
  { codigo: 'O57', grupo: 'subordinada-delante', fichas: 'als ik tijd heb,|kom|ik|langs', es: 'Si tengo tiempo, me paso.', otras: ['ik kom langs als ik tijd heb'], pista: 'Empieza por «Als»; usa «langskomen».' },
  {
    codigo: 'O58',
    grupo: 'subordinada-delante',
    fichas: 'toen ik in Spanje woonde,|sprak|ik|geen Nederlands',
    es: 'Cuando vivía en España, no hablaba neerlandés.',
    otras: ['ik sprak geen Nederlands toen ik in Spanje woonde'],
    pista: 'Empieza por «Toen».',
  },
  {
    codigo: 'O59',
    grupo: 'subordinada-delante',
    fichas: 'als het mooi weer is,|gaan|we|naar het strand',
    es: 'Si hace buen tiempo, vamos a la playa.',
    otras: [
      'we gaan naar het strand als het mooi weer is',
      'als het lekker weer is, gaan we naar het strand',
      'we gaan naar het strand als het lekker weer is',
      'als het goed weer is, gaan we naar het strand',
      'we gaan naar het strand als het goed weer is',
    ],
    pista: 'Empieza por «Als».',
  },
  { codigo: 'O60', grupo: 'subordinada-delante', fichas: 'omdat het regent,|blijven|we|binnen', es: 'Como llueve, nos quedamos dentro.', otras: ['we blijven binnen omdat het regent'], pista: 'Empieza por «Omdat».' },
  { codigo: 'O61', grupo: 'subordinada-delante', fichas: 'als je wilt,|kunnen|we|samen|koken', es: 'Si quieres, podemos cocinar juntos.', otras: [
      'we kunnen samen koken als je wilt',
      'als je wil, kunnen we samen koken',
      'we kunnen samen koken als je wil',
      'als jij wilt, kunnen we samen koken',
      'we kunnen samen koken als jij wilt',
      'als jij wil, kunnen we samen koken',
      'we kunnen samen koken als jij wil',
    ], pista: 'Empieza por «Als».' },
  {
    codigo: 'O62',
    grupo: 'subordinada-delante',
    fichas: 'nadat we gegeten hebben,|gaan|we|wandelen',
    es: 'Después de comer, vamos a pasear.',
    otras: ['we gaan wandelen nadat we gegeten hebben', 'nadat we hebben gegeten, gaan we wandelen', 'we gaan wandelen nadat we hebben gegeten'],
    pista: 'Empieza por «Nadat».',
  },
  {
    codigo: 'O63',
    grupo: 'subordinada-delante',
    fichas: 'als ik slaap heb,|spreek|ik|slechter Nederlands',
    es: 'Cuando tengo sueño, hablo peor neerlandés.',
    otras: ['ik spreek slechter Nederlands als ik slaap heb'],
    pista: 'Empieza por «Als»; tener sueño es «slaap hebben».',
  },
  {
    codigo: 'O64',
    grupo: 'subordinada-delante',
    fichas: 'zodra ik thuis ben,|stuur|ik|je|een berichtje',
    es: 'En cuanto esté en casa, te mando un mensaje.',
    otras: [
      'ik stuur je een berichtje zodra ik thuis ben',
      'zodra ik thuis ben, stuur ik je een bericht',
      'ik stuur je een bericht zodra ik thuis ben',
      'zodra ik thuis ben, stuur ik jou een berichtje',
      'ik stuur jou een berichtje zodra ik thuis ben',
      'zodra ik thuis ben, stuur ik jou een bericht',
      'ik stuur jou een bericht zodra ik thuis ben',
    ],
    pista: 'Empieza por «Zodra».',
  },
  // Conectores: los que no cambian el orden y los que mandan el verbo al final, mezclados.
  { codigo: 'O65', grupo: 'conectores', fichas: 'ik neem een jas mee,|want|het|is|koud', es: 'Me llevo un abrigo porque hace frío.', otras: ['ik neem een jas mee omdat het koud is'], pista: 'Con «want».' },
  {
    codigo: 'O66',
    grupo: 'conectores',
    fichas: 'ik wil graag komen,|maar|ik|heb|geen tijd',
    es: 'Me gustaría ir, pero no tengo tiempo.',
    otras: ['ik zou graag komen, maar ik heb geen tijd', 'ik wil graag gaan, maar ik heb geen tijd', 'ik zou graag gaan, maar ik heb geen tijd'],
    pista: 'Con «maar»; ir a un sitio con alguien es «komen».',
  },
  { codigo: 'O67', grupo: 'conectores', fichas: 'het regent,|dus|we|blijven|binnen', es: 'Llueve, así que nos quedamos dentro.', otras: ['het regent, dus blijven we binnen'], pista: 'Con «dus».' },
  { codigo: 'O68', grupo: 'conectores', fichas: 'ik zet de verwarming aan|omdat|ik|het koud|heb', es: 'Enciendo la calefacción porque tengo frío.', otras: ['ik zet de verwarming aan, want ik heb het koud'], pista: 'Con «omdat»; tener frío es «het koud hebben».' },
  { codigo: 'O69', grupo: 'conectores', fichas: 'ik lees de krant|terwijl|ik|ontbijt', es: 'Leo el periódico mientras desayuno.', otras: ['terwijl ik ontbijt, lees ik de krant'], pista: 'Con «terwijl».' },
  { codigo: 'O70', grupo: 'conectores', fichas: 'we gaan wandelen|hoewel|het|koud|is', es: 'Vamos a pasear aunque hace frío.', otras: ['hoewel het koud is, gaan we wandelen'], pista: 'Con «hoewel».' },
  {
    codigo: 'O71',
    grupo: 'conectores',
    fichas: 'ik bel je|voordat|de film|begint',
    es: 'Te llamo antes de que empiece la película.',
    otras: combinar(['ik bel'], ['je', 'jou'], ['', 'op'], ['voordat de film begint']).filter((f) => f !== 'ik bel je voordat de film begint').concat(combinar(['voordat de film begint, bel ik'], ['je', 'jou'], ['', 'op'])),
    pista: 'Con «voordat».',
  },
  {
    codigo: 'O72',
    grupo: 'conectores',
    fichas: 'ik spreek langzaam|zodat|iedereen|het|begrijpt',
    es: 'Hablo despacio para que todos lo entiendan.',
    otras: combinar(['ik spreek', 'ik praat'], ['langzaam zodat iedereen het'], ['begrijpt', 'snapt']).filter((f) => f !== 'ik spreek langzaam zodat iedereen het begrijpt'),
    pista: 'Con «zodat».',
  },

  // Futuro: con «gaan» o «zullen»; el presente con una palabra de tiempo también vale.
  {
    codigo: 'O73',
    grupo: 'futuro',
    fichas: 'ik|zal|je|morgen|bellen',
    es: 'Te llamaré mañana.',
    otras: [
      ...combinar(['ik zal', 'ik ga'], ['je', 'jou'], ['morgen'], ['bellen', 'opbellen']),
      ...combinar(['morgen zal ik', 'morgen ga ik'], ['je', 'jou'], ['bellen', 'opbellen']),
      ...combinar(['ik bel'], ['je', 'jou'], ['morgen'], ['', 'op']),
      ...combinar(['morgen bel ik'], ['je', 'jou'], ['', 'op']),
    ].filter((f) => f !== 'ik zal je morgen bellen'),
    pista: 'Es una promesa: con «zullen».',
  },
  {
    codigo: 'O74',
    grupo: 'futuro',
    fichas: 'ik|zal|het|niet|vergeten',
    es: 'No lo olvidaré.',
    otras: ['ik ga het niet vergeten', 'ik vergeet het niet', 'dat zal ik niet vergeten', 'dat vergeet ik niet', 'ik zal dat niet vergeten', 'ik vergeet dat niet'],
    pista: 'Es una promesa: con «zullen».',
  },
  {
    codigo: 'O75',
    grupo: 'futuro',
    fichas: 'we|gaan|volgend jaar|een huis|kopen',
    es: 'El año que viene vamos a comprar una casa.',
    otras: ['volgend jaar gaan we een huis kopen', 'we kopen volgend jaar een huis', 'volgend jaar kopen we een huis'],
    pista: 'Con «gaan».',
  },
  { codigo: 'O76', grupo: 'futuro', fichas: 'het|gaat|morgen|regenen', es: 'Mañana va a llover.', otras: ['morgen gaat het regenen', 'het regent morgen', 'morgen regent het'], pista: 'Con «gaan».' },
  {
    codigo: 'O77',
    grupo: 'futuro',
    fichas: 'zullen|we|vanavond|pizza|bestellen',
    es: '¿Pedimos pizza esta noche?',
    final: '?',
    otras: combinar(['zullen we', 'gaan we'], ['vanavond'], ['pizza', 'een pizza', "pizza's"], ['bestellen']).filter((f) => f !== 'zullen we vanavond pizza bestellen').concat(['bestellen we vanavond pizza', 'bestellen we vanavond een pizza']),
    pista: 'Es una propuesta: empieza por «Zullen we».',
  },
  {
    codigo: 'O78',
    grupo: 'futuro',
    fichas: 'ik|ga|na de zomer|een nieuwe baan|zoeken',
    es: 'Después del verano voy a buscar un trabajo nuevo.',
    otras: [
      ...combinar(['ik ga na de zomer'], ['een nieuwe baan', 'een andere baan', 'nieuw werk', 'ander werk'], ['zoeken']),
      ...combinar(['na de zomer ga ik'], ['een nieuwe baan', 'een andere baan', 'nieuw werk', 'ander werk'], ['zoeken']),
      ...combinar(['ik zoek na de zomer', 'na de zomer zoek ik'], ['een nieuwe baan', 'een andere baan', 'nieuw werk', 'ander werk']),
    ].filter((f) => f !== 'ik ga na de zomer een nieuwe baan zoeken'),
    pista: 'Con «gaan».',
  },

  // Om … te
  { codigo: 'O79', grupo: 'om-te', fichas: 'ik spaar geld|om|een huis|te kopen', es: 'Ahorro dinero para comprar una casa.', pista: 'Con «om … te».' },
  {
    codigo: 'O80',
    grupo: 'om-te',
    fichas: 'ik ga naar de sportschool|om|fit|te worden',
    es: 'Voy al gimnasio para ponerme en forma.',
    otras: ['ik ga naar de gym om fit te worden'],
    pista: 'Con «om … te»; ponerse en forma es «fit worden».',
  },
  { codigo: 'O81', grupo: 'om-te', fichas: 'ik bel mijn moeder|om|haar|te feliciteren', es: 'Llamo a mi madre para felicitarla.', otras: ['ik bel mijn moeder op om haar te feliciteren'], pista: 'Con «om … te».' },
  {
    codigo: 'O82',
    grupo: 'om-te',
    fichas: 'we gaan naar Spanje|om|mijn familie|te bezoeken',
    es: 'Vamos a España para visitar a mi familia.',
    otras: ['we gaan naar Spanje om mijn familie op te zoeken'],
    pista: 'Con «om … te».',
  },
  {
    codigo: 'O83',
    grupo: 'om-te',
    fichas: 'ik zet een wekker|om|vroeg|op te staan',
    es: 'Pongo un despertador para levantarme temprano.',
    otras: ['ik zet de wekker om vroeg op te staan', 'ik zet mijn wekker om vroeg op te staan'],
    pista: 'Con «om … te» y «opstaan».',
  },
  { codigo: 'O84', grupo: 'om-te', fichas: 'het is belangrijk|om|elke dag|te oefenen', es: 'Es importante practicar todos los días.', otras: ['het is belangrijk om iedere dag te oefenen'], pista: 'Con «om … te».' },

  // Relativas
  { codigo: 'O85', grupo: 'relativas', fichas: 'ik heb een vriend|die|in Utrecht|woont', es: 'Tengo un amigo que vive en Utrecht.', pista: 'Con «die».' },
  { codigo: 'O86', grupo: 'relativas', fichas: 'we zoeken een appartement|dat|niet te duur|is', es: 'Buscamos un piso que no sea demasiado caro.', pista: 'Con «dat»: es «het appartement».' },
  {
    codigo: 'O87',
    grupo: 'relativas',
    fichas: 'ik heb nog de sleutels|die|je|me|hebt gegeven',
    es: 'Todavía tengo las llaves que me diste.',
    otras: combinar(['ik heb de sleutels nog', 'ik heb nog de sleutels'], ['die'], ['je', 'jij'], ['me'], ['hebt gegeven', 'gegeven hebt', 'gaf']).filter((f) => f !== 'ik heb nog de sleutels die je me hebt gegeven'),
    pista: 'Con «die»: son las llaves.',
  },
  { codigo: 'O88', grupo: 'relativas', fichas: 'ik lees een boek|dat|over Amsterdam|gaat', es: 'Leo un libro que trata de Ámsterdam.', pista: 'Con «dat»: es «het boek»; tratar de es «gaan over».' },
  { codigo: 'O89', grupo: 'relativas', fichas: 'we hebben buren|die|ons|altijd|helpen', es: 'Tenemos vecinos que siempre nos ayudan.', pista: 'Con «die».' },
  {
    codigo: 'O90',
    grupo: 'relativas',
    fichas: 'waar is het cadeau|dat|ik|voor je|heb gekocht',
    es: '¿Dónde está el regalo que te compré?',
    final: '?',
    otras: combinar(['waar is het cadeau dat ik voor'], ['je', 'jou'], ['heb gekocht', 'gekocht heb', 'kocht']).filter((f) => f !== 'waar is het cadeau dat ik voor je heb gekocht'),
    pista: 'Con «dat»: es «het cadeau».',
  },
  { codigo: 'O91', grupo: 'relativas', fichas: 'ken je de man|die|daar|staat', es: '¿Conoces al hombre que está allí?', final: '?', otras: ['ken jij de man die daar staat'], pista: 'Con «die»; está de pie: «staan».' },

  // Er
  { codigo: 'O92', grupo: 'er', fichas: 'er|is|een probleem|met de trein', es: 'Hay un problema con el tren.', pista: 'Con «er».' },
  {
    codigo: 'O93',
    grupo: 'er',
    fichas: 'er|zijn|veel toeristen|in de stad',
    es: 'Hay muchos turistas en la ciudad.',
    otras: ['in de stad zijn er veel toeristen', 'in de stad zijn veel toeristen', 'er zijn in de stad veel toeristen'],
    pista: 'Con «er».',
  },
  {
    codigo: 'O94',
    grupo: 'er',
    fichas: 'morgen|is|er|een feest|bij ons thuis',
    es: 'Mañana hay una fiesta en nuestra casa.',
    otras: combinar(['morgen is er', 'er is morgen'], ['een feest', 'een feestje'], ['bij ons thuis', 'bij ons']).filter((f) => f !== 'morgen is er een feest bij ons thuis'),
    pista: 'Empieza por «Morgen».',
  },
  { codigo: 'O95', grupo: 'er', fichas: 'er|staat|een fiets|voor de deur', es: 'Hay una bici delante de la puerta.', otras: ['voor de deur staat een fiets'], pista: 'Con «er» y «staan».' },
  { codigo: 'O96', grupo: 'er', fichas: 'is|er|nog|koffie', es: '¿Queda café?', final: '?', otras: ['is er nog wat koffie', 'hebben we nog koffie'], pista: 'Con «er» y «nog».' },
  {
    codigo: 'O97',
    grupo: 'er',
    fichas: 'ik|werk|er|sinds maart',
    es: 'Trabajo allí desde marzo.',
    otras: ['ik werk daar sinds maart', 'sinds maart werk ik er', 'sinds maart werk ik daar', 'daar werk ik sinds maart'],
    pista: 'Allí es «er».',
  },
];
