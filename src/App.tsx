import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { BackToTop } from './components/BackToTop';
import { useScrollProgress } from './hooks/useScrollProgress';
import { useCursorGlow } from './hooks/useCursorGlow';
import { profile } from './data/portfolio';

function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center">
        <div className="mx-auto h-14 w-14 rounded-2xl border border-white/10 bg-white/5 p-3 shadow-glow">
          <div className="h-full w-full animate-spin rounded-full border-2 border-aura-400/20 border-t-aura-400" />
        </div>
        <p className="mt-4 font-display text-lg font-semibold text-white">Loading portfolio</p>
        <p className="mt-2 text-sm text-slate-400">Crafting a polished first impression</p>
      </div>
    </motion.div>
  );
}

export default function App() {
  const progress = useScrollProgress();
  const [loading, setLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useCursorGlow();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    const onScroll = () => setShowBackToTop(window.scrollY > 600);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>{profile.name} | AI Engineer, AI Automation Developer, Flutter Developer</title>
        <meta
          name="description"
          content="Premium portfolio for Adina Faraz featuring AI automation, Flutter development, RAG systems, and GitHub-driven project showcases."
        />
      </Helmet>

      <ScrollProgress progress={progress} />
      <BackgroundEffects />

      <AnimatePresence>{loading ? <LoadingScreen key="loader" /> : null}</AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </motion.div>

      <BackToTop visible={showBackToTop} />
    </>
  );
}