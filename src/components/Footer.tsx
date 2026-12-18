import { Mail, Instagram, Youtube, Music2, ExternalLink, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStudioContent } from '../context/StudioContentContext';
import type { PolarityMode } from '../hooks/usePolarity';
import { assetUrl } from '../utils/assetUrl';

interface FooterProps {
  readonly polarity: PolarityMode;
}

export function Footer({ polarity }: FooterProps) {
  const { content } = useStudioContent();
  const logoSrc = assetUrl(
    polarity === 'dark' ? '/brand/logo-light.png' : '/brand/logo-dark.png',
  );

  return (
    <footer className="w-full border-t border-[var(--wf-border)] bg-[var(--wf-bg-deep)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 space-y-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <Link to="/" className="shrink-0 hover:opacity-85 transition-opacity">
              <img
                src={logoSrc}
                alt="Waveform Production Logo"
                className="h-20 w-auto object-contain"
              />
            </Link>
            <div className="space-y-1.5">
              <Link
                to="/"
                className="font-[var(--font-headline)] text-sm font-bold tracking-[0.22em] uppercase text-[var(--wf-ink)] block"
              >
                {content.telemetry.brand}
              </Link>
              <p className="font-[var(--font-mono)] text-[11px] tracking-[0.16em] uppercase text-[var(--wf-ink-muted)] whitespace-nowrap">
                {content.telemetry.tagline}
              </p>
              <p className="font-[var(--font-mono)] text-[11px] tracking-[0.14em] uppercase text-[var(--wf-ink-subtle)]">
                {content.telemetry.address} • {content.telemetry.phone}
              </p>
              <a
                href={`mailto:${content.socials.email}`}
                className="font-[var(--font-mono)] text-[11px] tracking-[0.16em] uppercase text-[var(--wf-ink)] hover:underline inline-flex items-center gap-2 pt-0.5"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{content.socials.email}</span>
              </a>
            </div>
          </div>

          {/* Official Social & Streaming Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full lg:w-auto">
            <a
              href={content.socials.spotifyTrack}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] text-[var(--wf-ink)] font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] inline-flex items-center justify-between gap-3 transition-colors whitespace-nowrap"
            >
              <span className="inline-flex items-center gap-2">
                <Music2 className="w-3.5 h-3.5 shrink-0" />
                <span>Spotify • Shine &amp; Glow</span>
              </span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
            <a
              href={content.socials.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] text-[var(--wf-ink)] font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] inline-flex items-center justify-between gap-3 transition-colors whitespace-nowrap"
            >
              <span className="inline-flex items-center gap-2">
                <Youtube className="w-3.5 h-3.5 shrink-0" />
                <span>YouTube (@critterpurushofficial)</span>
              </span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
            <a
              href={content.socials.instagramStudio}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] text-[var(--wf-ink)] font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] inline-flex items-center justify-between gap-3 transition-colors whitespace-nowrap"
            >
              <span className="inline-flex items-center gap-2">
                <Instagram className="w-3.5 h-3.5 shrink-0" />
                <span>@waveform.production</span>
              </span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
            <a
              href={content.socials.instagramArtist}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] text-[var(--wf-ink)] font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] inline-flex items-center justify-between gap-3 transition-colors whitespace-nowrap"
            >
              <span className="inline-flex items-center gap-2">
                <Instagram className="w-3.5 h-3.5 shrink-0" />
                <span>@critterpurushofficial</span>
              </span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
            {(content.socials.extraLinks ?? []).map((extra) => (
              <a
                key={extra.id}
                href={extra.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] text-[var(--wf-ink)] font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] inline-flex items-center justify-between gap-3 transition-colors whitespace-nowrap"
              >
                <span className="inline-flex items-center gap-2">
                  <Music2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{extra.platform}</span>
                </span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--wf-border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="font-[var(--font-mono)] text-[10px] tracking-[0.18em] uppercase text-[var(--wf-ink-subtle)]">
            © 2026 {content.telemetry.brand} • PATNA, BIHAR, INDIA • ALL RIGHTS RESERVED
          </p>
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6">
            <Link
              to="/"
              className="font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] transition-colors"
            >
              Home
            </Link>
            <Link
              to="/production"
              className="font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] transition-colors"
            >
              Production
            </Link>
            <Link
              to="/releases"
              className="font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] transition-colors"
            >
              Releases
            </Link>
            <Link
              to="/videos"
              className="font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] transition-colors"
            >
              Videos
            </Link>
            <Link
              to="/studios"
              className="font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] transition-colors"
            >
              Studios &amp; Gear
            </Link>
            <Link
              to="/academy"
              className="font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] transition-colors"
            >
              Academy
            </Link>
            <Link
              to="/book"
              className="font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink)] font-bold hover:opacity-75 transition-opacity"
            >
              Book Session
            </Link>
            <Link
              to="/critterpurush"
              className="font-[var(--font-mono)] text-[11px] tracking-widest uppercase px-2.5 py-1 border border-[var(--wf-border)] text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] hover:border-[var(--wf-border-strong)] inline-flex items-center gap-1.5 transition-colors"
            >
              <Shield className="w-3 h-3" />
              <span>CritterPurush</span>
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
