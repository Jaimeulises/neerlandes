// La gramática para consultar: los temas de los apuntes del alumno, corregidos
// y ordenados, cada uno con su regla, ejemplos y dónde se practica. Es para
// leerla cuando se quiera; la práctica sigue siendo intentar antes de ver
// (decisión 0008), así que ningún ejemplo es una frase que la app pregunte (las
// pruebas lo comprueban).
//
// Cómo se escribe cada tema:
// - codigo: su código permanente (G3) para revisarlo. No se cambia ni se reutiliza (ver ids-fijos.ts).
// - regla, ojo y la tabla: en español, con el neerlandés entre «».
// - ejemplos: frases enteras en neerlandés con su traducción.
// - practica: los grupos de cada parte donde se practica (vacío si ninguno).
//
// Pendiente de revisión por una persona nativa (ver docs/revision.md).

export interface EjemploGramatica {
  readonly nl: string;
  readonly es: string;
}

export interface PracticaDeTema {
  readonly pista: 'orden' | 'verbos' | 'vocabulario';
  /** Los grupos de esa parte; sin grupos, la parte entera. */
  readonly grupos?: readonly string[];
}

export interface TemaGramatica {
  readonly codigo: string;
  readonly id: string;
  readonly titulo: string;
  readonly regla: string;
  readonly ejemplos: readonly EjemploGramatica[];
  /** La primera fila es la cabecera. */
  readonly tabla?: readonly (readonly string[])[];
  /** El error típico de quien piensa en inglés, o un matiz. */
  readonly ojo?: string;
  readonly practica: readonly PracticaDeTema[];
}

