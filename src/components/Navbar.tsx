import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

export const Navbar: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-5">
      <nav className="glass-panel flex w-full max-w-5xl items-center justify-between rounded-2xl p-2 pl-4">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#hero');
          }}
          className="flex items-center gap-2.5 focus-visible:outline-none"
          data-cursor="pointer"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.05]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <defs>
                <linearGradient id="navGrad" x1="0" y1="0" x2="24" y2="24">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
              <polygon
                points="12,2 21,7 21,17 12,22 3,17 3,7"
                stroke="url(#navGrad)"
                strokeWidth="1.8"
                fill="rgba(139,92,246,0.16)"
              />
              <polygon points="12,6.5 16.5,12 12,17.5 7.5,12" fill="url(#navGrad)" />
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-[-0.025em] text-[#FAFAFA]">AETHER</span>
        </a>

        <div className="hidden items-center gap-7 text-xs font-medium text-[#A1A1AA] md:flex">
          {[
            { label: 'Архитектура', href: '#problem-solution' },
            { label: 'Возможности', href: '#features' },
            { label: 'Процесс', href: '#how-it-works' },
            { label: 'Метрики', href: '#metrics' },
            { label: 'Отзывы', href: '#testimonials' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(item.href);
              }}
              className="transition-colors duration-150 hover:text-[#FAFAFA]"
              data-cursor="pointer"
            >
              {item.label}
            </a>
          ))}
        </div>

        <MagneticButton
          variant="primary"
          size="md"
          strength={0.22}
          onClick={() => scrollTo('#final-cta')}
        >
          <span>Запустить</span>
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
        </MagneticButton>
      </nav>
    </header>
  );
};
