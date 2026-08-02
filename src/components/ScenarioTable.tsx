import { useMemo, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { generateScenarios } from '../engine/calculator';
import { formatCurrency, formatNumber, formatPercent } from '../utils/format';
import Card from './ui/Card';
import SectionTitle from './ui/SectionTitle';
import Field from './ui/Field';

const tooltipStyle = {
  background: '#121614',
  border: '1px solid #232B27',
  borderRadius: 8,
  fontSize: 12,
  color: '#EDEFEA',
};

const axisTick = { fill: '#8A948D', fontSize: 11 };

export default function ScenarioTable() {
  const [capital, setCapital] = useState(10000);
  const [precioPromedio, setPrecioPromedio] = useState(50);
  const [precioVenta, setPrecioVenta] = useState(55);
  const [porcentajeVenta, setPorcentajeVenta] = useState(30);
  const [comisionVenta, setComisionVenta] = useState(0.1);
  const [comisionCompra, setComisionCompra] = useState(0.1);
  const [precioFuturo, setPrecioFuturo] = useState(60);

  const valid = capital > 0 && precioPromedio > 0 && precioVenta > 0;

  const scenarios = useMemo(() => {
    if (!valid) return [];
    return generateScenarios(
      { capital, precioPromedio, porcentajeVenta, precioVenta, comisionVenta, comisionCompra, precioFuturo },
      precioVenta
    );
  }, [capital, precioPromedio, porcentajeVenta, precioVenta, comisionVenta, comisionCompra, precioFuturo, valid]);

  return (
    <div className="flex flex-col gap-4">
      <Card className="flex flex-col gap-4">
        <SectionTitle>Parámetros fijos</SectionTitle>
        <div className="grid grid-cols-4 gap-3">
          <Field label="Capital" suffix="USD" value={capital} step={100} onChange={setCapital} />
          <Field label="Precio promedio" suffix="USD" value={precioPromedio} onChange={setPrecioPromedio} />
          <Field label="Precio de venta" suffix="USD" value={precioVenta} onChange={setPrecioVenta} />
          <Field label="% a vender" suffix="%" value={porcentajeVenta} step={1} min={0} max={100} onChange={setPorcentajeVenta} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Field label="Comisión venta" suffix="%" value={comisionVenta} onChange={setComisionVenta} />
          <Field label="Comisión compra" suffix="%" value={comisionCompra} onChange={setComisionCompra} />
          <Field label="Precio futuro" suffix="USD" value={precioFuturo} onChange={setPrecioFuturo} />
        </div>
      </Card>

      <Card>
        <SectionTitle>Sensibilidad: acciones finales vs. precio de recompra</SectionTitle>
        <div style={{ height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={scenarios}>
              <CartesianGrid strokeDasharray="3 3" stroke="#232B27" vertical={false} />
              <XAxis
                dataKey="precioCompra"
                tick={axisTick}
                axisLine={{ stroke: '#232B27' }}
                tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <YAxis tick={axisTick} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => [formatNumber(Number(value)), 'Acciones finales']}
                labelFormatter={(v) => `Recompra: $${v}`}
              />
              <Line type="monotone" dataKey="af" stroke="#34C495" strokeWidth={2} dot={{ r: 3, fill: '#34C495' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <SectionTitle>Tabla de escenarios</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-text-secondary text-left border-b border-border">
                <th className="py-2 px-2 font-medium">P. recompra</th>
                <th className="py-2 px-2 font-medium">Af</th>
                <th className="py-2 px-2 font-medium">Incremento</th>
                <th className="py-2 px-2 font-medium">Nuevo promedio</th>
                <th className="py-2 px-2 font-medium">Break even</th>
                <th className="py-2 px-2 font-medium">Valor futuro</th>
                <th className="py-2 px-2 font-medium">ROI</th>
                <th className="py-2 px-2 font-medium">vs HOLD</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {scenarios.map((s) => (
                <tr key={s.precioCompra} className="border-b border-border hover:bg-surface-hover">
                  <td className="py-2 px-2 text-text-primary">{formatCurrency(s.precioCompra)}</td>
                  <td className="py-2 px-2">{formatNumber(s.af)}</td>
                  <td className={`py-2 px-2 ${s.incrementoAcciones >= 0 ? 'text-gain' : 'text-loss'}`}>
                    {formatPercent(s.incrementoAcciones)}
                  </td>
                  <td className="py-2 px-2">{formatCurrency(s.nuevoPromedio)}</td>
                  <td className="py-2 px-2">{formatCurrency(s.precioBreakEven)}</td>
                  <td className="py-2 px-2">{formatCurrency(s.valorFuturo)}</td>
                  <td className={`py-2 px-2 ${s.roi >= 0 ? 'text-gain' : 'text-loss'}`}>{formatPercent(s.roi)}</td>
                  <td className={`py-2 px-2 ${s.beneficioExtra >= 0 ? 'text-gain' : 'text-loss'}`}>
                    {formatCurrency(s.beneficioExtra)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
