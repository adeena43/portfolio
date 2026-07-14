import { achievements, githubHighlights, recentRepositories } from '../data/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { GlassCard } from './ui/GlassCard';
import { Trophy, Github, Sparkles } from 'lucide-react';

export function Achievements() {
  return (
    <section id="achievements" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Achievements"
          title="Recognition that signals consistency, leadership, and technical momentum."
          description="Recruiters can scan this section quickly to understand the academic and organizational profile."
        />

        <Reveal>
          <div className="mt-12 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <GlassCard>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-aura-400/10 text-aura-300 ring-1 ring-aura-400/20">
                  <Trophy className="h-4 w-4" />
                </div>
                <h3 className="font-display text-xl font-semibold text-white">Academic and leadership highlights</h3>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {achievements.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-6 text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className="grid gap-4">
              {githubHighlights.map((item) => (
                <GlassCard key={item.label}>
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/6 text-aura-300 ring-1 ring-white/10">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.label}</p>
                      <p className="mt-2 font-display text-lg font-semibold text-white">{item.value}</p>
                      <p className="mt-1 text-sm text-slate-300">{item.note}</p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <GlassCard>
              <div className="mb-4 flex items-center gap-3">
                <Github className="h-5 w-5 text-aura-300" />
                <h3 className="font-display text-xl font-semibold text-white">Recent repositories</h3>
              </div>
              <div className="space-y-3">
                {recentRepositories.slice(0, 6).map((repo) => (
                  <div key={repo.name} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                    <p className="font-medium text-white">{repo.name}</p>
                    <p className="mt-1 text-sm text-slate-300">{repo.description}</p>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard>
              <div className="mb-4 flex items-center gap-3">
                <Github className="h-5 w-5 text-aura-300" />
                <h3 className="font-display text-xl font-semibold text-white">Pinned repository</h3>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-aura-300">GitHub profile</p>
                <p className="mt-3 font-display text-2xl font-semibold text-white">ML-Fall25</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">
                  The pinned notebook project visible on the GitHub profile and a strong indicator of the machine learning
                  and experimentation track in the public repository set.
                </p>
              </div>
            </GlassCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}