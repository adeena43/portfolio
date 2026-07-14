import { githubStats } from '../data/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { GlassCard } from './ui/GlassCard';
import { Github, Activity, GitBranch } from 'lucide-react';

export function GitHubSection() {
  return (
    <section id="github" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="GitHub"
          title="A live coding footprint that backs up the portfolio narrative."
          description="Embedded stats make the profile feel grounded in public activity while keeping the section visually elevated."
        />

        <Reveal>
          <div className="mt-12 grid gap-6 xl:grid-cols-2">
            <GlassCard>
              <div className="mb-4 flex items-center gap-3">
                <Github className="h-5 w-5 text-aura-300" />
                <h3 className="font-display text-xl font-semibold text-white">GitHub stats</h3>
              </div>
              <img src={githubStats.stats} alt="GitHub stats for Adina Faraz" className="w-full rounded-2xl border border-white/10" loading="lazy" decoding="async" />
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <img src={githubStats.languages} alt="Top languages for Adina Faraz" className="w-full rounded-2xl border border-white/10" loading="lazy" decoding="async" />
                <img src={githubStats.streak} alt="GitHub streak for Adina Faraz" className="w-full rounded-2xl border border-white/10" loading="lazy" decoding="async" />
              </div>
            </GlassCard>

            <GlassCard>
              <div className="mb-4 flex items-center gap-3">
                <Activity className="h-5 w-5 text-aura-300" />
                <h3 className="font-display text-xl font-semibold text-white">Contribution graph</h3>
              </div>
              <img src={githubStats.activity} alt="GitHub contribution activity graph for Adina Faraz" className="w-full rounded-2xl border border-white/10" loading="lazy" decoding="async" />
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Signal</p>
                  <p className="mt-2 text-sm leading-7 text-slate-200">Active across AI, frontend, and automation repositories with a strong product-first footprint.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Pattern</p>
                  <p className="mt-2 text-sm leading-7 text-slate-200">Visible experimentation across notebooks, assistants, and full-stack systems.</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
                <GitBranch className="h-4 w-4 text-aura-300" />
                Recent repository activity and profile momentum are reflected in the public GitHub page.
              </div>
            </GlassCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}