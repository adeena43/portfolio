import { useEffect, useState } from 'react';

const orbClasses = [
  'left-[6%] top-[10%] h-72 w-72',
  'right-[8%] top-[18%] h-80 w-80',
  'left-[18%] bottom-[12%] h-64 w-64',
];

export function BackgroundEffects() {
  const [particles, setParticles] = useState<Array<{ left: number; top: number; delay: number; size: number }>>([]);

  useEffect(() => {
    const next = Array.from({ length: 18 }, (_, index) => ({
      left: (index * 13) % 100,
      top: (index * 19) % 100,
      delay: (index % 6) * 0.7,
      size: 2 + (index % 3),
    }));
    setParticles(next);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="noise absolute inset-0 opacity-40 mix-blend-soft-light" />

      {orbClasses.map((className, index) => (
        <div
          key={className}
          className={`absolute ${className} rounded-full bg-aura-500/20 blur-3xl animate-floatSlow`}
          style={{ animationDelay: `${index * 1.6}s` }}
        />
      ))}

      <div className="absolute inset-0">
        {particles.map((particle, index) => (
          <span
            key={index}
            className="absolute rounded-full bg-white/60 shadow-[0_0_18px_rgba(120,230,255,0.55)] animate-pulseGlow"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      <div
        className="absolute left-[var(--cursor-x)] top-[var(--cursor-y)] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aura-400/12 blur-3xl transition-transform duration-1000"
        style={{ filter: 'blur(80px)' }}
      />
    </div>
  );
}