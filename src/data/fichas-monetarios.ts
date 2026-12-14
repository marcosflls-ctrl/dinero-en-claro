// Datos ampliados de las fichas de fondos monetarios (src/pages/fondos/ficha/[slug].astro).
// Van aparte de fondos.json a propósito: ese archivo lo leen también otros robots y su formato no debe cambiar.
// Todo sale de documentos oficiales de las gestoras. ACTUALIZAR cada trimestre (o al cambiar el documento de datos fundamentales).
// Si un fondo no está aquí, su ficha se muestra solo con los datos de fondos.json.

export interface FichaMonetario {
  fecha: string; // fecha de los datos de rentabilidad, patrimonio y cartera (AAAA-MM-DD)
  nombreBusca: string; // nombre con la clase, tal y como se busca
  patrimonio: number; // millones de euros
  valorLiquidativo: number; // euros por participación
  texto: string; // sustituye a «texto» de fondos.json
  costes: { recurrentes: number; operacion: number; gestionMax: number; nota: string };
  periodos: { periodo: string; valor: number }[]; // rentabilidad acumulada, en %
  aniosAntes: [string, number][]; // años anteriores a los de fondos.json
  riesgo: string;
  caracteristicas: [string, string][];
  cartera: { resumen: string; emisores: [string, number][]; paises: [string, number][] };
  retirar: string;
  fuentes: { nombre: string; url: string }[];
}

