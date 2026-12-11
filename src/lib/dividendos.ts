/**
 * Calculadora de dividendos para un residente fiscal en España (territorio común), 2026.
 *
 * - Los dividendos tributan en la base del ahorro (19 % a 30 %, ESCALA_AHORRO). Al cobrarlos, el broker
 *   español retiene el 19 % a cuenta; el impuesto definitivo se ajusta en la declaración de la renta.
 * - Dividendos extranjeros: el país de origen retiene su impuesto. Con convenio, en España se puede deducir
 *   lo pagado fuera, hasta el límite del convenio (normalmente el 15 %) y sin pasar de lo que pagarías aquí por
 *   esa renta (deducción por doble imposición internacional, art. 80 de la Ley del IRPF). Lo que exceda se
 *   pierde salvo que se reclame al país de origen.
 * - EE. UU.: 15 % con el formulario W-8BEN (convenio España-EE. UU.); sin él, el 30 %.
 */
import { cuota, ESCALA_AHORRO, RETENCION_AHORRO } from './fiscal';

export interface Entrada {
  inversion: number;
  /** rentabilidad por dividendo bruta, % anual */
  rentabilidad: number;
  /** retención en el país de origen, % (0 para España) */
  retencionOrigen: number;
  /** máximo deducible en España según el convenio, % */
  limiteConvenio: number;
  /** otros rendimientos del ahorro en el año (intereses, ganancias), para saber el tramo */
  otrosAhorro: number;
  /** años para la simulación con reinversión */
  anios: number;
  /** crecimiento anual del dividendo, % */
  crecimiento: number;
  reinvertir: boolean;
}

export interface Anio { anio: number; capital: number; bruto: number; neto: number }

export interface Resultado {
  bruto: number;
  retenidoOrigen: number;
  /** impuesto en España después de la deducción por doble imposición */
  impuestoEspana: number;
  deduccion: number;
  /** retención en origen que no se recupera en España */
  noRecuperable: number;
  neto: number;
  netoMensual: number;
  rentabilidadNeta: number;
  tipoEfectivo: number;
  /** retención del 19 % que aplica el broker español al cobrar (a cuenta) */
  retencionEspanaACuenta: number;
  serie: Anio[];
}

/** Impuesto español sobre unos dividendos, teniendo en cuenta los demás rendimientos del ahorro. */
function impuestoMarginal(dividendo: number, otros: number) {
  return cuota(otros + dividendo, ESCALA_AHORRO).total - cuota(otros, ESCALA_AHORRO).total;
}

export function unAnio(bruto: number, e: Pick<Entrada, 'retencionOrigen' | 'limiteConvenio' | 'otrosAhorro'>) {
  const retenidoOrigen = bruto * Math.max(0, e.retencionOrigen) / 100;
  const cuotaEsp = impuestoMarginal(bruto, Math.max(0, e.otrosAhorro));
  const deduccion = Math.min(retenidoOrigen, bruto * Math.max(0, e.limiteConvenio) / 100, cuotaEsp);
  const impuestoEspana = cuotaEsp - deduccion;
  const neto = bruto - retenidoOrigen - impuestoEspana;
  return { retenidoOrigen, cuotaEsp, deduccion, impuestoEspana, neto, noRecuperable: retenidoOrigen - deduccion };
}

export function calcularDividendos(e: Entrada): Resultado {
  const inversion = Math.max(0, e.inversion);
  const bruto = inversion * Math.max(0, e.rentabilidad) / 100;
  const a = unAnio(bruto, e);
  const serie: Anio[] = [];
  let capital = inversion, yieldActual = Math.max(0, e.rentabilidad) / 100;
  const anios = Math.max(1, Math.min(50, Math.round(e.anios)));
  for (let i = 1; i <= anios; i++) {
    const b = capital * yieldActual;
    const n = unAnio(b, e).neto;
    serie.push({ anio: i, capital, bruto: b, neto: n });
    if (e.reinvertir) capital += n; // se compran más acciones al mismo precio (simplificación)
    yieldActual *= 1 + e.crecimiento / 100; // el dividendo por acción crece; el precio se supone constante
  }
  return {
    bruto, retenidoOrigen: a.retenidoOrigen, impuestoEspana: a.impuestoEspana, deduccion: a.deduccion,
    noRecuperable: a.noRecuperable, neto: a.neto, netoMensual: a.neto / 12,
    rentabilidadNeta: inversion > 0 ? a.neto / inversion * 100 : 0,
    tipoEfectivo: bruto > 0 ? (bruto - a.neto) / bruto * 100 : 0,
    retencionEspanaACuenta: bruto * RETENCION_AHORRO / 100,
    serie,
  };
}
