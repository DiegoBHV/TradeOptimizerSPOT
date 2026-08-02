import { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { useSimulation } from './hooks/useSimulation';
import Tabs from './components/Tabs';
import InputPanel from './components/InputPanel';
import ResultsPanel from './components/ResultsPanel';
import Charts from './components/Charts';
import RoundsPanel from './components/RoundsPanel';
import ScenarioTable from './components/ScenarioTable';

const TABS = [
  { id: 'simulacion', label: 'Simulación' },
  { id: 'rondas', label: 'Múltiples rondas' },
  { id: 'escenarios', label: 'Escenarios' },
];

export default function App() {
  const [tab, setTab] = useState('simulacion');
  const { inputs, updateField, errors, result } = useSimulation();

  return (
    <div className="min-h-screen bg-ink text-text-primary">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <header className="flex items-center gap-2.5 mb-8">
          <TrendingUp size={20} className="text-accent" aria-hidden="true" />
          <h1 className="text-lg font-medium">Simulador de recompra estratégica</h1>
        </header>

        <Tabs active={tab} onChange={setTab} items={TABS} />

        {tab === 'simulacion' && (
          <div className="flex flex-col gap-4">
            <InputPanel inputs={inputs} errors={errors} onChange={updateField} />
            {result && (
              <>
                <ResultsPanel result={result} gananciaObjetivo={inputs.gananciaObjetivo} precioCompra={inputs.precioCompra} />
                <Charts result={result} />
              </>
            )}
          </div>
        )}

        {tab === 'rondas' && <RoundsPanel />}
        {tab === 'escenarios' && <ScenarioTable />}
      </div>
    </div>
  );
}
