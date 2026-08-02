import type { ReactNode } from 'react';

type BadgeTone = 'gain' | 'loss' | 'neutral';

const toneClasses: Record<BadgeTone, string> = {
  gain: 'bg-gain/10 text-gain',
  loss: 'bg-loss/10 text-loss',
  neutral: 'bg-accent/10 text-accent',
};

interface BadgeProps {
  tone: BadgeTone;
  children: ReactNode;
}

export default function Badge({ tone, children }: BadgeProps) {
  return (
    <span className={`inline-block text-[11px] font-medium px-2 py-0.5 rounded-md ${toneClasses[tone]}`}>
      {children}
    </span>
  );
}
