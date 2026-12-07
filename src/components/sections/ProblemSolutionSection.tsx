import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertTriangle, CheckCircle2, Layers, Cpu } from 'lucide-react';
import { sceneState } from '../../store/sceneState';

gsap.registerPlugin(ScrollTrigger);

export const ProblemSolutionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const problemCardRef = useRef<HTMLDivElement>(null);
  const solutionCardRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'decompose' | 'assemble'>('decompose');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Master ScrollTrigger syncing the 3D crystal disassembly -> reassembly
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          sceneState.problemProgress = self.progress;
          setPhase(self.progress < 0.5 ? 'decompose' : 'assemble');
        },
      });

      // Parallax reveal for Problem card
      if (problemCardRef.current) {
        gsap.fromTo(
          problemCardRef.current,
          { y: 90, opacity: 0 },
          {
            y: -30,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: problemCardRef.current,
              start: 'top 90%',
              end: 'top 25%',
              scrub: 0.8,
            },
          }
        );
      }

      // Parallax reveal for Solution card
      if (solutionCardRef.current) {
        gsap.fromTo(
          solutionCardRef.current,
          { y: 110, opacity: 0 },
          {
            y: -24,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: solutionCardRef.current,
              start: 'top 92%',
              end: 'top 28%',
              scrub: 0.8,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="problem-solution"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-6xl px-6 py-32 md:py-44"
    >
      {/* Floating live phase telemetry pill */}
      <div className="mb-16 flex justify-center">
        <div className="glass-panel inline-flex items-center gap-3 rounded-full px-4 py-2">
          <span
            className="h-2 w-2 rounded-full transition-colors duration-300"
            style={{
              backgroundColor: phase === 'decompose' ? '#8B5CF6' : '#06B6D4',
              boxShadow:
                phase === 'decompose'
                  ? '0 0 12px rgba(139,92,246,0.9)'
                  : '0 0 12px rgba(6,182,212,0.9)',
            }}
          />
          <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
            {phase === 'decompose'
              ? 'ФАЗА 01 · ДЕКОМПОЗИЦИЯ ФРАГМЕНТОВ'
              : 'ФАЗА 02 · КРИСТАЛЛИЧЕСКИЙ СИНТЕЗ'}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-36 md:gap-52">
        {/* PROBLEM BLOCK (Left-aligned, synced with crystal exploding) */}
        <div ref={problemCardRef} className="max-w-xl">
          <div className="glass-panel group rounded-2xl p-7 sm:p-9">
            <div className="mb-6 flex items-center gap-3.5">
              <div className="icon-badge">
                <AlertTriangle className="h-4 w-4 text-[#A78BFA]" strokeWidth={1.75} />
              </div>
              <span className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#71717A]">
                01 / Проблема
              </span>
            </div>

            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#FAFAFA] sm:text-4xl">
              Современные пайплайны распадаются под нагрузкой
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Десятки разрозненных микросервисов, несогласованные очереди и скрытые задержки
              превращают сложный продукт в хаос из осколков. Инженеры тратят до{' '}
              <span className="font-mono-tabular text-[#FAFAFA]">64%</span> времени на синхронизацию
              состояний вместо создания ценности.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-6">
              <div className="rounded-xl bg-white/[0.03] p-3.5 border border-white/[0.05]">
                <div className="font-mono-tabular text-lg font-semibold text-[#FAFAFA]">340 мс</div>
                <div className="mt-0.5 text-xs text-[#71717A]">Средний p99 лаг стека</div>
              </div>
              <div className="rounded-xl bg-white/[0.03] p-3.5 border border-white/[0.05]">
                <div className="font-mono-tabular text-lg font-semibold text-[#FAFAFA]">14 узлов</div>
                <div className="mt-0.5 text-xs text-[#71717A]">Точек отказа в цепи</div>
              </div>
            </div>
          </div>
        </div>

        {/* SOLUTION BLOCK (Right-aligned, synced with crystal reassembling) */}
        <div ref={solutionCardRef} className="ml-auto max-w-xl">
          <div className="glass-panel group rounded-2xl p-7 sm:p-9">
            <div className="mb-6 flex items-center gap-3.5">
              <div className="icon-badge">
                <CheckCircle2 className="h-4 w-4 text-[#22D3EE]" strokeWidth={1.75} />
              </div>
              <span className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-[#71717A]">
                02 / Решение AETHER
              </span>
            </div>

            <h2 className="text-2xl font-semibold tracking-[-0.025em] text-[#FAFAFA] sm:text-4xl">
              Единая кристаллическая архитектура <span className="accent-gradient-text">без потерь</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              AETHER собирает разрозненные потоки данных, ИИ-агентов и рендеринг в единый
              детерминированный граф. Каждый узел синхронизируется с точностью до кадра,
              масштабируясь без единого ручного конфига.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-6">
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5">
                <Layers className="h-4 w-4 shrink-0 text-[#8B5CF6]" strokeWidth={1.75} />
                <div>
                  <div className="font-mono-tabular text-sm font-semibold text-[#FAFAFA]">1.8 мс</div>
                  <div className="text-[11px] text-[#71717A]">Синхронизация графа</div>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5">
                <Cpu className="h-4 w-4 shrink-0 text-[#06B6D4]" strokeWidth={1.75} />
                <div>
                  <div className="font-mono-tabular text-sm font-semibold text-[#FAFAFA]">Zero-Copy</div>
                  <div className="text-[11px] text-[#71717A]">Прямой GPU-поток</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
