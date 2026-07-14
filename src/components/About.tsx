import { aboutSummary } from '../data/portfolio';
import { GlassCard } from './ui/GlassCard';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { BookOpen, Brain, Sparkles, Workflow } from 'lucide-react';

const pillars = [
  { title: 'AI Development', icon: Brain, text: 'Builds practical LLM applications, RAG systems, and multi-agent workflows.' },
  { title: 'Automation', icon: Workflow, text: 'Uses n8n and connected tools to automate complex real-world workflows.' },
  { title: 'Open Source', icon: Sparkles, text: 'Maintains a visible GitHub presence with projects across AI, ML, and frontend work.' },
  { title: 'Academic Strength', icon: BookOpen, text: 'FAST NUCES AI undergraduate with Gold Medal and Dean\'s List recognition.' },
];

export function About() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About"
          title="Built for real product thinking, not just aesthetics."
          description="A concise summary of the background, discipline, and technical direction behind the work."
        />

        <Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <GlassCard>
              <p className="text-base leading-8 text-slate-300 sm:text-lg">{aboutSummary}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  'Frontend Developer Internship with React and REST APIs.',
                  'Hands-on AI development across RAG, agents, and automation.',
                  'Healthcare-focused systems with practical user value.',
                  'A strong bias for polished interfaces and clean delivery.',
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;

                return (
                  <GlassCard key={pillar.title} className="group transition-transform duration-300 hover:-translate-y-1">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/8 text-aura-300 ring-1 ring-white/10 transition group-hover:bg-aura-400/15 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">{pillar.title}</p>
                        <p className="mt-2 text-sm leading-6 text-slate-300">{pillar.text}</p>
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}