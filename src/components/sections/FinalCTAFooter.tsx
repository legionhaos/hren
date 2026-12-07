import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { MagneticButton } from '../MagneticButton';
import { sceneState } from '../../store/sceneState';

gsap.registerPlugin(ScrollTrigger);

export const FinalCTAFooter: React.FC = () => {
  const ctaRef = useRef<HTMLDivElement>(null);
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'center center',
        scrub: 0.7,
        onUpdate: (self) => {
          sceneState.ctaProgress = self.progress;
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative z-10">
      {/* SECTION 7: FINAL CTA (Crystal explodes -> particles converge into the button) */}
      <section
        id="final-cta"
        ref={ctaRef}
        className="relative flex min-h-screen flex-col items-center justify-center px-6 py-32 text-center"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[380px] w-[560px] max-w-[90vw] rounded-full opacity-35 blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(139,92,246,0.5) 0%, rgba(6,182,212,0.35) 55%, transparent 80%)',
          }}
        />

        <div className="relative z-10 flex max-w-3xl flex-col items-center">
          <span className="glass-panel mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
            <Sparkles className="h-3.5 w-3.5 text-[#06B6D4]" strokeWidth={1.75} />
            Конвергенция ядра завершена
          </span>

          <h2 className="text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#FAFAFA] sm:text-6xl">
            Готовы собрать будущее <span className="accent-gradient-text">в один клик?</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            Разверните свой первый кластер AETHER за 30 секунд. Бесплатный стартовый тир для
            инженерных команд и стартапов.
          </p>

          {/* The CTA Button that the 3D particle swarm converges into */}
          <div className="mt-12">
            <MagneticButton
              variant="primary"
              size="lg"
              strength={0.36}
              className="h-14 px-9 text-base"
              onMouseEnter={() => {
                sceneState.ctaHovered = true;
              }}
              onMouseLeave={() => {
                sceneState.ctaHovered = false;
              }}
              onClick={() => setRequested(true)}
            >
              {requested ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2} />
                  <span>Доступ запрошен · Ожидайте ключ</span>
                </>
              ) : (
                <>
                  <span>Запустить AETHER</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </>
              )}
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* MASSIVE TYPOGRAPHY FOOTER */}
      <footer className="relative border-t border-white/[0.07] bg-[#09090B]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div className="max-w-xs">
              <div className="text-sm font-semibold tracking-[-0.02em] text-[#FAFAFA]">AETHER</div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#71717A]">
                Пространственный нейро-движок для высоконагруженных систем и визуальных продуктов
                нового поколения.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 text-xs sm:grid-cols-3">
              <div className="flex flex-col gap-2.5">
                <span className="font-mono-tabular uppercase tracking-[0.16em] text-[#71717A]">
                  Платформа
                </span>
                <a href="#problem-solution" className="text-[#A1A1AA] transition hover:text-[#FAFAFA]">
                  Архитектура
                </a>
                <a href="#features" className="text-[#A1A1AA] transition hover:text-[#FAFAFA]">
                  Возможности
                </a>
                <a href="#metrics" className="text-[#A1A1AA] transition hover:text-[#FAFAFA]">
                  Телеметрия
                </a>
              </div>
              <div className="flex flex-col gap-2.5">
                <span className="font-mono-tabular uppercase tracking-[0.16em] text-[#71717A]">
                  Разработчикам
                </span>
                <a href="#how-it-works" className="text-[#A1A1AA] transition hover:text-[#FAFAFA]">
                  Документация
                </a>
                <a href="#how-it-works" className="text-[#A1A1AA] transition hover:text-[#FAFAFA]">
                  WebGPU SDK
                </a>
                <a href="#metrics" className="text-[#A1A1AA] transition hover:text-[#FAFAFA]">
                  Статус сети
                </a>
              </div>
              <div className="flex flex-col gap-2.5">
                <span className="font-mono-tabular uppercase tracking-[0.16em] text-[#71717A]">
                  Система
                </span>
                <span className="font-mono-tabular text-[#A1A1AA]">v4.2.0-stable</span>
                <span className="font-mono-tabular text-[#06B6D4]">99.998% Online</span>
              </div>
            </div>
          </div>

          {/* Massive Architectural Brand Typography */}
          <div className="mt-16 overflow-hidden select-none">
            <div
              className="text-center font-extrabold leading-[0.84] tracking-[-0.055em]"
              style={{
                fontSize: 'clamp(4.4rem, 18.5vw, 15.5rem)',
                background:
                  'linear-gradient(180deg, rgba(250,250,250,0.92) 0%, rgba(161,161,170,0.34) 68%, rgba(139,92,246,0.14) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              AETHER
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-[11px] text-[#71717A] sm:flex-row">
            <span>© 2026 AETHER Systems. Все права защищены.</span>
            <span className="font-mono-tabular">
              BUILT WITH R3F · GSAP · LENIS · FRAMER MOTION
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
