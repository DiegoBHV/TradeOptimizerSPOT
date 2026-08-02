import { useMemo, useState } from 'react';
import type { SimulationInputs, SimulationResult } from '../types/trading';
import { simulate, validateInputs } from '../engine/calculator';

const DEFAULT_INPUTS: SimulationInputs = {
  capital: 10000,
  precioPromedio: 50,
  precioFuturo: 60,
  porcentajeVenta: 30,
  precioVenta: 55,
  precioCompra: 45,
  comisionVenta: 0.1,
  comisionCompra: 0.1,
  gananciaObjetivo: 20,
};

export function useSimulation(initial: Partial<SimulationInputs> = {}) {
  const [inputs, setInputs] = useState<SimulationInputs>({ ...DEFAULT_INPUTS, ...initial });

  const errors = useMemo(() => validateInputs(inputs), [inputs]);

  const result: SimulationResult | null = useMemo(() => {
    if (errors.length > 0) return null;
    return simulate(inputs);
  }, [inputs, errors]);

  function updateField<K extends keyof SimulationInputs>(key: K, value: SimulationInputs[K]) {
    setInputs((prev) => ({ ...prev, [key]: value }));
  }

  return { inputs, updateField, errors, result };
}
