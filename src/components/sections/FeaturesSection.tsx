import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cpu, Zap, Layers, ShieldCheck, GitBranch, Activity, type LucideIcon } from 'lucide-react';
import { sceneState } from '../../store/sceneState';

gsap.registerPlugin(ScrollTrigger);

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  metric: string;
  icon: LucideIcon;
  animationType: 'bars' | 'radar' | 'planes' | 'shield' | 'nodes' | 'wave';
  span?: string;
}

const FEATURES: FeatureItem[] = [
  {
    id: 'quantum-pipeline',
    title: 'Квантовый конвейер',
    description:
      'Параллельная обработка потоков с автоматической балансировкой GPU и нулевым оверхедом на сериализацию.',
    metric: '1.2M ops/s',
    icon: Cpu,
    animationType: 'bars',
    span: 'md:col-span-2',
  },
  {
    id: 'zero-latency',
    title: 'Субмиллисекундный отклик',
    description:
      'Предиктивный кеш на границе сети доставляет обновления быстрее, чем моргает глаз.',
    metric: '0.84 мс',
    icon: Zap,
    animationType: 'radar',
  },
  {
    id: 'spatial-render',
    title: 'Пространственный рендер',
    description:
      'Нативная интеграция WebGPU и адаптивный LOD обеспечивают стабильные 120 FPS даже на мобильных устройствах.',
    metric: '120 Гц',
    icon: Layers,
    animationType: 'planes',
  },
  {
    id: 'crypto-vault',
    title: 'Криптографический контур',
    description:
      'Сквозное шифрование каждого пакета с аппаратной верификацией ключей и нулевым разглашением.',
    metric: 'AES-256-GCM',
    icon: ShieldCheck,
    animationType: 'shield',
  },
  {
    id: 'adaptive-graph',
    title: 'Адаптивный нейро-граф',
    description:
      'Система сама перестраивает маршруты вычислений при всплесках трафика, исключая каскадные сбои.',
    metric: '99.998% SLA',
    icon: GitBranch,
    animationType: 'nodes',
  },
  {
    id: 'harmonic-sync',
    title: 'Детерминированный стрим',
    description:
      'Полная воспроизводимость любого состояния системы во времени с точностью до микросекунды.',
    metric: 'Δ 0.02 мс',
    icon: Activity,
    animationType: 'wave',
    span: 'md:col-span-2',
  },
];

