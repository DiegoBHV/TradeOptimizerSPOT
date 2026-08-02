import type {
  SimulationInputs,
  SimulationResult,
  Round,
  RoundResult,
  ScenarioRow,
  RecompraStatus,
} from '../types/trading';

/**
 * Valida las entradas contra las restricciones definidas en
 * EspecificaciónMatemática.md. Devuelve una lista de mensajes de error;
 * un array vacío significa que las entradas son válidas.
 */
export function validateInputs(inputs: SimulationInputs): string[] {
  const errors: string[] = [];
  const isNum = (v: number) => Number.isFinite(v);

  if (!isNum(inputs.capital) || inputs.capital <= 0) {
    errors.push('El capital debe ser mayor a 0.');
  }
  if (!isNum(inputs.precioPromedio) || inputs.precioPromedio <= 0) {
    errors.push('El precio promedio debe ser mayor a 0.');
  }
  if (!isNum(inputs.precioVenta) || inputs.precioVenta <= 0) {
    errors.push('El precio de venta debe ser mayor a 0.');
  }
  if (!isNum(inputs.precioCompra) || inputs.precioCompra <= 0) {
    errors.push('El precio de recompra debe ser mayor a 0.');
  }
  if (!isNum(inputs.porcentajeVenta) || inputs.porcentajeVenta < 0 || inputs.porcentajeVenta > 100) {
    errors.push('El porcentaje de venta debe estar entre 0 y 100.');
  }
  if (!isNum(inputs.comisionVenta) || inputs.comisionVenta < 0 || inputs.comisionVenta >= 100) {
    errors.push('La comisión de venta debe estar entre 0 y 100.');
  }
  if (!isNum(inputs.comisionCompra) || inputs.comisionCompra < 0 || inputs.comisionCompra >= 100) {
    errors.push('La comisión de compra debe estar entre 0 y 100.');
  }

  return errors;
}

/**
 * Ejecuta una simulación completa (fórmulas 1-17 + comparación HOLD +
 * precio máximo de recompra) para un único set de entradas.
 * No valida por sí misma: llamar validateInputs antes si hace falta.
 */
export function simulate(inputs: SimulationInputs): SimulationResult {
  const {
    capital,
    precioPromedio,
    porcentajeVenta,
    precioVenta,
    precioCompra,
    comisionVenta,
    comisionCompra,
    precioFuturo,
    gananciaObjetivo,
  } = inputs;

  // 1-3. Acciones iniciales / vendidas / conservadas
  const a0 = capital / precioPromedio;
  const av = a0 * (porcentajeVenta / 100);
  const ac = a0 - av;

  // 4-5. Venta bruta / neta
  const cv = comisionVenta / 100;
  const ventaBruta = av * precioVenta;
  const ventaNeta = ventaBruta * (1 - cv);

  // 6. Costo real de recompra
  const cc = comisionCompra / 100;
  const costoCompraReal = precioCompra * (1 + cc);

  // 7-8. Acciones recompradas / finales
  const ar = costoCompraReal > 0 ? ventaNeta / costoCompraReal : 0;
  const af = ac + ar;

  // 9-10. Acciones ganadas / incremento porcentual
  const accionesExtra = af - a0;
  const incrementoAcciones = a0 > 0 ? (af / a0 - 1) * 100 : 0;

  // 11-12. Nuevo promedio / break even (misma fórmula)
  const nuevoPromedio = af > 0 ? capital / af : 0;
  const precioBreakEven = nuevoPromedio;

  // 13-14. Valor y precio objetivo
  const valorObjetivo = capital * (1 + gananciaObjetivo / 100);
  const precioObjetivo = af > 0 ? valorObjetivo / af : 0;

  // 15-17. Valor futuro / ganancia / ROI
  const valorFuturo = af * precioFuturo;
  const ganancia = valorFuturo - capital;
  const roi = capital > 0 ? (valorFuturo / capital - 1) * 100 : 0;

  // Comparación HOLD
  const valorHold = a0 * precioFuturo;
  const beneficioExtra = valorFuturo - valorHold;

  // Precio máximo de recompra
  const precioCompraMaximo = 1 + cc > 0 ? (precioVenta * (1 - cv)) / (1 + cc) : 0;

  return {
    a0,
    av,
    ac,
    ar,
    af,
    accionesExtra,
    incrementoAcciones,
    nuevoPromedio,
    precioBreakEven,
    precioCompraMaximo,
    valorObjetivo,
    precioObjetivo,
    valorFuturo,
    ganancia,
    roi,
    valorHold,
    beneficioExtra,
  };
}

/** Determina si a un precio de recompra dado se ganan, mantienen o pierden acciones. */
export function getRecompraStatus(precioCompra: number, precioCompraMaximo: number): RecompraStatus {
  if (precioCompra < precioCompraMaximo) return 'gana';
  if (precioCompra === precioCompraMaximo) return 'neutral';
  return 'pierde';
}

/**
 * Ejecuta múltiples rondas encadenadas (CU-05 / RF-14).
 * El capital permanece fijo (no se aporta capital adicional, según el
 * objetivo general de la app); el precio promedio se recalcula en cada
 * ronda a partir del resultado de la ronda anterior, de forma que la
 * cantidad de acciones de entrada de la ronda n sea Af(n-1).
 */
export function runRounds(
  capital: number,
  precioPromedioInicial: number,
  comisionVenta: number,
  comisionCompra: number,
  rounds: Round[]
): RoundResult[] {
  const a0Total = capital / precioPromedioInicial;
  let currentPromedio = precioPromedioInicial;

  return rounds.map((round) => {
    const result = simulate({
      capital,
      precioPromedio: currentPromedio,
      porcentajeVenta: round.porcentajeVenta,
      precioVenta: round.precioVenta,
      precioCompra: round.precioCompra,
      comisionVenta,
      comisionCompra,
      precioFuturo: 0,
      gananciaObjetivo: 0,
    });

    currentPromedio = result.nuevoPromedio;
    const incrementoAcumulado = a0Total > 0 ? (result.af / a0Total - 1) * 100 : 0;

    return {
      ...round,
      af: result.af,
      nuevoPromedio: result.nuevoPromedio,
      incrementoAcumulado,
    };
  });
}

/**
 * Genera una tabla de sensibilidad variando el precio de recompra
 * alrededor de un precio base (CU-04 / RF-13).
 */
export function generateScenarios(
  inputs: Omit<SimulationInputs, 'precioCompra' | 'gananciaObjetivo'>,
  basePrecioCompra: number,
  steps: number[] = [-20, -15, -10, -5, 0, 5, 10, 15, 20]
): ScenarioRow[] {
  return steps.map((pct) => {
    const precioCompra = Number((basePrecioCompra * (1 + pct / 100)).toFixed(4));
    const result = simulate({ ...inputs, precioCompra, gananciaObjetivo: 0 });
    const beneficioExtra = result.valorFuturo - result.valorHold;

    return {
      precioCompra,
      af: result.af,
      incrementoAcciones: result.incrementoAcciones,
      nuevoPromedio: result.nuevoPromedio,
      precioBreakEven: result.precioBreakEven,
      valorFuturo: result.valorFuturo,
      roi: result.roi,
      beneficioExtra,
    };
  });
}
