import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useStudio } from '../../context/StudioContext';

const CURSOR_LABEL_MAP: Record<string, string> = {
  view: 'VIEW PROJECT',
  explore: 'EXPLORE',
  drag: 'DRAG',
  open: 'OPEN',
  play: 'PLAY',
};

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const xTo = useRef<((v: number) => void) | null>(null);
  const yTo = useRef<((v: number) => void) | null>(null);
  const { a11y } = useStudio();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches || a11y.reducedMotion || a11y.disableDecorations) {
      return;
    }

    const cursor = cursorRef.current;
    const text = textRef.current;
    if (!cursor || !text) return;

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      opacity: 0,
      width: 14,
      height: 14,
      backgroundColor: 'rgba(37, 99, 235, 0.35)',
      borderWidth: 0,
    });

    xTo.current = gsap.quickTo(cursor, 'x', { duration: 0.22, ease: 'power3.out' });
    yTo.current = gsap.quickTo(cursor, 'y', { duration: 0.22, ease: 'power3.out' });

    const moveCursor = (e: MouseEvent) => {
      xTo.current?.(e.clientX);
      yTo.current?.(e.clientY);
      gsap.to(cursor, { opacity: 1, duration: 0.18, overwrite: 'auto' });
    };

    const handleLeave = () => {
      gsap.to(cursor, { opacity: 0, duration: 0.2, overwrite: 'auto' });
    };

    const handleInteraction = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const customEl = target.closest('[data-cursor]') as HTMLElement | null;
      const customType = customEl?.getAttribute('data-cursor') || '';

      if (customType && CURSOR_LABEL_MAP[customType]) {
        const isWide = customType === 'view';
        gsap.to(cursor, {
          width: isWide ? 104 : 76,
          height: isWide ? 104 : 76,
          backgroundColor: 'rgba(15, 23, 42, 0.88)',
          borderColor: 'rgba(255, 255, 255, 0.28)',
          borderWidth: 1,
          duration: 0.28,
          ease: 'back.out(1.4)',
          overwrite: 'auto',
        });
        text.innerText = CURSOR_LABEL_MAP[customType];
        gsap.to(text, { opacity: 1, duration: 0.2, overwrite: 'auto' });
        return;
      }

      const isClickable = target.closest('a, button, [role="button"], input, select');
      if (isClickable) {
        gsap.to(cursor, {
          width: 34,
          height: 34,
          backgroundColor: 'rgba(37, 99, 235, 0.18)',
          borderColor: 'rgba(37, 99, 235, 0.45)',
          borderWidth: 1,
          duration: 0.22,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        text.innerText = '';
        gsap.to(text, { opacity: 0, duration: 0.12, overwrite: 'auto' });
      } else {
        gsap.to(cursor, {
          width: 14,
          height: 14,
          backgroundColor: 'rgba(37, 99, 235, 0.35)',
          borderWidth: 0,
          duration: 0.2,
          ease: 'power3.out',
          overwrite: 'auto',
        });
        text.innerText = '';
        gsap.to(text, { opacity: 0, duration: 0.1, overwrite: 'auto' });
      }
    };

    const handleMouseDown = () => gsap.to(cursor, { scale: 0.85, duration: 0.1, overwrite: 'auto' });
    const handleMouseUp = () => gsap.to(cursor, { scale: 1, duration: 0.1, overwrite: 'auto' });

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mouseover', handleInteraction);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mouseover', handleInteraction);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [a11y.reducedMotion, a11y.disableDecorations]);

  if (a11y.reducedMotion || a11y.disableDecorations) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] hidden md:flex justify-center items-center border-solid border-transparent shadow-lg"
      style={{ willChange: 'transform, width, height, background-color' }}
    >
      <span
        ref={textRef}
        className="text-[9px] font-mono font-bold tracking-[0.14em] text-white uppercase opacity-0 select-none text-center px-2 leading-tight"
      />
    </div>
  );
};

export default CustomCursor;
