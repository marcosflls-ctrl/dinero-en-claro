import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Fecha de última modificación de cada artículo (updated o date) para el mapa del sitio
// Artículos con noindex: no van al mapa del sitio
const sinIndexar = new Set();
// Páginas de cotizaciones «hoy» retiradas de Google en diciembre de 2026 (llevan noindex): estaban en el puesto
// 40-80 sin clics. Siguen abiertas para quien las visite.
const PAGINAS_FUERA = new Set(['/bolsa/msci-world-hoy/', '/bolsa/precio-petroleo-brent-hoy/', '/bolsa/euro-stoxx-50-hoy/',
  '/bolsa/ibex-35-hoy/', '/bolsa/mercados-emergentes-hoy/', '/bolsa/nasdaq-100-hoy/', '/bolsa/sp-500-hoy/',
  '/bolsa/precio-oro-hoy/', '/bolsa/dax-hoy/', '/bolsa/indices-del-mundo/', '/cripto/precio-bitcoin-hoy/']);
const lastmod = {};
for (const f of fs.readdirSync('src/content/posts').filter((f) => f.endsWith('.md'))) {
  const head = fs.readFileSync(`src/content/posts/${f}`, 'utf8').split('\n---', 2)[0];
  const get = (k) => (head.match(new RegExp(`^${k}:\\s*["']?([^"'\\n]+)`, 'm')) || [])[1];
  if (/^draft:\s*true/m.test(head)) continue; // los borradores no se publican
  if (/^noindex:\s*true/m.test(head)) { sinIndexar.add(`/${get('category')}/${f.replace(/\.md$/, '')}/`); continue; } // fuera de Google
  const fecha = get('updated') || get('date');
  const cat = get('category');
  if (fecha && cat && !Number.isNaN(Date.parse(fecha)) && Date.parse(fecha) <= Date.now()) lastmod[`/${cat}/${f.replace(/\.md$/, '')}/`] = new Date(fecha).toISOString();
}

// Páginas de datos que se actualizan solas: su fecha es la del último dato descargado
const datos = (f) => {
  try { return new Date(JSON.parse(fs.readFileSync(`src/data/${f}.json`, 'utf8')).actualizado).toISOString(); } catch { return undefined; }
};
const paginasDeDatos = {
  '/ahorro/letras-del-tesoro/': datos('mercados'),
  '/bolsa/ibex-35-hoy/': datos('mercados'),
  '/bolsa/tipos-de-interes/': datos('euribor'),
  '/': datos('mercados'),
};
// Portadas de sección: la fecha del artículo más reciente
const masReciente = (prefijo) => Object.entries(lastmod).filter(([u]) => u.startsWith(prefijo)).map(([, f]) => f).sort().pop();

export default defineConfig({
  site: 'https://dineroenclaro.com',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (page) => !page.includes('/buscar/') && !sinIndexar.has(new URL(page).pathname) && !PAGINAS_FUERA.has(new URL(page).pathname),
    serialize: (item) => {
      const ruta = new URL(item.url).pathname;
      let m = lastmod[ruta] || paginasDeDatos[ruta];
      if (!m && /^\/(ahorro|fondos|bolsa|jubilacion|impuestos)\/$/.test(ruta)) m = masReciente(ruta);
      return m ? { ...item, lastmod: m } : item;
    },
  })],
});
