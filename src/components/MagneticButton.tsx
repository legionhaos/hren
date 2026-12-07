import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'glass';
  strength?: number;
  size?: 'md' | 'lg';
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'primary',
  strength = 0.32,
  size = 'lg',
  className = '',
  onClick,
  onMouseEnter,
  onMouseLeave,
  ...props
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.45 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    rawX.set(0);
    rawY.set(0);
    onMouseLeave?.(e);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const rx = e.clientX - rect.left;
      const ry = e.clientY - rect.top;
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev, { id, x: rx, y: ry }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 680);
    }
    onClick?.(e);
  };

  const sizeClasses =
    size === 'lg'
      ? 'h-12 px-7 text-sm font-medium rounded-xl gap-2.5'
      : 'h-10 px-5 text-xs font-medium rounded-[10px] gap-2';

  const variantClasses =
    variant === 'primary'
      ? 'text-[#FAFAFA] border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_12px_32px_-8px_rgba(139,92,246,0.55)] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35),0_16px_42px_-6px_rgba(6,182,212,0.55)]'
      : 'glass-panel text-[#FAFAFA] hover:text-white';

  return (
    <motion.button
      ref={ref}
      style={{
        x,
        y,
        ...(variant === 'primary'
          ? { background: 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 48%, #06B6D4 100%)' }
          : {}),
      }}
      whileTap={{ scale: 0.98 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      data-cursor="pointer"
      className={`cta-sheen relative inline-flex select-none items-center justify-center overflow-hidden tracking-[-0.01em] transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]/70 ${sizeClasses} ${variantClasses} ${className}`}
      {...(props as any)}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          className="ripple-dot h-20 w-20"
          style={{ left: r.x, top: r.y }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
};
