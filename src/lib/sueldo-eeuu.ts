/**
 * Sueldo neto en Estados Unidos, año fiscal 2026 (lo que se declara en 2027), para un empleado con W-2.
 *
 * Fuentes (comprobadas el 12/12/2026):
 * - Federal: IRS, Revenue Procedure 2025-32 y nota de prensa del 9/10/2025 (tramos y deducción estándar 2026,
 *   ya con la ley «One Big Beautiful Bill»).
 * - FICA: SSA (tope de Seguridad Social 2026: 184.500 $) e IRS Topic 751 (6,2 % + 1,45 %; Medicare adicional 0,9 %).
 * - California: FTB, Tax News de octubre de 2026 (deducción estándar y créditos 2026; tramos indexados un 3,4 %)
 *   y EDD (SDI 2026: 1,3 % sin tope).
 * - Illinois: IDOR (4,95 %; exención 2026: 2.925 $). Georgia: DOR y HB 463 (4,99 % en 2026; deducción 15.000/30.000 $).
 *   Carolina del Norte: NCDOR (3,99 % en 2026; deducción 12.750/25.500 $). Colorado: 4,4 % sobre la base imponible
 *   federal. Arizona: 2,5 %; se usa la deducción estándar federal (Arizona la adopta; pendiente de la ley de
 *   conformidad de 2026). Nueva York: tramos 2026 (instrucciones del IT-2105; tipos bajos rebajados 0,1 puntos),
 *   deducción 8.000/16.050 $; sin el recargo que recupera los tramos bajos por encima de 107.650 $ de ingresos.
 *   Nueva Jersey: tramos fijos del NJ-1040 (no se indexan), exención 1.000 $ por persona. Nuevo México: tramos
 *   de la HB 252 (FYI-104) y deducción estándar federal.
 *
 * Simplificaciones: sin créditos (por hijos, EITC), sin deducciones por propinas u horas extra, sin impuestos
 * locales (p. ej., ciudades). Si cambia una cifra, solo hay que tocar este archivo.
 */

export type Estado = 'soltero' | 'casado';
type Tramo = [desde: number, tipo: number]; // tipo en tanto por uno a partir de «desde»

export const ANIO = 2026;

const FEDERAL: Record<Estado, { deduccion: number; tramos: Tramo[] }> = {
  soltero: {
    deduccion: 16100,
    tramos: [[0, 0.10], [12400, 0.12], [50400, 0.22], [105700, 0.24], [201775, 0.32], [256225, 0.35], [640600, 0.37]],
  },
  casado: {
    deduccion: 32200,
    tramos: [[0, 0.10], [24800, 0.12], [100800, 0.22], [211400, 0.24], [403550, 0.32], [512450, 0.35], [768700, 0.37]],
  },
};

export const FICA = { ss: 0.062, topeSS: 184500, medicare: 0.0145, medicareAdicional: 0.009, umbralAdicional: { soltero: 200000, casado: 250000 } };

const CA_SOLTERO: Tramo[] = [[0, 0.01], [11456, 0.02], [27157, 0.04], [42861, 0.06], [59498, 0.08], [75197, 0.093], [384109, 0.103], [460927, 0.113], [768213, 0.123]];

const NY: Record<Estado, Tramo[]> = {
  soltero: [[0, 0.039], [8500, 0.044], [11700, 0.0515], [13900, 0.054], [80650, 0.059], [215400, 0.0685], [1077550, 0.0965], [5000000, 0.103], [25000000, 0.109]],
  casado: [[0, 0.039], [17150, 0.044], [23600, 0.0515], [27900, 0.054], [161550, 0.059], [323200, 0.0685], [2155350, 0.0965], [5000000, 0.103], [25000000, 0.109]],
};
const NJ: Record<Estado, Tramo[]> = {
  soltero: [[0, 0.014], [20000, 0.0175], [35000, 0.035], [40000, 0.05525], [75000, 0.0637], [500000, 0.0897], [1000000, 0.1075]],
  casado: [[0, 0.014], [20000, 0.0175], [50000, 0.0245], [70000, 0.035], [80000, 0.05525], [150000, 0.0637], [500000, 0.0897], [1000000, 0.1075]],
};
const NM: Record<Estado, Tramo[]> = {
  soltero: [[0, 0.015], [5500, 0.032], [16500, 0.043], [33500, 0.047], [66500, 0.049], [210000, 0.059]],
  casado: [[0, 0.015], [8000, 0.032], [25000, 0.043], [50000, 0.047], [100000, 0.049], [315000, 0.059]],
};

export interface InfoEstado { nombre: string; tipo: 'sin' | 'plano' | 'progresivo'; nota?: string }

