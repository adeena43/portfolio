import { useEffect } from 'react';

export function useCursorGlow() {
  useEffect(() => {
    const updatePosition = (event: PointerEvent) => {
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', updatePosition, { passive: true });

    return () => window.removeEventListener('pointermove', updatePosition);
  }, []);
}