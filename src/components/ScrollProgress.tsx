import { motion } from 'framer-motion';

export function ScrollProgress({ progress }: { progress: number }) {
  return (
    <motion.div
      className="fixed left-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-aura-400 via-cyan-300 to-white"
      style={{ scaleX: progress }}
    />
  );
}