import { Wallet, ArrowLeftRight, Percent, AlertTriangle } from 'lucide-react';
import type { SimulationInputs } from '../types/trading';
import Card from './ui/Card';
import SectionTitle from './ui/SectionTitle';
import Field from './ui/Field';

interface InputPanelProps {
  inputs: SimulationInputs;
  errors: string[];
  onChange: <K extends keyof SimulationInputs>(key: K, value: SimulationInputs[K]) => void;
}

export default function InputPanel({ inputs, errors, onChange }: InputPanelProps) {
  return (
    <Card className="flex flex-col gap-6">
      <div>
        <SectionTitle icon={<Wallet size={14} aria-hidden="true" />}>Posición actual</SectionTitle>
        <div className="grid grid-cols-3 gap-3">
          <Field label="Capital" suffix="USD" value={inputs.capital} step={100} onChange={(v) => onChange('capital', v)} />
          <Field label="Precio promedio" suffix="USD" value={inputs.precioPromedio} onChange={(v) => onChange('precioPromedio', v)} />
          <Field label="Precio futuro" suffix="USD" value={inputs.precioFuturo} onChange={(v) => onChange('precioFuturo', v)} />
        </div>
      </div>

      <div>
        <SectionTitle icon={<ArrowLeftRight size={14} aria-hidden="true" />}>Operación</SectionTitle>
        <div className="grid grid-cols-4 gap-3">
          <Field label="% a vender" suffix="%" value={inputs.porcentajeVenta} step={1} min={0} max={100} onChange={(v) => onChange('porcentajeVenta', v)} />
          <Field label="Precio de venta" suffix="USD" value={inputs.precioVenta} onChange={(v) => onChange('precioVenta', v)} />
          <Field label="Precio de recompra" suffix="USD" value={inputs.precioCompra} onChange={(v) => onChange('precioCompra', v)} />
          <Field label="Ganancia objetivo" suffix="%" value={inputs.gananciaObjetivo} step={1} onChange={(v) => onChange('gananciaObjetivo', v)} />
        </div>
      </div>

      <div>
        <SectionTitle icon={<Percent size={14} aria-hidden="true" />}>Comisiones</SectionTitle>
        <div className="grid grid-cols-2 gap-3 max-w-xs">
          <Field label="Comisión venta" suffix="%" value={inputs.comisionVenta} min={0} max={99.99} onChange={(v) => onChange('comisionVenta', v)} />
          <Field label="Comisión compra" suffix="%" value={inputs.comisionCompra} min={0} max={99.99} onChange={(v) => onChange('comisionCompra', v)} />
        </div>
      </div>

      {errors.length > 0 && (
        <div className="flex items-start gap-2 bg-loss/10 border border-loss/20 rounded-lg px-3 py-2.5">
          <AlertTriangle size={15} className="text-loss shrink-0 mt-0.5" aria-hidden="true" />
          <ul className="text-xs text-loss space-y-1">
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
