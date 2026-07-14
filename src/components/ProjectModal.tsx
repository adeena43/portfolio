import { AnimatePresence, motion } from 'framer-motion';
import { Layers3, Sparkles, Target, X } from 'lucide-react';
import { ActionLink } from './ui/ActionButton';
import type { Project } from '../data/portfolio';

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 px-4 py-6 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.3 }}
            className="glass-panel relative w-full max-w-4xl overflow-hidden rounded-[2rem]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-aura-400/30 hover:bg-white/10"
              aria-label="Close project preview"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid gap-6 p-6 lg:grid-cols-[1fr_1.1fr] lg:p-8">
              <div className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${project.accent} p-5`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.32),transparent_28%)] opacity-30" />
                <div className="relative flex h-full min-h-[320px] flex-col justify-between rounded-3xl border border-white/10 bg-slate-950/40 p-5 backdrop-blur-sm">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-white/80">Project snapshot</p>
                    <p className="mt-3 font-display text-xl font-semibold text-white">{project.name}</p>
                    <p className="mt-2 text-sm leading-7 text-white/85">{project.longDescription}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-medium text-white">
                      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
                        <Sparkles className="h-3.5 w-3.5" />
                        What it does
                      </div>
                      <p className="mt-2 text-sm leading-6 text-white/90">{project.highlights[0]}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-medium text-white">
                      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
                        <Layers3 className="h-3.5 w-3.5" />
                        System details
                      </div>
                      <p className="mt-2 text-sm leading-6 text-white/90">{project.highlights[1] ?? project.description}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-medium text-white sm:col-span-2">
                      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
                        <Target className="h-3.5 w-3.5" />
                        Result
                      </div>
                      <p className="mt-2 text-sm leading-6 text-white/90">{project.highlights[2] ?? project.longDescription}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-aura-300">{project.category}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-white">{project.name}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{project.longDescription}</p>

                  <div className="mt-6 space-y-3">
                    {project.highlights.map((highlight) => (
                      <div key={highlight} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                        <span className="mt-1 h-2 w-2 rounded-full bg-aura-400" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <ActionLink href={project.githubUrl} target="_blank" rel="noreferrer">
                    GitHub
                  </ActionLink>
                  <ActionLink href="#contact">Live Demo</ActionLink>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}