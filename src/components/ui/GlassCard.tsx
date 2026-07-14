import { cn } from '../../lib/cn';
import type { ReactNode } from 'react';

export function GlassCard({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('glass-panel rounded-3xl p-6', className)}>{children}</div>;
}