export const TEMAS_GRAMATICA: readonly TemaGramatica[] = [
  {
    codigo: 'G1',
    id: 'v2',
    titulo: 'El verbo en segunda posición',
    regla:
      'En la frase principal, el verbo conjugado va siempre en segunda posición. Si la frase no empieza por el sujeto (empieza por un cuándo, un dónde, «daarom» o una subordinada), el sujeto pasa detrás del verbo. Para empezar así sirven «daarom» (por eso), «om die reden» (por esa razón), «in het algemeen» (en general) y «in ieder geval» (en cualquier caso).',
    ejemplos: [
      { nl: 'Ik heb honger.', es: 'Tengo hambre.' },
      { nl: 'Daarom heb ik honger.', es: 'Por eso tengo hambre.' },
      { nl: 'Vandaag heb ik honger.', es: 'Hoy tengo hambre.' },
      { nl: 'In het algemeen eet ik om zeven uur.', es: 'En general ceno a las siete.' },
    ],
    ojo: 'En inglés se dice “Today I am hungry”, con el sujeto delante del verbo. En neerlandés, si la frase empieza por «vandaag», el verbo va antes que el sujeto.',
    practica: [{ pista: 'orden', grupos: ['inversion'] }],
  },
  {
    codigo: 'G2',
    id: 'dos-verbos',
    titulo: 'Dos verbos: el segundo, al final',
    regla:
      'Con «willen», «kunnen», «moeten», «mogen», «gaan» o «zullen», ese verbo va conjugado en segunda posición y el infinitivo se va al final de la frase: sujeto, verbo conjugado, lo demás e infinitivo.',
    ejemplos: [
      { nl: 'Ik wil Nederlands leren.', es: 'Quiero aprender neerlandés.' },
      { nl: 'Ik kan met haar praten.', es: 'Puedo hablar con ella.' },
      { nl: 'Ik moet morgen werken.', es: 'Mañana tengo que trabajar.' },
    ],
    ojo: 'En inglés el infinitivo va pegado al modal (“I must work tomorrow”). En neerlandés, todo lo demás queda en medio y el infinitivo cierra la frase.',
    practica: [{ pista: 'orden', grupos: ['modal'] }],
  },
  {
    codigo: 'G3',
    id: 'om-te',
    titulo: 'Para + infinitivo: «om … te»',
    regla:
      'Para decir para qué: «om», después lo demás y al final «te» con el infinitivo. Con un verbo separable, «te» va entre la partícula y el verbo («om op te staan»). También va detrás de algunos adjetivos: «Het is leuk om…», «Is het mogelijk om…?».',
    ejemplos: [
      { nl: 'Ik leer Nederlands om met mijn buren te praten.', es: 'Aprendo neerlandés para hablar con mis vecinos.' },
      { nl: 'Is het mogelijk om hier te pinnen?', es: '¿Se puede pagar aquí con tarjeta?' },
      { nl: 'Ik ga proberen om het vandaag af te maken.', es: 'Voy a intentar terminarlo hoy.' },
    ],
    ojo: 'En inglés lo demás va detrás (“to talk with my neighbours”). En neerlandés va entre «om» y «te»: «om met mijn buren te praten».',
    practica: [{ pista: 'orden', grupos: ['om-te'] }],
  },
  {
    codigo: 'G4',
    id: 'subordinadas',
    titulo: 'Subordinadas: el verbo al final',
    regla:
      'Estas palabras abren una subordinada y mandan el verbo conjugado al final: «omdat» (porque), «dat» (que), «als» (si, cuando), «wanneer» (cuando), «terwijl» (mientras), «hoewel» (aunque), «voordat» (antes de que), «nadat» (después de que), «zodat» (para que, de modo que) y «of» (si, como en “no sé si viene”). Si hay dos verbos, los dos van juntos al final.',
    ejemplos: [
      { nl: 'Ik ben moe.', es: 'Estoy cansado.' },
      { nl: 'Ik ga naar huis omdat ik moe ben.', es: 'Me voy a casa porque estoy cansado.' },
      { nl: 'Ik denk dat hij Nederlands spreekt.', es: 'Creo que habla neerlandés.' },
      { nl: 'Ik oefen elke dag omdat ik Nederlands wil leren.', es: 'Practico cada día porque quiero aprender neerlandés.' },
    ],
    ojo: '«Als» es “si” y también “cuando” para lo que se repite o lo que va a pasar; «wanneer» también es “cuando”, algo más formal. En las preguntas, «wanneer» es “¿cuándo?” («Wanneer kom je?») y ahí no manda el verbo al final.',
    practica: [{ pista: 'orden', grupos: ['subordinada'] }],
  },
  {
    codigo: 'G5',
    id: 'subordinada-delante',
    titulo: 'Empezar por la subordinada',
    regla:
      'Si la frase empieza por la subordinada, se juntan dos reglas: dentro de la subordinada el verbo va al final, y la subordinada entera ocupa la primera posición, así que la principal sigue con su verbo y después el sujeto.',
    ejemplos: [
      { nl: 'Omdat ik moe ben, ga ik naar huis.', es: 'Como estoy cansado, me voy a casa.' },
      { nl: 'Als ik tijd heb, kom ik morgen.', es: 'Si tengo tiempo, vengo mañana.' },
    ],
    ojo: 'Detrás de la coma, primero el verbo y después el sujeto: «…, ga ik».',
    practica: [{ pista: 'orden', grupos: ['subordinada-delante'] }],
  },
  {
    codigo: 'G6',
    id: 'conectores',
    titulo: 'Conectores: los que cambian el orden y los que no',
    regla:
      'Hay dos grupos. Los que unen dos frases principales no cambian el orden: «en» (y), «maar» (pero), «of» (o), «want» (porque) y «dus» (así que; detrás de «dus» puede ir también el verbo: «dus ga ik»). Los que abren una subordinada mandan el verbo al final: «omdat», «dat», «als», «terwijl», «hoewel» y los demás del tema de las subordinadas. «Want» y «omdat» dicen lo mismo: solo cambia el orden.',
    ejemplos: [
      { nl: 'Ik ben moe, maar ik ga toch werken.', es: 'Estoy cansado, pero voy a trabajar igualmente.' },
      { nl: 'Ik blijf thuis, want ik ben moe.', es: 'Me quedo en casa porque estoy cansado.' },
      { nl: 'Ik blijf thuis omdat ik moe ben.', es: 'Me quedo en casa porque estoy cansado.' },
    ],
    practica: [{ pista: 'orden', grupos: ['conectores'] }],
  },
  {
    codigo: 'G7',
    id: 'pasado-simple',
    titulo: 'Pasado simple (imperfectum)',
    regla:
      'Es el “I went, I worked” del inglés. Los regulares hacen raíz + «-te» o «-de» en singular y «-ten» o «-den» en plural. Si delante de «-en» en el infinitivo va t, k, f, s, ch o p (las consonantes de «’t kofschip»), «-te»; si no, «-de». Los irregulares hay que aprenderlos.',
    tabla: [
      ['Infinitivo', 'Singular', 'Plural'],
      ['«werken»', '«werkte»', '«werkten»'],
      ['«maken»', '«maakte»', '«maakten»'],
      ['«wonen»', '«woonde»', '«woonden»'],
      ['«spelen»', '«speelde»', '«speelden»'],
      ['«zijn»', '«was»', '«waren»'],
      ['«hebben»', '«had»', '«hadden»'],
      ['«gaan»', '«ging»', '«gingen»'],
      ['«komen»', '«kwam»', '«kwamen»'],
      ['«zien»', '«zag»', '«zagen»'],
      ['«krijgen»', '«kreeg»', '«kregen»'],
      ['«denken»', '«dacht»', '«dachten»'],
    ],
    ejemplos: [
      { nl: 'Gisteren werkte ik tot zes uur.', es: 'Ayer trabajé hasta las seis.' },
      { nl: 'Vroeger woonden we in Madrid.', es: 'Antes vivíamos en Madrid.' },
    ],
    ojo: 'Al hablar de lo que has hecho es más normal el perfectum («Ik heb gewerkt»). El pasado simple sale sobre todo al contar una historia y con «was» y «had».',
    practica: [{ pista: 'verbos', grupos: ['pasado'] }],
  },
  {
    codigo: 'G8',
    id: 'perfectum',
    titulo: 'Perfectum: «hebben» o «zijn» + participio',
    regla:
      '«Hebben» o «zijn» va conjugado en segunda posición y el participio, al final. Casi todos van con «hebben»; con «zijn» van los verbos de ir a un sitio y de cambio de estado («gaan», «komen», «worden», «blijven», «opstaan»…). El participio regular es «ge» + raíz + «t» o «d», con la misma regla de «’t kofschip»; si la raíz ya acaba en t o d, no se añade otra.',
    tabla: [
      ['Infinitivo', 'Participio', 'Con'],
      ['«werken»', '«gewerkt»', '«hebben»'],
      ['«maken»', '«gemaakt»', '«hebben»'],
      ['«wonen»', '«gewoond»', '«hebben»'],
      ['«praten»', '«gepraat»', '«hebben»'],
      ['«gaan»', '«gegaan»', '«zijn»'],
      ['«komen»', '«gekomen»', '«zijn»'],
      ['«worden»', '«geworden»', '«zijn»'],
    ],
    ejemplos: [
      { nl: 'Ik heb veel gewerkt.', es: 'He trabajado mucho.' },
      { nl: 'Ik heb haar gezien.', es: 'La he visto.' },
      { nl: 'Ik ben naar huis gegaan.', es: 'Me he ido a casa.' },
    ],
    ojo: 'En inglés el participio va pegado al auxiliar (“I have worked a lot”). En neerlandés se va al final: «Ik heb gisteren veel gewerkt».',
    practica: [
      { pista: 'orden', grupos: ['perfectum'] },
      { pista: 'verbos', grupos: ['perfectum', 'perfectum-irregular'] },
    ],
  },
  {
    codigo: 'G9',
    id: 'futuro',
    titulo: 'Futuro',
    regla:
      'El neerlandés casi no necesita un futuro especial. Lo más normal es el presente con una palabra de tiempo. Para lo que vas a hacer, «gaan» + infinitivo. Para prometer, predecir o proponer, «zullen» + infinitivo, que no equivale siempre al futuro del español. Para empezar, presente o «gaan» + infinitivo.',
    ejemplos: [
      { nl: 'Morgen werk ik thuis.', es: 'Mañana trabajo desde casa.' },
      { nl: 'Ik ga morgen werken.', es: 'Mañana voy a trabajar.' },
      { nl: 'Ik zal je helpen.', es: 'Te ayudaré.' },
    ],
    practica: [{ pista: 'orden', grupos: ['futuro'] }],
  },
  {
    codigo: 'G10',
    id: 'separables',
    titulo: 'Verbos separables',
    regla:
      'Muchos verbos llevan delante una partícula («op», «aan», «mee», «uit», «terug», «af»…). En la frase principal se separa y la partícula se va al final. Con un modal o en una subordinada va junta, al final. En el participio, «ge» va en medio, y con «om … te», «te» también.',
    ejemplos: [
      { nl: 'Ik sta om zeven uur op.', es: 'Me levanto a las siete.' },
      { nl: 'Ik wil om zeven uur opstaan.', es: 'Quiero levantarme a las siete.' },
      { nl: 'Ik ben moe omdat ik om zes uur opsta.', es: 'Estoy cansado porque me levanto a las seis.' },
      { nl: 'Ik ben om zeven uur opgestaan.', es: 'Me he levantado a las siete.' },
    ],
    tabla: [
      ['Muy frecuentes', 'Significado'],
      ['«aankomen»', 'llegar'],
      ['«meenemen»', 'llevarse, traer'],
      ['«uitgaan»', 'salir (por la noche)'],
      ['«terugkomen»', 'volver'],
      ['«opbellen»', 'llamar por teléfono'],
      ['«afspreken»', 'quedar'],
      ['«wakker worden»', 'despertarse'],
    ],
    ojo: '«Wakker worden» se escribe separado, pero funciona igual: «Ik word om zeven uur wakker».',
    practica: [
      { pista: 'orden', grupos: ['separables'] },
      { pista: 'verbos', grupos: ['separables'] },
    ],
  },
  {
    codigo: 'G11',
    id: 'negacion',
    titulo: 'Negación: «niet» y «geen»',
    regla:
      '«Geen» niega un sustantivo sin artículo o con «een»: piensa en “ningún”. «Niet» niega todo lo demás: el verbo, un adjetivo o un adverbio, y algo definido («de», «het», «mijn», «dit»…). «Niet» va detrás del verbo, del cuándo y del objeto definido, y delante del adjetivo, del lugar, del participio y del infinitivo.',
    ejemplos: [
      { nl: 'Ik heb geen auto.', es: 'No tengo coche.' },
      { nl: 'Ik drink geen koffie.', es: 'No bebo café.' },
      { nl: 'Ik werk vandaag niet.', es: 'Hoy no trabajo.' },
      { nl: 'Het is niet mooi.', es: 'No es bonito.' },
      { nl: 'Ik ken de man niet.', es: 'No conozco a ese hombre.' },
      { nl: 'Ik wil dit boek niet.', es: 'No quiero este libro.' },
    ],
    ojo: '«Niet» va detrás de «vandaag»: «Ik werk vandaag niet».',
    practica: [{ pista: 'orden', grupos: ['niet'] }],
  },
  {
    codigo: 'G12',
    id: 'preguntas',
    titulo: 'Preguntas',
    regla:
      'De sí o no: el verbo va primero. Con palabra interrogativa («wat», «waar», «wanneer», «hoe», «waarom»…): la interrogativa, el verbo y el sujeto. Con «je» o «jij» detrás, el verbo pierde la -t.',
    ejemplos: [
      { nl: 'Spreek je Engels?', es: '¿Hablas inglés?' },
      { nl: 'Waar werk je?', es: '¿Dónde trabajas?' },
      { nl: 'Wanneer begin je?', es: '¿Cuándo empiezas?' },
      { nl: 'Wat eet je vanavond?', es: '¿Qué cenas esta noche?' },
    ],
    practica: [{ pista: 'orden', grupos: ['preguntas'] }],
  },
  {
    codigo: 'G13',
    id: 'de-het',
    titulo: '«De» o «het», y los adjetivos',
    regla:
      'La mayoría de las palabras van con «de»; con «het» van todos los diminutivos («het meisje») y otras muchas que hay que aprender con su artículo. Los plurales van siempre con «de». El adjetivo delante del sustantivo lleva -e, salvo con una palabra de «het» en singular sin «het» delante: con «een», con «geen» o sin nada. Detrás del verbo, el adjetivo no cambia.',
    tabla: [
      ['Con «de»', 'Con «het»'],
      ['«de oude fiets»', '«het oude huis»'],
      ['«een oude fiets»', '«een oud huis»'],
      ['«De fiets is oud.»', '«Het huis is oud.»'],
      ['«deze fiets, die fiets»', '«dit huis, dat huis»'],
    ],
    ejemplos: [
      { nl: 'Het is een mooie dag.', es: 'Hace un día bonito.' },
      { nl: 'We hebben een groot huis.', es: 'Tenemos una casa grande.' },
      { nl: 'Het grote huis is van mijn ouders.', es: 'La casa grande es de mis padres.' },
    ],
    practica: [{ pista: 'vocabulario' }],
  },
  {
    codigo: 'G14',
    id: 'pronombres',
    titulo: 'Pronombres: sujeto y objeto',
    regla:
      'El sujeto hace la acción; el objeto la recibe o va detrás de una preposición («met haar», «voor hem»). Muchos tienen una forma con acento y otra sin él: al hablar se usa sobre todo la segunda («je», «ze», «we», «me»), y la primera, para insistir.',
    tabla: [
      ['', 'Sujeto', 'Objeto'],
      ['yo', '«ik»', '«mij, me»'],
      ['tú', '«jij, je»', '«jou, je»'],
      ['usted', '«u»', '«u»'],
      ['él', '«hij»', '«hem»'],
      ['ella', '«zij, ze»', '«haar»'],
      ['nosotros', '«wij, we»', '«ons»'],
      ['vosotros', '«jullie»', '«jullie»'],
      ['ellos, ellas', '«zij, ze»', '«hen, hun, ze»'],
    ],
    ejemplos: [
      { nl: 'Ik zie hem morgen.', es: 'Lo veo mañana.' },
      { nl: 'Kun je haar helpen?', es: '¿Puedes ayudarla?' },
      { nl: 'Ik bel ze vanavond.', es: 'Los llamo esta noche.' },
    ],
    ojo: '“Ellos” como objeto: al hablar, casi siempre «ze». Por escrito, «hen» detrás de una preposición y como complemento directo, y «hun» como indirecto («Ik geef hun een cadeau»).',
    practica: [],
  },
  {
    codigo: 'G15',
    id: 'er',
    titulo: '«Er»',
    regla:
      '«Er is» es “hay” con una cosa y «er zijn», con varias. También es “allí” para un sitio ya dicho. Si la frase empieza por otra cosa, «er» va justo detrás del verbo.',
    ejemplos: [
      { nl: 'Er is een probleem.', es: 'Hay un problema.' },
      { nl: 'Er zijn veel mensen.', es: 'Hay mucha gente.' },
      { nl: 'Vandaag is er markt.', es: 'Hoy hay mercado.' },
      { nl: 'Amsterdam? Ik woon er al jaren.', es: '¿Ámsterdam? Vivo allí desde hace años.' },
    ],
    practica: [{ pista: 'orden', grupos: ['er'] }],
  },
  {
    codigo: 'G16',
    id: 'relativas',
    titulo: 'Relativas: «die» y «dat»',
    regla:
      'Para decir “que” detrás de un sustantivo (“la casa que…”): con una palabra de «de» y con los plurales, «die»; con una palabra de «het» en singular, «dat». La relativa es una subordinada: su verbo va al final.',
    ejemplos: [
      { nl: 'De vrouw die naast ons woont is lerares.', es: 'La mujer que vive al lado es profesora.' },
      { nl: 'Dit is het huis dat ik wil kopen.', es: 'Esta es la casa que quiero comprar.' },
      { nl: 'De mensen die hier werken zijn heel aardig.', es: 'La gente que trabaja aquí es muy maja.' },
    ],
    practica: [{ pista: 'orden', grupos: ['relativas'] }],
  },
  {
    codigo: 'G17',
    id: 'resumen',
    titulo: 'Resumen',
    regla: 'Todo lo anterior en una tabla, para repasarlo de un vistazo.',
    tabla: [
      ['Tema', 'Regla'],
      ['Frase principal', 'El verbo conjugado, en segunda posición.'],
      ['Empieza por otra cosa', 'Verbo y después sujeto: «Morgen ga ik…».'],
      ['Dos verbos', 'El infinitivo, al final: «Ik wil … leren».'],
      ['Subordinada', 'Todos los verbos al final: «…omdat ik moe ben».'],
      ['Pregunta', 'El verbo antes del sujeto: «Werk je…?», «Waar woon je?».'],
      ['Pasado simple', '«werkte, ging, was, had».'],
      ['Perfectum', '«hebben» o «zijn», y el participio al final.'],
      ['Futuro', 'Presente, «gaan» + infinitivo o «zullen» + infinitivo.'],
      ['Separables', '«Ik sta op», «Ik wil opstaan», «opgestaan».'],
      ['Para qué', '«om … te» + infinitivo.'],
      ['Negación', '«geen» con un sustantivo sin artículo; «niet», lo demás.'],
      ['Relativas', '«de» da «die»; «het», «dat».'],
      ['Conectores', '«want» deja el orden; «omdat» manda el verbo al final.'],
    ],
    ejemplos: [],
    practica: [],
  },
];
