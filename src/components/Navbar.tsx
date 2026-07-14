import { Menu } from 'lucide-react';
import { ActionLink } from './ui/ActionButton';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-aura-400 to-aura-700 text-sm font-black text-slate-950 shadow-glow transition-transform duration-300 group-hover:scale-105">
            AF
          </div>
          <div>
            <p className="font-display text-sm font-semibold tracking-wide text-white">Adina Faraz</p>
            <p className="text-xs text-slate-400">AI Engineer · Flutter · Automation</p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-300 hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ActionLink href="#contact" className="hidden md:inline-flex">
            Contact Me
          </ActionLink>

          <button className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden" aria-label="Open navigation menu" title="Open navigation menu">
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}