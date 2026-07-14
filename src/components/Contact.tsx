import { FormEvent, useState } from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { GlassCard } from './ui/GlassCard';
import { ActionLink } from './ui/ActionButton';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || 'a recruiter'}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="A simple, polished way to start a conversation."
          description="The form is designed for quick recruiter outreach, while the links below provide direct access to the professional profiles."
        />

        <Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_0.85fr]">
            <GlassCard>
              <form className="grid gap-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm text-slate-300">
                    Name
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-aura-400/40"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="grid gap-2 text-sm text-slate-300">
                    Email
                    <input
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      type="email"
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-aura-400/40"
                      placeholder="you@company.com"
                    />
                  </label>
                </div>

                <label className="grid gap-2 text-sm text-slate-300">
                  Message
                  <textarea
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    rows={6}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-aura-400/40"
                    placeholder="Tell me about the role, product, or collaboration opportunity."
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-aura-400"
                >
                  <Mail className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            </GlassCard>

            <div className="grid gap-4">
              <GlassCard>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-aura-300" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Location</p>
                    <p className="mt-1 font-display text-lg font-semibold text-white">{profile.location}</p>
                  </div>
                </div>
              </GlassCard>

              <GlassCard>
                <div className="space-y-3">
                  <ActionLink href={`mailto:${profile.email}`}>
                    <Mail className="h-4 w-4" />
                    {profile.email}
                  </ActionLink>
                  <ActionLink href={profile.github} target="_blank" rel="noreferrer">
                    <Github className="h-4 w-4" />
                    GitHub Profile
                  </ActionLink>
                  <ActionLink href={profile.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin className="h-4 w-4" />
                    LinkedIn Profile
                  </ActionLink>
                </div>
              </GlassCard>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}