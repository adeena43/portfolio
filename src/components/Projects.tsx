import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Layers3, Sparkles, Target } from 'lucide-react';
import { projects } from '../data/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { GlassCard } from './ui/GlassCard';
import { ActionButton, ActionLink } from './ui/ActionButton';
import { ProjectModal } from './ProjectModal';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);

  return (
    <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work with strong product value and visible technical depth."
          description="The flagship healthcare automation is highlighted first, followed by the strongest AI and ML repositories from the public GitHub profile."
        />

        <Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className={project.featured ? 'lg:col-span-2' : ''}
              >
                <GlassCard className={`group h-full overflow-hidden p-0 ${project.featured ? 'border-aura-400/20' : ''}`}>
                  <div className={`relative border-b border-white/10 bg-gradient-to-br ${project.accent} p-5 sm:p-6`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_25%)] opacity-30" />
                    <div className="relative flex min-h-[240px] flex-col justify-between rounded-[28px] border border-white/10 bg-slate-950/45 p-5 backdrop-blur-sm sm:min-h-[280px]">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.3em] text-white/80">{project.category}</p>
                          <h3 className="mt-3 max-w-xl font-display text-xl font-semibold text-white sm:text-2xl">{project.name}</h3>
                        </div>
                        <div className="hidden rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white sm:block">
                          {project.repo}
                        </div>
                      </div>

                      <div className="mt-8 grid gap-4 md:grid-cols-[1.1fr_0.9fr] md:items-end">
                        <div className="space-y-4">
                          <p className="max-w-2xl text-sm leading-7 text-white/90">{project.description}</p>
                          <p className="max-w-2xl text-xs leading-6 text-white/75 sm:text-sm">{project.longDescription}</p>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span key={tech} className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-3xl border border-white/10 bg-white/8 p-4 text-sm text-white/90 shadow-[0_0_0_1px_rgba(255,255,255,0.03)]">
                          <p className="text-xs uppercase tracking-[0.3em] text-white/70">Project snapshot</p>
                          <div className="mt-4 space-y-3">
                            <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-aura-300">
                                <Sparkles className="h-3.5 w-3.5" />
                                Key outcome
                              </div>
                              <p className="mt-3 text-sm leading-6 text-white/90">{project.highlights[0]}</p>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div className="rounded-2xl border border-white/10 bg-white/6 p-3">
                                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
                                  <Layers3 className="h-3.5 w-3.5" />
                                  System
                                </div>
                                <p className="mt-2 text-xs leading-5 text-white/85">{project.highlights[1] ?? project.longDescription}</p>
                              </div>
                              <div className="rounded-2xl border border-white/10 bg-white/6 p-3">
                                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
                                  <Target className="h-3.5 w-3.5" />
                                  Impact
                                </div>
                                <p className="mt-2 text-xs leading-5 text-white/85">{project.highlights[2] ?? project.description}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                    <div className="flex gap-3">
                      <ActionLink href={project.githubUrl} target="_blank" rel="noreferrer">
                        <Github className="h-4 w-4" />
                        GitHub
                      </ActionLink>
                      <ActionButton type="button" onClick={() => setSelectedProject(project)}>
                        Live Demo
                        <ArrowUpRight className="h-4 w-4" />
                      </ActionButton>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left text-sm font-medium text-aura-300 transition hover:text-white"
                    >
                      Open project preview
                    </button>
                  </div>
                </GlassCard>
              </motion.article>
            ))}
          </div>
        </Reveal>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}