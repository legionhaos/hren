import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Radio, Orbit, Cpu, Rocket } from 'lucide-react';
import { sceneState } from '../../store/sceneState';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    tag: 'INGESTION',
    title: 'Подключение потоков',
    description:
      'Подключите телеметрию, события пользователей или нейросетевые пайплайны одной строкой SDK. AETHER автоматически нормализует схемы в реальном времени.',
    metric: '1 строка кода',
    icon: Radio,
  },
  {
    num: '02',
    tag: 'ORCHESTRATION',
    title: 'Пространственная топология',
    description:
      'Ядро строит граф зависимостей и распределяет вычисления между кластерами и GPU-узлами, минимизируя задержки до долей миллисекунды.',
    metric: 'Zero-config mesh',
    icon: Orbit,
  },
  {
    num: '03',
    tag: 'SYNTHESIS',
    title: 'Интеллектуальный синтез',
    description:
      'Встроенные модели анализируют аномалии и предсказывают узкие места ещё до того, как они повлияют на пользовательский опыт.',
    metric: 'Предикция 99.4%',
    icon: Cpu,
  },
  {
    num: '04',
    tag: 'DEPLOYMENT',
    title: 'Мгновенный глобальный релиз',
    description:
      'Раскатывайте обновления на 48 edge-регионов одновременно с атомарным откатом и живой 3D-наблюдаемостью каждого узла.',
    metric: '48 Edge-регионов',
    icon: Rocket,
  },
];

export const HowItWorksSection: React.FC = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    const trigger = triggerRef.current;
    const track = trackRef.current;
    if (!trigger || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

      gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top top',
          end: () => `+=${Math.max(1800, track.scrollWidth - window.innerWidth)}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            sceneState.howItWorksProgress = self.progress;
            setProgressPct(self.progress * 100);
            const idx = Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length));
            setActiveStep(idx);
          },
        },
      });
    });

    // On mobile, still drive camera subtly without horizontal pinning
    mm.add('(max-width: 767px)', () => {
      ScrollTrigger.create({
        trigger,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          sceneState.howItWorksProgress = self.progress;
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="how-it-works" ref={triggerRef} className="relative z-10 overflow-hidden">
      {/* Desktop pinned wrapper */}
      <div className="flex min-h-screen flex-col justify-center py-20 md:h-screen md:py-0">
        {/* Header & Progress Bar */}
        <div className="mx-auto mb-10 flex w-full max-w-6xl flex-col justify-between gap-6 px-6 md:mb-12 md:flex-row md:items-end">
          <div>
            <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#06B6D4]">
              Как это работает
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-5xl">
              Четыре шага сквозь <span className="accent-gradient-text">ядро</span>
            </h2>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <span className="font-mono-tabular text-xs text-[#A1A1AA]">
              {String(activeStep + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
            </span>
            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.max(8, progressPct)}%`,
                  background: 'linear-gradient(90deg, #8B5CF6, #06B6D4)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal Track on Desktop / Vertical Stack on Mobile */}
        <div
          ref={trackRef}
          className="flex flex-col gap-6 px-6 md:w-max md:flex-row md:items-center md:gap-10 md:px-[10vw]"
        >
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isActive = activeStep === index;
            return (
              <article
                key={step.num}
                className={`glass-panel group relative flex w-full flex-col justify-between rounded-2xl p-7 transition-all duration-300 md:h-[380px] md:w-[540px] md:shrink-0 md:p-9 ${
                  isActive ? 'border-white/20' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="icon-badge">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </div>
                    <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
                      {step.tag}
                    </span>
                  </div>
                  <span className="font-mono-tabular text-3xl font-semibold tracking-tight text-white/15">
                    {step.num}
                  </span>
                </div>

                <div className="my-6">
                  <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#FAFAFA]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                    {step.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.07] pt-5">
                  <span className="font-mono-tabular text-xs text-[#06B6D4]">{step.metric}</span>
                  <span className="font-mono-tabular text-[11px] text-[#71717A]">
                    КАМЕРА · ТОЧКА {step.num}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
