import { ChevronUp } from 'lucide-react';

export function BackToTop({ visible }: { visible: boolean }) {
  if (!visible) return null;

  return (
    <a
      href="#top"
      className="fixed bottom-5 right-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white backdrop-blur transition hover:border-aura-400/40 hover:bg-white/20"
      aria-label="Back to top"
    >
      <ChevronUp className="h-5 w-5" />
    </a>
  );
}