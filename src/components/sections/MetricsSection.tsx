import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, Gauge, Globe, Shield, type LucideIcon } from 'lucide-react';
import { sceneState } from '../../store/sceneState';

gsap.registerPlugin(ScrollTrigger);

interface MetricItem {
  id: string;
  label: string;
  target: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  delta: string;
  icon: LucideIcon;
  seedPoints: number[];
}

const METRICS: MetricItem[] = [
  {
    id: 'throughput',
    label: 'Событий в секунду',
    target: 2.48,
    decimals: 2,
    suffix: 'M',
    delta: '+34.2%',
    icon: TrendingUp,
    seedPoints: [34, 42, 39, 51, 58, 54, 67, 74, 71, 86, 82, 94],
  },
  {
    id: 'latency',
    label: 'Медианная задержка p50',
    target: 0.84,
    decimals: 2,
    suffix: ' мс',
    delta: '-62.0%',
    icon: Gauge,
    seedPoints: [82, 76, 71, 66, 62, 55, 51, 46, 40, 34, 30, 24],
  },
  {
    id: 'uptime',
    label: 'Доступность кластера',
    target: 99.998,
    decimals: 3,
    suffix: '%',
    delta: 'SLA Tier-1',
    icon: Shield,
    seedPoints: [88, 90, 89, 92, 91, 94, 93, 95, 94, 96, 95, 97],
  },
  {
    id: 'regions',
    label: 'Активных Edge-узлов',
    target: 48,
    decimals: 0,
    suffix: '',
    delta: '+12 за год',
    icon: Globe,
    seedPoints: [22, 26, 28, 34, 38, 42, 46, 52, 58, 66, 74, 88],
  },
];

const LiveSparkline: React.FC<{ seed: number[]; id: string }> = ({ seed, id }) => {
  const [points, setPoints] = useState<number[]>(seed);

  useEffect(() => {
    const interval = setInterval(() => {
      setPoints((prev) => {
        const last = prev[prev.length - 1];
        const drift = (Math.random() - 0.46) * 14;
        const next = Math.max(14, Math.min(95, last + drift));
        return [...prev.slice(1), next];
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const width = 220;
  const height = 56;
  const stepX = width / (points.length - 1);

  const coords = points.map((p, i) => ({
    x: i * stepX,
    y: height - (p / 100) * (height - 10) - 5,
  }));

  const linePath = coords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
  const lastPt = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-14 w-full overflow-visible"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`spark-line-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
        <linearGradient id={`spark-fill-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.0" />
        </linearGradient>
      </defs>

      <path d={areaPath} fill={`url(#spark-fill-${id})`} />
      <path
        d={linePath}
        fill="none"
        stroke={`url(#spark-line-${id})`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={lastPt.x} cy={lastPt.y} r="3.5" fill="#06B6D4" />
      <circle cx={lastPt.x} cy={lastPt.y} r="7" fill="#06B6D4" fillOpacity="0.24" />
    </svg>
  );
};

const MetricCard: React.FC<{ item: MetricItem; triggered: boolean }> = ({ item, triggered }) => {
  const [value, setValue] = useState(0);
  const Icon = item.icon;

  useEffect(() => {
    if (!triggered) return;
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: item.target,
      duration: 1.8,
      ease: 'power3.out',
      onUpdate: () => setValue(obj.val),
    });
    return () => {
      tween.kill();
    };
  }, [triggered, item.target]);

  return (
    <div className="glass-panel group flex flex-col justify-between rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <div className="icon-badge">
          <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
        </div>
        <span className="font-mono-tabular rounded-full border border-[#06B6D4]/25 bg-[#06B6D4]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#22D3EE]">
          {item.delta}
        </span>
      </div>

      <div className="my-6">
        <div className="font-mono-tabular text-3xl font-semibold tracking-tight text-[#FAFAFA] sm:text-4xl">
          {item.prefix ?? ''}
          {value.toFixed(item.decimals)}
          <span className="accent-gradient-text">{item.suffix}</span>
        </div>
        <p className="mt-1.5 text-xs font-medium text-[#71717A]">{item.label}</p>
      </div>

      <div className="border-t border-white/[0.06] pt-4">
        <LiveSparkline seed={item.seedPoints} id={item.id} />
      </div>
    </div>
  );
};

export const MetricsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 78%',
        once: true,
        onEnter: () => setTriggered(true),
      });

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          sceneState.metricsProgress = self.progress;
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="metrics"
      ref={sectionRef}
      className="relative z-10 mx-auto max-w-6xl px-6 py-28 md:py-36"
    >
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#8B5CF6]">
            Телеметрия в реальном времени
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-5xl">
            Цифры, подтверждённые <span className="accent-gradient-text">продакшеном</span>
          </h2>
        </div>

        <div className="glass-panel inline-flex w-fit items-center gap-2.5 rounded-full px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#06B6D4]" />
          <span className="font-mono-tabular text-[11px] text-[#A1A1AA]">
            LIVE STREAM · ОБНОВЛЕНИЕ 1.5с
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((m) => (
          <MetricCard key={m.id} item={m} triggered={triggered} />
        ))}
      </div>
    </section>
  );
};
