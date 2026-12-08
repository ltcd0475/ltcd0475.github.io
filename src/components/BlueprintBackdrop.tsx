import { useEffect, useRef } from 'react';

export function BlueprintBackdrop() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    const canTrack = window.matchMedia(
      '(pointer: fine) and (prefers-reduced-motion: no-preference)'
    ).matches;
    if (!canTrack) return;

    let rafId = 0;
    let nextX = -999;
    let nextY = -999;

    const flush = () => {
      rafId = 0;
      el.style.setProperty('--spotlight-x', `${nextX}px`);
      el.style.setProperty('--spotlight-y', `${nextY}px`);
      el.style.opacity = '1';
    };

    const handleMove = (e: PointerEvent) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    const handleLeave = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      <div className="blueprint-grid-base absolute inset-0" />
      <div
        ref={spotlightRef}
        className="blueprint-grid-spotlight absolute inset-0 opacity-0 transition-opacity duration-300"
      />
      {/* Architectural 1160px structural vertical guide rails on wide screens */}
      <div
        className="hidden xl:block fixed inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1160px] pointer-events-none border-x"
        style={{ borderColor: 'var(--rail-line)' }}
      />
    </div>
  );
}
