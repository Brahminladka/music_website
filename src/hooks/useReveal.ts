import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight IntersectionObserver hook for subtle monochrome section reveals.
 * Guarantees immediate visibility for elements already in or above the viewport.
 */
export function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 1.15) {
      setVisible(true);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -20px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible } as const;
}
