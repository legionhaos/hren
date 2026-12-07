import React, { useEffect, useRef } from 'react';
import { BadgeCheck } from 'lucide-react';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote:
      'Перенос нашего аналитического ядра на AETHER сократил p99 задержку с 290 мс до 1.4 мс. Команда больше не тушит пожары по ночам.',
    author: 'Алексей Морозов',
    role: 'VP of Engineering',
    company: 'Kinetix Cloud',
    initials: 'АМ',
  },
  {
    id: '2',
    quote:
      'Это первый инструмент, где инженерная мощь сочетается с визуальной культурой уровня Linear и Apple. Он просто работает на 120 FPS.',
    author: 'Елена Соколова',
    role: 'Principal Architect',
    company: 'Vektor AI',
    initials: 'ЕС',
  },
  {
    id: '3',
    quote:
      'Раньше оркестрация 18 микросервисов требовала отдельной DevOps-команды. С AETHER весь граф развёртывается декларативно за секунды.',
    author: 'Дмитрий Волков',
    role: 'CTO',
    company: 'Orbita Labs',
    initials: 'ДВ',
  },
  {
    id: '4',
    quote:
      'Пространственная наблюдаемость помогла нам найти скрытый bottleneck в очереди GPU за пять минут, который мы искали три месяца.',
    author: 'Мария Крылова',
    role: 'Head of Infrastructure',
    company: 'Synthetica',
    initials: 'МК',
  },
  {
    id: '5',
    quote:
      'Детерминированный стрим и нулевое копирование памяти сэкономили нам 41% бюджета на облачные инстансы уже в первый квартал.',
    author: 'Артём Нестеров',
    role: 'Lead Systems Engineer',
    company: 'Nordic FinTech',
    initials: 'АН',
  },
];

export const TestimonialsSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let offset = 0;
    let currentSpeed = 0.72;
    let rafId = 0;

    const tick = () => {
      const targetSpeed = hoveredRef.current ? 0.14 : 0.72;
      currentSpeed += (targetSpeed - currentSpeed) * 0.055;
      offset += currentSpeed;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0 && offset >= halfWidth) {
        offset -= halfWidth;
      }

      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const items = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="relative z-10 py-28 md:py-36">
      <div className="mx-auto mb-14 max-w-6xl px-6">
        <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#06B6D4]">
          Отзывы команд
        </span>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-5xl">
          Выбор инженеров <span className="accent-gradient-text">нового поколения</span>
        </h2>
        <p className="mt-3 text-sm text-[#71717A]">
          Наведите курсор на ленту, чтобы плавно замедлить поток отзывов.
        </p>
      </div>

      {/* Edge fade mask container */}
      <div
        className="relative overflow-hidden py-4"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
        }}
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
        }}
      >
        <div ref={trackRef} className="flex w-max gap-5 will-change-transform">
          {items.map((t, index) => (
            <article
              key={`${t.id}-${index}`}
              data-cursor="pointer"
              className="glass-panel flex w-[320px] shrink-0 flex-col justify-between rounded-2xl p-6 sm:w-[390px] sm:p-7"
            >
              <p className="text-sm leading-relaxed text-[#D4D4D8] sm:text-[15px]">«{t.quote}»</p>

              <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/10 bg-gradient-to-br from-[#8B5CF6]/25 to-[#06B6D4]/20 font-mono-tabular text-xs font-semibold text-[#FAFAFA]">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-[#FAFAFA]">{t.author}</div>
                    <div className="text-xs text-[#71717A]">
                      {t.role} · {t.company}
                    </div>
                  </div>
                </div>

                <BadgeCheck className="h-4 w-4 shrink-0 text-[#06B6D4]" strokeWidth={1.75} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
