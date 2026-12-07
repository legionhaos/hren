import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import { MagneticButton } from '../MagneticButton';

interface HeroSectionProps {
  ready: boolean;
}

const LINE_1 = 'Интеллект, который';
const LINE_2 = 'обретает форму';

const charVariants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      delay: 0.08 + i * 0.026,
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const HeroSection: React.FC<HeroSectionProps> = ({ ready }) => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pt-28 pb-16 text-center"
    >
      {/* Subtle top glow halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 h-72 w-[540px] max-w-[90vw] rounded-full opacity-30 blur-[130px]"
        style={{
          background: 'linear-gradient(90deg, rgba(139,92,246,0.5), rgba(6,182,212,0.4))',
        }}
      />

      {/* Version pill */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel mb-8 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#06B6D4] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#06B6D4]" />
        </span>
        <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.16em] text-[#A1A1AA]">
          AETHER CORE 4.2 · ПРОСТРАНСТВЕННЫЕ ВЫЧИСЛЕНИЯ
        </span>
      </motion.div>

      {/* Letter-by-letter animated headline */}
      <h1 className="max-w-4xl text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#FAFAFA] sm:text-6xl md:text-7xl">
        <span className="block">
          {LINE_1.split('').map((char, idx) => (
            <motion.span
              key={`l1-${idx}`}
              custom={idx}
              initial="hidden"
              animate={ready ? 'visible' : 'hidden'}
              variants={charVariants}
              className="inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </span>
        <span className="mt-1 block">
          {LINE_2.split('').map((char, idx) => (
            <motion.span
              key={`l2-${idx}`}
              custom={LINE_1.length + idx}
              initial="hidden"
              animate={ready ? 'visible' : 'hidden'}
              variants={charVariants}
              className="accent-gradient-text inline-block"
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
        </span>
      </h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ delay: 0.72, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-7 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
      >
        Единое ядро для генерации, оркестрации и визуализации данных в реальном времени.
        Создано для команд, которым важна миллисекундная точность и эстетика уровня Apple.
      </motion.p>

      {/* Magnetic CTA buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ delay: 0.9, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <MagneticButton variant="primary" size="lg" onClick={() => scrollTo('#final-cta')}>
          <Sparkles className="h-4 w-4" strokeWidth={1.75} />
          <span>Начать работу</span>
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </MagneticButton>

        <MagneticButton
          variant="glass"
          size="lg"
          strength={0.24}
          onClick={() => scrollTo('#problem-solution')}
        >
          <span>Исследовать архитектуру</span>
        </MagneticButton>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.25, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#71717A]"
      >
        <span className="font-mono-tabular text-[10px] uppercase tracking-[0.22em]">
          Скролл вниз
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" strokeWidth={1.75} />
        </motion.div>
      </motion.div>
    </section>
  );
};