const MiniAnimation: React.FC<{ type: FeatureItem['animationType']; active: boolean }> = ({
  type,
  active,
}) => {
  if (type === 'bars') {
    const heights = [38, 72, 54, 92, 66, 84, 48, 96, 62, 78];
    return (
      <div className="flex h-12 items-end gap-1.5">
        {heights.map((h, i) => (
          <span
            key={i}
            className="w-2 rounded-full transition-all duration-500 ease-craft"
            style={{
              height: active ? `${h}%` : `${Math.max(20, h * 0.42)}%`,
              background:
                i % 2 === 0
                  ? 'linear-gradient(180deg, #8B5CF6, rgba(139,92,246,0.2))'
                  : 'linear-gradient(180deg, #06B6D4, rgba(6,182,212,0.2))',
              transitionDelay: `${i * 28}ms`,
            }}
          />
        ))}
      </div>
    );
  }

  if (type === 'radar') {
    return (
      <div className="relative flex h-12 w-12 items-center justify-center">
        <span
          className={`absolute h-11 w-11 rounded-full border border-[#06B6D4]/40 transition-all duration-700 ${
            active ? 'scale-110 opacity-100' : 'scale-75 opacity-30'
          }`}
        />
        <span
          className={`absolute h-7 w-7 rounded-full border border-[#8B5CF6]/50 transition-all duration-500 ${
            active ? 'scale-105 opacity-100' : 'scale-90 opacity-40'
          }`}
        />
        <span
          className="h-2.5 w-2.5 rounded-full bg-[#06B6D4]"
          style={{ boxShadow: active ? '0 0 16px #06B6D4' : 'none' }}
        />
      </div>
    );
  }

  if (type === 'planes') {
    return (
      <div className="relative flex h-12 w-16 items-center justify-center">
        {[0, 1, 2].map((layer) => (
          <span
            key={layer}
            className="absolute h-6 w-11 rounded-md border border-white/15 bg-gradient-to-br from-[#8B5CF6]/25 to-[#06B6D4]/20 transition-transform duration-500 ease-craft"
            style={{
              transform: active
                ? `translateY(${(layer - 1) * -7}px) rotateX(55deg) rotateZ(-25deg)`
                : `translateY(${(layer - 1) * -2}px) rotateX(55deg) rotateZ(-25deg)`,
            }}
          />
        ))}
      </div>
    );
  }

  if (type === 'shield') {
    return (
      <div className="relative h-11 w-20 overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
        <div
          className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent transition-all duration-700 ease-craft"
          style={{
            top: active ? '82%' : '18%',
            boxShadow: '0 0 12px #06B6D4',
          }}
        />
        <div className="flex h-full items-center justify-center font-mono-tabular text-[10px] tracking-widest text-[#71717A]">
          {active ? 'VERIFIED' : 'LOCKED'}
        </div>
      </div>
    );
  }

  if (type === 'nodes') {
    return (
      <svg width="72" height="44" viewBox="0 0 72 44" fill="none">
        <path
          d="M10 32 L34 12 L62 24"
          stroke={active ? '#06B6D4' : 'rgba(255,255,255,0.18)'}
          strokeWidth="1.5"
          className="transition-colors duration-300"
        />
        <path
          d="M10 32 L36 34 L62 24"
          stroke={active ? '#8B5CF6' : 'rgba(255,255,255,0.12)'}
          strokeWidth="1.5"
          className="transition-colors duration-300"
        />
        {[
          [10, 32],
          [34, 12],
          [36, 34],
          [62, 24],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={active ? 4 : 3}
            fill={idx % 2 === 0 ? '#8B5CF6' : '#06B6D4'}
            className="transition-all duration-300"
          />
        ))}
      </svg>
    );
  }

  // wave
  return (
    <svg width="110" height="42" viewBox="0 0 110 42" fill="none">
      <defs>
        <linearGradient id="waveMiniGrad" x1="0" y1="0" x2="110" y2="0">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <path
        d={
          active
            ? 'M2 21 Q 16 4, 30 21 T 58 21 T 86 21 T 108 21'
            : 'M2 21 Q 16 14, 30 21 T 58 21 T 86 21 T 108 21'
        }
        stroke="url(#waveMiniGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        className="transition-all duration-500"
      />
    </svg>
  );
};

const TiltFeatureCard: React.FC<{ item: FeatureItem }> = ({ item }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 11,
      ry: (px - 0.5) * 11,
      mx: px * 100,
      my: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  const Icon = item.icon;

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="pointer"
      className={`group relative rounded-2xl p-[1px] transition-transform duration-200 ease-craft ${
        item.span ?? ''
      }`}
      style={{
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
        background: hovered
          ? `radial-gradient(320px circle at ${tilt.mx}% ${tilt.my}%, rgba(139,92,246,0.72), rgba(6,182,212,0.42) 45%, rgba(255,255,255,0.07) 85%)`
          : 'rgba(255, 255, 255, 0.07)',
      }}
    >
      {/* Inner Glass Card (Concentric radius: 16px - 1px = 15px) */}
      <div
        className="relative flex h-full flex-col justify-between overflow-hidden rounded-[15px] bg-[#0E0E12]/90 p-6 backdrop-blur-2xl sm:p-7"
        style={{
          boxShadow:
            'inset 0 1px 0 0 rgba(255, 255, 255, 0.10), 0 16px 36px -12px rgba(0, 0, 0, 0.65)',
        }}
      >
        {/* Subtle cursor spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(280px circle at ${tilt.mx}% ${tilt.my}%, rgba(139, 92, 246, 0.14), rgba(6, 182, 212, 0.06) 50%, transparent 80%)`,
          }}
        />

        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="icon-badge">
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </div>
          <span className="font-mono-tabular rounded-lg border border-white/[0.07] bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#A1A1AA]">
            {item.metric}
          </span>
        </div>

        <div className="relative z-10 mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{item.description}</p>
          </div>

          <div className="shrink-0">
            <MiniAnimation type={item.animationType} active={hovered} />
          </div>
        </div>
      </div>
    </div>
  );
};

export const FeaturesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          sceneState.featuresProgress = self.progress;
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-6xl px-6 py-28 md:py-36"
    >
      <div className="mb-14 max-w-2xl">
        <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#8B5CF6]">
          Возможности ядра
        </span>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-5xl">
          Спроектировано для <span className="accent-gradient-text">абсолютного контроля</span>
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          Каждая подсистема AETHER оптимизирована на уровне памяти и шейдеров — без компромиссов
          между скоростью и визуальным совершенством.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {FEATURES.map((item) => (
          <TiltFeatureCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};
