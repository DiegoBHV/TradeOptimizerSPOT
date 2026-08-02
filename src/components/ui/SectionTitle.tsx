import type { ReactNode } from 'react';

interface SectionTitleProps {
  icon?: ReactNode;
  children: ReactNode;
}

export default function SectionTitle({ icon, children }: SectionTitleProps) {
  return (
    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-text-secondary mb-4">
      {icon}
      <span>{children}</span>
    </div>
  );
}