export const ESTADOS: Record<string, InfoEstado> = {
  CA: { nombre: 'California', tipo: 'progresivo', nota: 'Incluye el seguro estatal de incapacidad (SDI), un 1,3 % del sueldo.' },
  TX: { nombre: 'Texas', tipo: 'sin' },
  NY: { nombre: 'Nueva York', tipo: 'progresivo', nota: 'Si vives en la ciudad de Nueva York o en Yonkers, se suma el impuesto de la ciudad, que esta calculadora no incluye. Tampoco las pequeñas cuotas estatales de incapacidad y baja familiar (SDI y PFL).' },
  NJ: { nombre: 'Nueva Jersey', tipo: 'progresivo', nota: 'No incluye las pequeñas cuotas estatales de desempleo, incapacidad y baja familiar (UI, SDI y FLI) que también se descuentan del cheque.' },
  NM: { nombre: 'Nuevo México', tipo: 'progresivo' },
  FL: { nombre: 'Florida', tipo: 'sin' },
  AZ: { nombre: 'Arizona', tipo: 'plano' },
  IL: { nombre: 'Illinois', tipo: 'plano' },
  GA: { nombre: 'Georgia', tipo: 'plano' },
  NC: { nombre: 'Carolina del Norte', tipo: 'plano' },
  CO: { nombre: 'Colorado', tipo: 'plano', nota: 'Desde 2027 Colorado pasará a tener varios tramos.' },
  NV: { nombre: 'Nevada', tipo: 'sin' },
  WA: { nombre: 'Washington', tipo: 'sin' },
  TN: { nombre: 'Tennessee', tipo: 'sin' },
  AK: { nombre: 'Alaska', tipo: 'sin' },
  NH: { nombre: 'Nuevo Hampshire', tipo: 'sin' },
  SD: { nombre: 'Dakota del Sur', tipo: 'sin' },
  WY: { nombre: 'Wyoming', tipo: 'sin' },
};

function progresivo(base: number, tramos: Tramo[]): number {
  let t = 0;
  for (let i = 0; i < tramos.length; i++) {
    const [desde, tipo] = tramos[i];
    const hasta = i + 1 < tramos.length ? tramos[i + 1][0] : Infinity;
    if (base > desde) t += (Math.min(base, hasta) - desde) * tipo;
  }
  return t;
}

/** Impuesto federal sobre la renta (sin créditos). */
export function federal(ingresos: number, estado: Estado): number {
  const f = FEDERAL[estado];
  return progresivo(Math.max(0, ingresos - f.deduccion), f.tramos);
}

export function fica(sueldo: number, estado: Estado) {
  const ss = Math.min(sueldo, FICA.topeSS) * FICA.ss;
  const medicare = sueldo * FICA.medicare + Math.max(0, sueldo - FICA.umbralAdicional[estado]) * FICA.medicareAdicional;
  return { ss, medicare };
}

/** Impuesto estatal sobre la renta (y SDI en California). `ingresos` = sueldo menos aportaciones antes de impuestos. */
export function estatal(codigo: string, ingresos: number, sueldo: number, estado: Estado): { renta: number; otros: number } {
  const casado = estado === 'casado';
  switch (codigo) {
    case 'CA': {
      const base = Math.max(0, ingresos - (casado ? 11800 : 5900));
      const tramos = casado ? CA_SOLTERO.map(([d, t]) => [d * 2, t] as Tramo) : CA_SOLTERO;
      let renta = progresivo(base, tramos) + Math.max(0, base - 1_000_000) * 0.01; // +1 % por encima de 1 millón
      renta = Math.max(0, renta - (casado ? 316 : 158)); // crédito por exención personal
      return { renta, otros: sueldo * 0.013 }; // SDI 1,3 %, sin tope
    }
    case 'AZ': return { renta: Math.max(0, ingresos - FEDERAL[estado].deduccion) * 0.025, otros: 0 };
    case 'CO': return { renta: Math.max(0, ingresos - FEDERAL[estado].deduccion) * 0.044, otros: 0 };
    case 'IL': {
      const limite = casado ? 500000 : 250000;
      const exencion = ingresos > limite ? 0 : 2925 * (casado ? 2 : 1);
      return { renta: Math.max(0, ingresos - exencion) * 0.0495, otros: 0 };
    }
    case 'GA': return { renta: Math.max(0, ingresos - (casado ? 30000 : 15000)) * 0.0499, otros: 0 };
    case 'NC': return { renta: Math.max(0, ingresos - (casado ? 25500 : 12750)) * 0.0399, otros: 0 };
    case 'NY': return { renta: progresivo(Math.max(0, ingresos - (casado ? 16050 : 8000)), NY[estado]), otros: 0 };
    case 'NJ': return { renta: progresivo(Math.max(0, ingresos - (casado ? 2000 : 1000)), NJ[estado]), otros: 0 };
    case 'NM': return { renta: progresivo(Math.max(0, ingresos - FEDERAL[estado].deduccion), NM[estado]), otros: 0 };
    default: return { renta: 0, otros: 0 };
  }
}

export interface Resultado {
  bruto: number;
  aportacion: number;
  federal: number;
  ss: number;
  medicare: number;
  estatal: number;
  otrosEstatal: number;
  neto: number;
  mensual: number;
  quincenal: number; // cada dos semanas (26 pagos)
  semanal: number;
  tipoEfectivo: number;
}

export function calcularSueldo(bruto: number, codigoEstado: string, estado: Estado, aportacion401kPct = 0): Resultado {
  bruto = Math.max(0, bruto);
  const aportacion = bruto * Math.min(Math.max(aportacion401kPct, 0), 100) / 100;
  const ingresos = bruto - aportacion; // el 401(k) tradicional reduce la base del impuesto sobre la renta, no la FICA
  const fed = federal(ingresos, estado);
  const { ss, medicare } = fica(bruto, estado);
  const est = estatal(codigoEstado, ingresos, bruto, estado);
  const impuestos = fed + ss + medicare + est.renta + est.otros;
  const neto = bruto - aportacion - impuestos;
  return {
    bruto, aportacion, federal: fed, ss, medicare, estatal: est.renta, otrosEstatal: est.otros, neto,
    mensual: neto / 12, quincenal: neto / 26, semanal: neto / 52,
    tipoEfectivo: bruto > 0 ? impuestos / bruto * 100 : 0,
  };
}
