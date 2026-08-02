import type { SimulationResult } from '../types/trading';
import { getRecompraStatus } from '../engine/calculator';
import { formatCurrency, formatNumber, formatPercent } from '../utils/format';
import Card from './ui/Card';
import SectionTitle from './ui/SectionTitle';
import MetricCard from './ui/MetricCard';
import Badge from './ui/Badge';

interface ResultsPanelProps {
  result: SimulationResult;
  gananciaObjetivo: number;
  precioCompra: number;
}

const statusLabel = { gana: 'Gana acciones', neutral: 'Sin cambio', pierde: 'Pierde acciones' } as const;
const statusTone = { gana: 'gain', neutral: 'neutral', pierde: 'loss' } as const;

export default function ResultsPanel({ result, gananciaObjetivo, precioCompra }: ResultsPanelProps) {
  const status = getRecompraStatus(precioCompra, result.precioCompraMaximo);

  return (
    <Card className="flex flex-col gap-6">
      <div>
        <SectionTitle>Acciones</SectionTitle>
        <div className="grid grid-cols-4 gap-3">
          <MetricCard label="Iniciales (A₀)" value={formatNumber(result.a0)} />
          <MetricCard label="Vendidas (Av)" value={formatNumber(result.av)} />
          <MetricCard label="Recompradas (Ar)" value={formatNumber(result.ar)} />
          <MetricCard
            label="Finales (Af)"
            value={formatNumber(result.af)}
            sub={formatPercent(result.incrementoAcciones)}
            tone={result.incrementoAcciones >= 0 ? 'gain' : 'loss'}
          />
        </div>
      </div>

      <div>
        <SectionTitle>Precios clave</SectionTitle>
        <div className="grid grid-cols-4 gap-3">
          <MetricCard label="Nuevo promedio" value={formatCurrency(result.nuevoPromedio)} />
          <MetricCard label="Break even" value={formatCurrency(result.precioBreakEven)} />
          <MetricCard
            label={`Precio objetivo (${gananciaObjetivo}%)`}
            value={formatCurrency(result.precioObjetivo)}
            tone="accent"
          />
          <div className="bg-ink border border-border rounded-lg px-4 py-3">
            <div className="text-[11px] text-text-secondary mb-1">Recompra máxima</div>
            <div className="text-xl font-mono font-medium text-text-primary">
              {formatCurrency(result.precioCompraMaximo)}
            </div>
            <div className="mt-1">
              <Badge tone={statusTone[status]}>{statusLabel[status]}</Badge>
            </div>
          </div>
        </div>
      </div>

      <div>
        <SectionTitle>Rentabilidad proyectada</SectionTitle>
        <div className="grid grid-cols-4 gap-3">
          <MetricCard label="Valor futuro estrategia" value={formatCurrency(result.valorFuturo)} />
          <MetricCard label="Valor futuro HOLD" value={formatCurrency(result.valorHold)} />
          <MetricCard
            label="Beneficio extra"
            value={formatCurrency(result.beneficioExtra)}
            tone={result.beneficioExtra >= 0 ? 'gain' : 'loss'}
          />
          <MetricCard
            label="ROI estrategia"
            value={formatPercent(result.roi)}
            tone={result.roi >= 0 ? 'gain' : 'loss'}
          />
        </div>
      </div>
    </Card>
  );
}
