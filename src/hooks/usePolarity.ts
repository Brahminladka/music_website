import { useEffect, useState } from 'react';

export type PolarityMode = 'dark' | 'light';

export function usePolarity() {
  const [polarity, setPolarity] = useState<PolarityMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('wf-polarity');
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (polarity === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('wf-polarity', polarity);
  }, [polarity]);

  const togglePolarity = () => {
    setPolarity((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return { polarity, togglePolarity } as const;
}
