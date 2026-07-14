import { skills } from '../data/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { GlassCard } from './ui/GlassCard';
import { Cpu, Database, FileCode2, WandSparkles } from 'lucide-react';

const icons = [FileCode2, Cpu, WandSparkles, Database, Cpu, FileCode2];

export function Skills() {
  return (
    <section id="skills" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="A focused stack for AI products, automation, and polished web interfaces."
          description="Grouped into clear categories so recruiters can quickly understand the breadth and depth of the toolkit."
        />

        <Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {skills.map((group, index) => {
              const Icon = icons[index % icons.length];

              return (
                <GlassCard key={group.title} className="group h-full">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-aura-400/10 text-aura-300 ring-1 ring-aura-400/20 transition group-hover:scale-105 group-hover:bg-aura-400/15">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 transition hover:border-aura-400/30 hover:bg-aura-400/10">
                        {item}
                      </span>
                    ))}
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