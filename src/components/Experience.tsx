import { experience } from '../data/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { GlassCard } from './ui/GlassCard';
import { BriefcaseBusiness, GraduationCap } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Experience"
          title="Professional work and academic leadership with visible impact."
          description="A concise timeline that balances frontend execution, mentoring, and team-based delivery."
        />

        <Reveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {experience.map((item, index) => {
              const Icon = index === 0 ? BriefcaseBusiness : GraduationCap;

              return (
                <GlassCard key={item.role} className="relative overflow-hidden">
                  <div className="absolute left-6 top-6 h-20 w-20 rounded-full bg-aura-400/10 blur-3xl" />
                  <div className="relative flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/6 text-aura-300 ring-1 ring-white/10">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="font-display text-xl font-semibold text-white">{item.role}</h3>
                        <span className="text-sm text-slate-400">{item.period}</span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-aura-300">{item.company}</p>
                      <p className="text-sm text-slate-400">{item.location}</p>
                      <p className="mt-4 text-sm leading-7 text-slate-300">{item.description}</p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}