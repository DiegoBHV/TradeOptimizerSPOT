interface TabItem {
  id: string;
  label: string;
}

interface TabsProps {
  active: string;
  onChange: (id: string) => void;
  items: TabItem[];
}

export default function Tabs({ active, onChange, items }: TabsProps) {
  return (
    <div className="flex gap-1.5 mb-6">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onChange(item.id)}
          className={`px-4 py-2 text-sm rounded-lg border transition-colors ${
            active === item.id
              ? 'bg-surface border-accent/40 text-accent'
              : 'border-border text-text-secondary hover:text-text-primary hover:border-text-tertiary'
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
