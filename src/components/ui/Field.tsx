import { numOrEmpty } from '../../utils/format';

interface FieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  step?: number;
  min?: number;
  max?: number;
  suffix?: string;
}

export default function Field({ label, value, onChange, step = 0.01, min, max, suffix }: FieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs text-text-secondary">{label}</span>
      <div className="relative">
        <input
          type="number"
          value={numOrEmpty(value)}
          step={step}
          min={min}
          max={max}
          onChange={(e) => onChange(e.target.valueAsNumber)}
          className="w-full bg-ink border border-border rounded-lg px-3 py-2 text-sm font-mono text-text-primary focus:outline-none focus:border-accent transition-colors"
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-text-tertiary pointer-events-none">
            {suffix}
          </span>
        )}
      </div>
    </label>
  );
}
