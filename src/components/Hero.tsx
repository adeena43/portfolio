import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { heroRotatingTitles } from '../data/portfolio';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { ActionLink } from './ui/ActionButton';
import { GlassCard } from './ui/GlassCard';

export function Hero() {
  const typing = useTypingEffect(heroRotatingTitles);

  return (
    <section id="top" className="relative px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-aura-400/20 bg-aura-400/10 px-4 py-2 text-xs font-medium text-aura-300">
            <span className="h-2 w-2 rounded-full bg-aura-400 shadow-[0_0_18px_rgba(120,230,255,0.9)]" />
            Available for premium AI and Flutter product work
          </div>

          <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi
            <span className="mt-4 block text-gradient">I&apos;m Adina Faraz</span>
          </h1>

          <div className="mt-6 space-y-2 text-xl font-semibold sm:text-2xl">
            <p className="text-white">{typing}</p>
            <p className="text-slate-400">AI Automation Builder</p>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            I&apos;m passionate about building intelligent AI systems, LLM-powered applications, automation workflows,
            and scalable full-stack solutions that solve real-world problems.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ActionLink href="#projects">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </ActionLink>
            <ActionLink href="#contact">
              <Mail className="h-4 w-4" />
              Contact Me
            </ActionLink>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative"
        >
          <GlassCard className="relative overflow-hidden p-0">
            <div className="absolute inset-0 bg-gradient-to-br from-aura-500/20 via-transparent to-fuchsia-500/10" />
            <div className="relative space-y-5 p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-rose-400" />
                <div className="h-3 w-3 rounded-full bg-amber-300" />
                <div className="h-3 w-3 rounded-full bg-emerald-300" />
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-5 shadow-2xl shadow-aura-400/10">
                <p className="text-xs uppercase tracking-[0.3em] text-aura-300">Core Focus</p>
                <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-slate-300 sm:text-sm">
                  {['AI Agents', 'RAG Systems', 'Automation', 'Flutter Apps', 'FastAPI', 'n8n'].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { value: 'FAST NUCES', label: 'AI Undergraduate' },
                  { value: 'Gold Medalist', label: 'Academic Excellence' },
                  { value: '1st Position', label: 'Competition Winner' },
                  { value: 'Open Source', label: 'Repository Activity' },
                ].map((metric) => (
                  <div key={metric.label} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="font-display text-base font-semibold text-white sm:text-lg">{metric.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}