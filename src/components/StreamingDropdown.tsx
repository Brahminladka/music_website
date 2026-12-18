import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ExternalLink, Music2 } from 'lucide-react';
import type { StreamingLink } from '../data/studioData';

interface StreamingDropdownProps {
  readonly links: readonly StreamingLink[];
  readonly label?: string;
  readonly align?: 'left' | 'right';
}

export function StreamingDropdown({
  links,
  label = 'Listen On',
  align = 'right',
}: StreamingDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const validLinks = links.filter((l) => Boolean(l.url?.trim()));

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (validLinks.length === 0) return null;

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`px-3.5 py-2 border font-[var(--font-mono)] text-[10px] font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors cursor-pointer ${
          open
            ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)]'
            : 'border-[var(--wf-border-strong)] bg-[var(--wf-bg-deep)] text-[var(--wf-ink)] hover:bg-[var(--wf-cta-bg)] hover:text-[var(--wf-cta-ink)]'
        }`}
      >
        <Music2 className="w-3.5 h-3.5 shrink-0" />
        <span>
          {label} ({validLinks.length})
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute bottom-full mb-2 w-56 z-40 border border-[var(--wf-border-strong)] bg-[var(--wf-bg-deep)] shadow-2xl divide-y divide-[var(--wf-border)] ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {validLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="px-4 py-2.5 flex items-center justify-between gap-3 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--wf-ink)] hover:bg-[var(--wf-cta-bg)] hover:text-[var(--wf-cta-ink)] transition-colors"
            >
              <span className="truncate">{link.platform}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
