type Tone = 'default' | 'gain' | 'loss' | 'accent';

interface MetricCardProps {
  label: string;
  value: string;
  sub?: string;
  tone?: Tone;
}

const toneClasses: Record<Tone, string> = {
  default: 'text-text-primary',
  gain: 'text-gain',
  loss: 'text-loss',
  accent: 'text-accent',
};

export default function MetricCard({ label, value, sub, tone = 'default' }: MetricCardProps) {
  return (
    <div className="bg-ink border border-border rounded-lg px-4 py-3">
      <div className="text-[11px] text-text-secondary mb-1">{label}</div>
      <div className={`text-xl font-mono font-medium ${toneClasses[tone]}`}>{value}</div>
      {sub && <div className="text-xs text-text-tertiary mt-0.5">{sub}</div>}
    </div>
  );
}
