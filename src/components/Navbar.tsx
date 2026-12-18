import { useState } from 'react';
import { Contrast, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useStudioContent } from '../context/StudioContentContext';
import type { PolarityMode } from '../hooks/usePolarity';
import { assetUrl } from '../utils/assetUrl';

interface NavbarProps {
  readonly polarity: PolarityMode;
  readonly onTogglePolarity: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Production', to: '/production' },
  { label: 'Releases', to: '/releases' },
  { label: 'Videos', to: '/videos' },
  { label: 'Studios & Gear', to: '/studios' },
  { label: 'Academy', to: '/academy' },
  { label: 'Book Session', to: '/book' },
] as const;

export function Navbar({ polarity, onTogglePolarity }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { content } = useStudioContent();
  const logoMarkSrc = assetUrl(
    polarity === 'dark' ? '/brand/logo-mark-light.png' : '/brand/logo-mark-dark.png',
  );

  return (
    <header className="sticky top-0 w-full z-50 border-b border-[var(--wf-border)] bg-[var(--wf-bg)]/95 backdrop-blur-md transition-colors duration-200">
      <div className="w-full px-4 sm:px-6 h-20 sm:h-22 flex items-center justify-between gap-2 sm:gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
          aria-label="Waveform Production Home"
        >
          <img
            src={logoMarkSrc}
            alt="Waveform Production mark"
            className="h-10 sm:h-11 2xl:h-12 w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-[var(--font-headline)] text-xs sm:text-sm 2xl:text-base font-bold tracking-[0.12em] 2xl:tracking-[0.18em] uppercase text-[var(--wf-ink)] whitespace-nowrap">
              {content.telemetry.brand}
            </span>
            <span className="font-[var(--font-mono)] text-[9px] tracking-[0.14em] 2xl:tracking-[0.18em] uppercase text-[var(--wf-ink-subtle)] mt-1 hidden sm:block whitespace-nowrap">
              {content.telemetry.tagline}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-3 2xl:gap-5">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `font-[var(--font-mono)] text-[10px] 2xl:text-[11px] tracking-[0.1em] 2xl:tracking-[0.16em] uppercase whitespace-nowrap py-1 border-b transition-colors duration-200 ${
                  isActive
                    ? 'text-[var(--wf-ink)] border-[var(--wf-border-strong)] font-bold'
                    : 'text-[var(--wf-ink-muted)] border-transparent hover:text-[var(--wf-ink)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onTogglePolarity}
            aria-label={`Switch to ${polarity === 'dark' ? 'Studio Silver' : 'Obsidian Dark'} polarity`}
            title={
              polarity === 'dark'
                ? 'Switch to Studio Silver (#E3E3E3)'
                : 'Switch to Obsidian (#0A0A0A)'
            }
            className="px-2.5 sm:px-3 py-2 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] text-[var(--wf-ink)] flex items-center gap-2 transition-colors duration-200 cursor-pointer"
          >
            <Contrast className="w-4 h-4" />
            <span className="font-[var(--font-mono)] text-[10px] tracking-[0.16em] uppercase hidden sm:inline">
              {polarity === 'dark' ? 'OBSIDIAN' : 'SILVER'}
            </span>
          </button>

          <Link
            to="/book"
            className="hidden sm:inline-flex px-4 py-2 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-[11px] font-bold tracking-[0.18em] uppercase hover:opacity-85 transition-opacity"
          >
            Book
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="xl:hidden p-2 border border-[var(--wf-border)] text-[var(--wf-ink)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-[var(--wf-border)] bg-[var(--wf-bg-deep)] px-6 py-5 flex flex-col gap-3">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `font-[var(--font-mono)] text-xs tracking-[0.2em] uppercase py-2 border-b border-[var(--wf-border)]/50 ${
                  isActive ? 'text-[var(--wf-ink)] font-bold' : 'text-[var(--wf-ink-muted)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
