export interface SimulationInputs {
  capital: number;
  precioPromedio: number;
  precioFuturo: number;
  porcentajeVenta: number;
  precioVenta: number;
  precioCompra: number;
  comisionVenta: number;
  comisionCompra: number;
  gananciaObjetivo: number;
}

export interface SimulationResult {
  a0: number;
  av: number;
  ac: number;
  ar: number;
  af: number;
  accionesExtra: number;
  incrementoAcciones: number;
  nuevoPromedio: number;
  precioBreakEven: number;
  precioCompraMaximo: number;
  valorObjetivo: number;
  precioObjetivo: number;
  valorFuturo: number;
  ganancia: number;
  roi: number;
  valorHold: number;
  beneficioExtra: number;
}

export interface Round {
  id: string;
  porcentajeVenta: number;
  precioVenta: number;
  precioCompra: number;
}

export interface RoundResult extends Round {
  af: number;
  nuevoPromedio: number;
  incrementoAcumulado: number;
}

export interface ScenarioRow {
  precioCompra: number;
  af: number;
  incrementoAcciones: number;
  nuevoPromedio: number;
  precioBreakEven: number;
  valorFuturo: number;
  roi: number;
  beneficioExtra: number;
}

export type RecompraStatus = 'gana' | 'neutral' | 'pierde';
