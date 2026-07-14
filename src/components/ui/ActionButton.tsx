import { cn } from '../../lib/cn';
import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-aura-400/60 focus:ring-offset-0';

export function ActionButton({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn(base, 'bg-white text-slate-950 hover:bg-aura-400', className)} {...props} />;
}

export function ActionLink({ className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(base, 'border border-white/10 bg-white/5 text-white backdrop-blur hover:border-aura-400/40 hover:bg-white/10', className)}
      {...props}
    />
  );
}