export const FICHAS_MONETARIOS: Record<string, FichaMonetario> = {
  'groupama-tresorerie': {
    fecha: '2026-11-30',
    nombreBusca: 'Groupama Trésorerie IC',
    patrimonio: 6535,
    valorLiquidativo: 44806.14,
    texto:
      'Es un fondo francés creado en 1989 que compra deuda a corto plazo de bancos y empresas y busca dar, después de gastos, algo más que los tipos del mercado monetario. Su referencia es el €STR, el tipo al que se prestan los bancos de la zona euro de un día para otro. Fue el fondo monetario más popular en Finect en el primer semestre de 2026. La clase IC, la de esta ficha, es de acumulación: no reparte intereses, los suma al valor de la participación.',
    costes: {
      recurrentes: 0.15,
      operacion: 0.01,
      gestionMax: 0.3,
      nota:
        'El 0,30 % que ves en muchas webs es el máximo que la gestora puede cobrar según el folleto (0,27 % de gestión y 0,03 % de gastos de funcionamiento). Lo que cobra de verdad, según el documento de datos fundamentales, es el 0,15 % anual. Ese mismo documento fija también unos topes de comisión de entrada (0,50 %) y de salida (4 %). Son máximos, y el propio documento dice que puedes retirar el dinero antes de tiempo sin penalización: pregunta a tu banco o plataforma qué te aplica antes de contratar.',
    },
    periodos: [
      { periodo: '2026, hasta el 30 de noviembre', valor: 2.09 },
      { periodo: 'Último mes', valor: 0.23 },
      { periodo: 'Últimos 3 meses', valor: 0.62 },
      { periodo: 'Último año', valor: 2.27 },
      { periodo: 'Últimos 3 años', valor: 9.04 },
      { periodo: 'Últimos 5 años', valor: 12.29 },
      { periodo: 'Últimos 10 años', valor: 10.78 },
    ],
    aniosAntes: [['2016', 0.08], ['2017', -0.16], ['2018', -0.29], ['2019', -0.2], ['2020', -0.26], ['2021', -0.47]],
    riesgo:
      'La gestora le da un 1 sobre 7, el nivel más bajo. No significa que no pueda perder: entre 2017 y 2022, con los tipos de interés en negativo, cerró todos los años con pequeñas pérdidas. La gestora recomienda mantenerlo al menos 3 meses.',
    caracteristicas: [
      ['Clase de fondo monetario', 'Estándar, de valor liquidativo variable (VNAV)'],
      ['Índice de referencia', '€STR capitalizado (hasta noviembre de 2021, el Eonia)'],
      ['Reparte intereses', 'No: los acumula en el valor de la participación'],
      ['Sostenibilidad', 'Artículo 8 del reglamento europeo, con sello francés ISR'],
      ['Depositario', 'CACEIS Bank'],
    ],
    cartera: {
      resumen:
        'Tiene 261 posiciones de 86 emisores, con una nota de solvencia media de A-. De media, a sus títulos les faltan unos 162 días para vencer.',
      emisores: [['Bancos y otras financieras', 67.6], ['Liquidez', 11.1], ['Empresas', 10.9], ['Otros fondos', 6.3], ['Sector público y deuda de Estados', 4.1]],
      paises: [['Francia', 33.7], ['Reino Unido', 13.3], ['Alemania', 10.7], ['España', 7.4], ['Canadá', 4.4]],
    },
    retirar:
      'Se puede reembolsar cualquier día hábil. La gestora atiende las órdenes que le llegan antes de las 12:25 (hora de París) y las paga el mismo día. En la práctica, tu banco o plataforma tiene su propia hora de corte y puede tardar algún día más en dejarte el dinero en la cuenta.',
    fuentes: [
      { nombre: 'Groupama AM: documento de datos fundamentales en español (PDF)', url: 'https://www.groupama-am.com/publication/FundDoc/PRIIPS_Spanish_FR0000989626_2026-03-12.pdf' },
      { nombre: 'Groupama AM: informe mensual a 30 de noviembre de 2026 (PDF, en inglés)', url: 'https://documentation.groupama-am.fr/eng/reportings/ENGFR0000989626.pdf' },
      { nombre: 'Finect: Groupama Trésorerie IC', url: 'https://www.finect.com/fondos-inversion/FR0000989626-Groupama_tresorerie_ic' },
    ],
  },
  'la-francaise-tresorerie-isr': {
    fecha: '2026-12-03',
    nombreBusca: 'La Française Trésorerie ISR R',
    patrimonio: 4540,
    valorLiquidativo: 95535.61,
    texto:
      'Es un fondo francés creado en 2003 que compra deuda a corto plazo, sobre todo de bancos y empresas, y busca dar una rentabilidad parecida a la del €STR, el tipo al que se prestan los bancos de la zona euro de un día para otro. Las siglas ISR significan «inversión socialmente responsable» y están en su nombre desde noviembre de 2020: por eso verás el mismo fondo escrito como «La Française Trésorerie», sin más. La clase R, la de esta ficha, es de acumulación: no reparte intereses, los suma al valor de la participación.',
    costes: {
      recurrentes: 0.21,
      operacion: 0.02,
      gestionMax: 0.28,
      nota:
        'El 0,28 % que ves en muchas webs es el máximo de gestión (0,278 %). El coste recurrente real, según el documento de datos fundamentales, es del 0,21 % anual. El documento indica 0 % de comisión de entrada y 0 % de salida, y que no hay comisión de éxito. Tu banco o plataforma puede cobrar aparte por sus servicios.',
    },
    periodos: [
      { periodo: '2026, hasta el 3 de diciembre', valor: 2.0 },
      { periodo: 'Último mes', valor: 0.19 },
      { periodo: 'Últimos 3 meses', valor: 0.62 },
      { periodo: 'Últimos 6 meses', valor: 1.1 },
      { periodo: 'Último año', valor: 2.16 },
      { periodo: 'Últimos 3 años', valor: 8.55 },
      { periodo: 'Últimos 5 años', valor: 11.67 },
      { periodo: 'Últimos 10 años', valor: 9.87 },
    ],
    aniosAntes: [['2017', -0.23], ['2018', -0.4], ['2019', -0.26], ['2020', -0.23], ['2021', -0.54]],
    riesgo:
      'La gestora le da un 1 sobre 7, el nivel más bajo. No significa que no pueda perder: entre 2017 y 2022, con los tipos de interés en negativo, cerró todos los años con pequeñas pérdidas. La gestora recomienda mantenerlo al menos 7 días.',
    caracteristicas: [
      ['Clase de fondo monetario', 'Estándar, de valor liquidativo variable (VNAV)'],
      ['Índice de referencia', '€STR capitalizado (hasta diciembre de 2021, el Eonia)'],
      ['Primera compra mínima', '100 € según la gestora; cada plataforma puede pedir más'],
      ['Reparte intereses', 'No: los acumula en el valor de la participación'],
      ['Sostenibilidad', 'Artículo 8 del reglamento europeo, con sello francés ISR'],
    ],
    cartera: {
      resumen:
        'Tiene 271 títulos de 86 emisores. De media, les faltan unos 174 días para vencer. Casi el 80 % son títulos de deuda negociables a corto plazo.',
      emisores: [['Bancos', 71.6], ['Empresas', 17.7], ['Estados', 3.05]],
      paises: [['Francia', 48.64], ['Reino Unido', 11.34], ['España', 8.61], ['Estados Unidos', 5.4], ['Alemania', 5.11]],
    },
    retirar:
      'Se puede reembolsar cualquier día hábil. La gestora atiende las órdenes que le llegan antes de las 12:00 (hora de París) y las paga el mismo día. En la práctica, tu banco o plataforma tiene su propia hora de corte y puede tardar algún día más en dejarte el dinero en la cuenta. Si hay muchas entradas o salidas a la vez, la gestora puede ajustar un poco el valor liquidativo para que el coste no lo paguen los que se quedan.',
    fuentes: [
      { nombre: 'La Française: documento de datos fundamentales (PDF, en francés)', url: 'https://doc.la-francaise.com/documents/lt/FR0000991390/dic/fr/' },
      { nombre: 'La Française: informe semanal a 3 de diciembre de 2026 (PDF, en francés)', url: 'https://doc.la-francaise.com/documents/lt/FR0000991390/reporting-fonds/fr' },
      { nombre: 'Label ISR: La Française Trésorerie ISR R', url: 'https://www.lelabelisr.fr/fonds/la-francaise-tresorerie-isr-r/' },
    ],
  },
};
