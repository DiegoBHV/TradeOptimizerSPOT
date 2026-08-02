import { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { Round } from '../types/trading';
import { runRounds } from '../engine/calculator';
import { formatCurrency, formatNumber, formatPercent, numOrEmpty } from '../utils/format';
import Card from './ui/Card';
import SectionTitle from './ui/SectionTitle';
import Field from './ui/Field';
import MetricCard from './ui/MetricCard';

let roundIdCounter = 1;
function newRound(): Round {
  return { id: `r-${roundIdCounter++}`, porcentajeVenta: 30, precioVenta: 55, precioCompra: 45 };
}

const cellInputClass =
  'bg-ink border border-border rounded-md px-2 py-1 text-xs font-mono text-text-primary focus:outline-none focus:border-accent w-full';

export default function RoundsPanel() {
  const [capital, setCapital] = useState(10000);
  const [precioPromedio, setPrecioPromedio] = useState(50);
  const [precioFuturo, setPrecioFuturo] = useState(60);
  const [comisionVenta, setComisionVenta] = useState(0.1);
  const [comisionCompra, setComisionCompra] = useState(0.1);
  const [rounds, setRounds] = useState<Round[]>([newRound()]);

  function updateRound(id: string, patch: Partial<Round>) {
    setRounds((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }
  function addRound() {
    setRounds((prev) => [...prev, newRound()]);
  }
  function removeRound(id: string) {
    setRounds((prev) => (prev.length > 1 ? prev.filter((r) => r.id !== id) : prev));
  }

  const valid = capital > 0 && precioPromedio > 0;
  const results = useMemo(
    () => (valid ? runRounds(capital, precioPromedio, comisionVenta, comisionCompra, rounds) : []),
    [capital, precioPromedio, comisionVenta, comisionCompra, rounds, valid]
  );

  const a0 = valid ? capital / precioPromedio : 0;
  const last = results[results.length - 1];
  const af = last ? last.af : a0;
  const incrementoTotal = a0 > 0 ? (af / a0 - 1) * 100 : 0;
  const nuevoPromedio = last ? last.nuevoPromedio : precioPromedio;
  const valorFuturo = af * precioFuturo;
  const valorHold = a0 * precioFuturo;
  const beneficioExtra = valorFuturo - valorHold;

  return (
    <div className="flex flex-col gap-4">
      <Card className="flex flex-col gap-6">
        <div>
          <SectionTitle>Configuración base</SectionTitle>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Capital inicial" suffix="USD" value={capital} step={100} onChange={setCapital} />
            <Field label="Precio promedio" suffix="USD" value={precioPromedio} onChange={setPrecioPromedio} />
            <Field label="Precio futuro" suffix="USD" value={precioFuturo} onChange={setPrecioFuturo} />
          </div>
        </div>
        <div>
          <SectionTitle>Comisiones globales</SectionTitle>
          <div className="grid grid-cols-2 gap-3 max-w-xs">
            <Field label="Comisión venta" suffix="%" value={comisionVenta} onChange={setComisionVenta} />
            <Field label="Comisión compra" suffix="%" value={comisionCompra} onChange={setComisionCompra} />
          </div>
        </div>
      </Card>

      <Card>
        <SectionTitle>Rondas</SectionTitle>
        <div className="flex flex-col gap-1">
          <div className="grid grid-cols-[28px_1fr_1fr_1fr_1fr_1fr_28px] gap-2 text-[11px] text-text-secondary px-1 pb-1">
            <span>#</span>
            <span>% venta</span>
            <span>P. venta</span>
            <span>P. recompra</span>
            <span>Af</span>
            <span>Incremento</span>
            <span />
          </div>
          {rounds.map((round, i) => {
            const res = results[i];
            return (
              <div
                key={round.id}
                className="grid grid-cols-[28px_1fr_1fr_1fr_1fr_1fr_28px] gap-2 items-center py-1.5 border-t border-border"
              >
                <span className="text-xs text-text-secondary">{i + 1}</span>
                <input
                  type="number"
                  value={numOrEmpty(round.porcentajeVenta)}
                  step={1}
                  min={0}
                  max={100}
                  onChange={(e) => updateRound(round.id, { porcentajeVenta: e.target.valueAsNumber })}
                  className={cellInputClass}
                />
                <input
                  type="number"
                  value={numOrEmpty(round.precioVenta)}
                  step={0.01}
                  onChange={(e) => updateRound(round.id, { precioVenta: e.target.valueAsNumber })}
                  className={cellInputClass}
                />
                <input
                  type="number"
                  value={numOrEmpty(round.precioCompra)}
                  step={0.01}
                  onChange={(e) => updateRound(round.id, { precioCompra: e.target.valueAsNumber })}
                  className={cellInputClass}
                />
                <span className="text-xs font-mono text-text-primary">{res ? formatNumber(res.af) : '—'}</span>
                <span className={`text-xs font-mono ${res && res.incrementoAcumulado >= 0 ? 'text-gain' : 'text-loss'}`}>
                  {res ? formatPercent(res.incrementoAcumulado) : '—'}
                </span>
                <button
                  onClick={() => removeRound(round.id)}
                  aria-label="Eliminar ronda"
                  className="text-text-tertiary hover:text-loss transition-colors"
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
        <button
          onClick={addRound}
          className="mt-4 flex items-center gap-1.5 text-xs px-3 py-2 border border-border rounded-lg text-text-secondary hover:text-text-primary hover:border-text-tertiary transition-colors"
        >
          <Plus size={14} aria-hidden="true" /> Agregar ronda
        </button>
      </Card>

      <Card>
        <SectionTitle>Resumen acumulado</SectionTitle>
        <div className="grid grid-cols-4 gap-3 mb-3">
          <MetricCard label="Acciones iniciales" value={formatNumber(a0)} />
          <MetricCard label="Acciones finales" value={formatNumber(af)} tone={incrementoTotal >= 0 ? 'gain' : 'loss'} />
          <MetricCard
            label="Incremento total"
            value={formatPercent(incrementoTotal)}
            tone={incrementoTotal >= 0 ? 'gain' : 'loss'}
          />
          <MetricCard label="Nuevo promedio" value={formatCurrency(nuevoPromedio)} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <MetricCard label="Valor futuro estrategia" value={formatCurrency(valorFuturo)} tone="gain" />
          <MetricCard label="Valor HOLD" value={formatCurrency(valorHold)} />
          <MetricCard
            label="Beneficio extra"
            value={formatCurrency(beneficioExtra)}
            tone={beneficioExtra >= 0 ? 'gain' : 'loss'}
          />
        </div>
      </Card>
    </div>
  );
}
