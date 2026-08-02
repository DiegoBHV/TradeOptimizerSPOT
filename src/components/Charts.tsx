import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { SimulationResult } from '../types/trading';
import Card from './ui/Card';
import SectionTitle from './ui/SectionTitle';

interface ChartsProps {
  result: SimulationResult;
}

const tooltipStyle = {
  background: '#121614',
  border: '1px solid #232B27',
  borderRadius: 8,
  fontSize: 12,
  color: '#EDEFEA',
};

const axisTick = { fill: '#8A948D', fontSize: 11 };

export default function Charts({ result }: ChartsProps) {
  const accionesData = [
    { name: 'Iniciales', value: Number(result.a0.toFixed(4)) },
    { name: 'Finales', value: Number(result.af.toFixed(4)) },
  ];
  const valorData = [
    { name: 'HOLD', value: Number(result.valorHold.toFixed(2)) },
    { name: 'Estrategia', value: Number(result.valorFuturo.toFixed(2)) },
  ];

  return (
    <Card>
      <SectionTitle>Gráficos</SectionTitle>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <div className="text-xs text-text-secondary mb-2">Acciones: inicial vs. final</div>
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={accionesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#232B27" vertical={false} />
                <XAxis dataKey="name" tick={axisTick} axisLine={{ stroke: '#232B27' }} tickLine={false} />
                <YAxis tick={axisTick} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#171C19' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  <Cell fill="#5DCAA5" />
                  <Cell fill="#34C495" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div>
          <div className="text-xs text-text-secondary mb-2">Valor futuro: HOLD vs. estrategia</div>
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={valorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#232B27" vertical={false} />
                <XAxis dataKey="name" tick={axisTick} axisLine={{ stroke: '#232B27' }} tickLine={false} />
                <YAxis tick={axisTick} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  cursor={{ fill: '#171C19' }}
                  formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Valor']}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  <Cell fill="#5B645E" />
                  <Cell fill="#34C495" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </Card>
  );
}
