import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sceneState } from '../store/sceneState';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let frameId = 0;
    const start = performance.now();
    const duration = 1450;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Cubic ease-out with slight organic plateau near 82%
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.min(100, Math.round(eased * 100));
      setProgress(val);

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        sceneState.ready = true;
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 220);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: 'blur(12px)',
            transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090B]"
        >
          {/* Ambient radial glow */}
          <div
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-35 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(6,182,212,0.22) 55%, transparent 75%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-7">
            {/* Vector Prism Logo */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3.5"
            >
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16)]">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="preloaderGrad" x1="0" y1="0" x2="24" y2="24">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#06B6D4" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="12,2 21,7 21,17 12,22 3,17 3,7"
                    stroke="url(#preloaderGrad)"
                    strokeWidth="1.6"
                    fill="rgba(139,92,246,0.12)"
                  />
                  <polygon
                    points="12,6 17,12 12,18 7,12"
                    fill="url(#preloaderGrad)"
                    fillOpacity="0.85"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold tracking-[-0.03em] text-[#FAFAFA]">
                  AETHER
                </span>
                <span className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#71717A]">
                  NEURAL CORE v4.2
                </span>
              </div>
            </motion.div>

            {/* Progress bar & mono percentage */}
            <div className="flex w-64 flex-col gap-2.5">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  className="h-full rounded-full transition-all duration-75"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #8B5CF6 0%, #06B6D4 100%)',
                    boxShadow: '0 0 14px rgba(6, 182, 212, 0.7)',
                  }}
                />
              </div>
              <div className="flex items-center justify-between font-mono-tabular text-xs">
                <span className="text-[#71717A]">Инициализация сцены</span>
                <span className="text-[#FAFAFA]">{String(progress).padStart(2, '0')}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
