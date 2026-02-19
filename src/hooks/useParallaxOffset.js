import { useEffect, useRef, useState } from 'react';

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function useParallaxOffset(ref, intensity = 0.05) {
  const [offset, setOffset] = useState(0);
  const activeRef = useRef(false);

  useEffect(() => {
    if (!ref.current) {
      return undefined;
    }

    let observer;
    let rafId = null;

    function computeOffset() {
      if (!activeRef.current || !ref.current) {
        return;
      }

      const rect = ref.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const centerDelta = rect.top + rect.height / 2 - viewportHeight / 2;
      const normalized = clamp(centerDelta / viewportHeight, -1, 1);
      setOffset(-(normalized * viewportHeight * intensity));
    }

    function onScroll() {
      if (rafId !== null) {
        return;
      }

      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        computeOffset();
      });
    }

    observer = new IntersectionObserver(
      ([entry]) => {
        activeRef.current = entry.isIntersecting;

        if (entry.isIntersecting) {
          computeOffset();
        }
      },
      {
        root: null,
        threshold: [0, 0.2, 0.4, 0.6, 1],
        rootMargin: '35% 0px',
      },
    );

    observer.observe(ref.current);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    computeOffset();

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [ref, intensity]);

  return offset;
}