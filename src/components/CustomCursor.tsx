import React, { useEffect, useRef, useState } from 'react';

const TRAIL_COUNT = 6;

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: mouse.x, y: mouse.y };
    const trail = Array.from({ length: TRAIL_COUNT }, () => ({ x: mouse.x, y: mouse.y }));
    let isHoveringInteractive = false;
    let isPressed = false;
    let visible = false;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      visible = true;

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'button, a, [data-cursor="pointer"], [role="button"], input'
      );
      isHoveringInteractive = Boolean(interactive);
    };

    const onDown = () => {
      isPressed = true;
    };
    const onUp = () => {
      isPressed = false;
    };
    const onLeave = () => {
      visible = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);

    let rafId = 0;
    const render = () => {
      ring.x += (mouse.x - ring.x) * 0.18;
      ring.y += (mouse.y - ring.y) * 0.18;

      // Cascade trail points
      trail[0].x += (mouse.x - trail[0].x) * 0.34;
      trail[0].y += (mouse.y - trail[0].y) * 0.34;
      for (let i = 1; i < TRAIL_COUNT; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.32;
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.32;
      }

      if (dotRef.current) {
        const dotScale = isPressed ? 0.7 : isHoveringInteractive ? 0.45 : 1;
        dotRef.current.style.opacity = visible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }

      if (ringRef.current) {
        const ringScale = isPressed ? 0.85 : isHoveringInteractive ? 1.85 : 1;
        ringRef.current.style.opacity = visible ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${ringScale})`;
        ringRef.current.style.borderColor = isHoveringInteractive
          ? 'rgba(6, 182, 212, 0.75)'
          : 'rgba(139, 92, 246, 0.45)';
        ringRef.current.style.backgroundColor = isHoveringInteractive
          ? 'rgba(139, 92, 246, 0.10)'
          : 'transparent';
      }

      for (let i = 0; i < TRAIL_COUNT; i++) {
        const el = trailRefs.current[i];
        if (!el) continue;
        const ratio = 1 - i / TRAIL_COUNT;
        el.style.opacity = visible ? String(ratio * 0.32) : '0';
        el.style.transform = `translate3d(${trail[i].x}px, ${trail[i].y}px, 0) translate(-50%, -50%) scale(${ratio})`;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95] overflow-hidden">
      {/* Trail dots */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="fixed left-0 top-0 h-2 w-2 rounded-full will-change-transform"
          style={{
            background:
              i % 2 === 0
                ? 'radial-gradient(circle, #8B5CF6 0%, transparent 75%)'
                : 'radial-gradient(circle, #06B6D4 0%, transparent 75%)',
          }}
        />
      ))}

      {/* Outer trailing ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-9 w-9 rounded-full border will-change-transform"
        style={{
          transition: 'border-color 180ms ease, background-color 180ms ease, opacity 180ms ease',
          boxShadow: '0 0 20px rgba(139, 92, 246, 0.2)',
        }}
      />

      {/* Core precision dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-2 w-2 rounded-full bg-[#FAFAFA] will-change-transform"
        style={{
          boxShadow: '0 0 10px rgba(250, 250, 250, 0.9)',
        }}
      />
    </div>
  );
};
