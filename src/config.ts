// ⚙️ CONFIGURACIÓN GENERAL — cambia aquí el nombre, dominio, AdSense y redes
export const SITE = {
  name: 'Dinero en Claro',
  tagline: 'Ahorro, inversión y mercados explicados sin letra pequeña',
  url: 'https://dineroenclaro.com', // también en astro.config.mjs
  lang: 'es',
  locale: 'es_ES',
  email: 'contacto@dineroenclaro.com',
  // Firma de los artículos. «Marcos León» es el nombre de firma del editor (el titular legal está en el aviso legal).
  author: {
    name: 'Marcos León',
    slug: 'marcos-leon',
    bio: 'Marcos León escribe y revisa Dinero en Claro. Explica cómo funcionan los depósitos, las Letras del Tesoro, los fondos y los planes de pensiones, cuánto cuestan y cómo tributan, con datos de la CNMV, el Tesoro, el Banco de España y las propias gestoras, y sin recomendar productos concretos.',
    temas: 'Ahorro, fondos, Letras e impuestos de la inversión',
  },
  ownerName: 'Marcos Fernández León',
  ownerNif: '48158108H',
  // AdSense: la misma cuenta que las otras webs. Se activa cuando Google apruebe este sitio.
  adsenseClient: 'ca-pub-2093028838178784',
  // Contador de visitas GoatCounter (gratis, sin cookies). Es el nombre de tu cuenta en goatcounter.com.
  // Déjalo vacío para desactivarlo.
  goatcounterCode: 'dineroenclaro',
  // youtube, tiktok e instagram: el identificador sin la @ (por ejemplo 'dineroenclaro')
  social: { telegram: '', whatsapp: '', facebook: '', x: '', youtube: 'dineroen_claro', tiktok: '', instagram: '' },
  // Webs hermanas, para enlazarlas en el pie
  hermanas: [{ nombre: 'Al Final de Mes', url: 'https://alfinaldemes.com/', texto: 'economía de casa: pensiones, paro, Hacienda y luz' }],
};

// Perfiles de la marca en redes, para el marcado «sameAs»: así Google y los buscadores con IA saben que la web
// y estas cuentas son la misma marca. Se rellena solo con lo que haya en SITE.social.
const _s = SITE.social as Record<string, string | undefined>;
export const SAME_AS: string[] = [
  _s.x && `https://x.com/${_s.x}`,
  _s.instagram && `https://www.instagram.com/${_s.instagram}/`,
  _s.tiktok && `https://www.tiktok.com/@${_s.tiktok}`,
  _s.youtube && `https://www.youtube.com/@${_s.youtube}`,
  _s.telegram && `https://t.me/${_s.telegram}`,
  _s.facebook && `https://www.facebook.com/${_s.facebook}`,
].filter(Boolean) as string[];
export const ORG_ID = `${SITE.url}/#organizacion`;


export const CATEGORIES = {
  ahorro: {
    label: 'Ahorro',
    titulo: 'Ahorro: depósitos, cuentas y Letras del Tesoro',
    desc: 'Depósitos, cuentas remuneradas, Letras del Tesoro y tipos de interés: cuánto rinde de verdad tu dinero y qué riesgos tiene cada opción.',
  },
  fondos: {
    label: 'Fondos y ETF',
    titulo: 'Fondos de inversión y ETF',
    desc: 'Fondos indexados, ETF, comisiones y traspasos: cómo funcionan, cuánto cuestan y qué mirar antes de contratar uno.',
  },
  bolsa: {
    label: 'Bolsa y mercados',
    titulo: 'Bolsa y mercados',
    desc: 'El Ibex 35 y las bolsas, los tipos de interés, la inflación y las noticias de los mercados que afectan a tus ahorros.',
  },
  jubilacion: {
    label: 'Jubilación',
    titulo: 'Planes de pensiones y ahorro para la jubilación',
    desc: 'Planes de pensiones individuales y de empleo, límites de aportación, rescate y ahorro a largo plazo para complementar la pensión pública.',
  },
  impuestos: {
    label: 'Impuestos',
    titulo: 'Impuestos del ahorro y la inversión',
    desc: 'Cómo tributan intereses, dividendos y ganancias, compensación de pérdidas, retenciones y la declaración de la renta del inversor.',
  },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;
