import { ArrowDownRight, Disc3, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStudioContent } from '../context/StudioContentContext';
import { AnimatedWaveformLogo } from './AnimatedWaveformLogo';

interface HeroProps {
  readonly isPlaying: boolean;
  readonly activeTrackTitle?: string;
  readonly spectrum: readonly number[];
  readonly onToggleFeaturedSong: () => void;
}

export function Hero({
  isPlaying,
  activeTrackTitle,
  spectrum,
  onToggleFeaturedSong,
}: HeroProps) {
  const { content } = useStudioContent();
  const { hero } = content;

  return (
    <section
      id="top"
      className="relative bg-[var(--wf-bg-deep)] architectural-grid border-b border-[var(--wf-border)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-10 sm:py-14 md:py-18 flex flex-col items-center text-center relative z-10 w-full">
        {/* Audio-Reactive Focus Spotlight Waveform Production Logo */}
        <div className="mb-8 sm:mb-10 w-full flex flex-col items-center">
          <AnimatedWaveformLogo
            isPlaying={isPlaying}
            spectrum={spectrum}
            activeTrackTitle={activeTrackTitle}
            onToggleFeaturedSong={onToggleFeaturedSong}
          />
        </div>

        <h1 className="font-[var(--font-headline)] font-extrabold text-2xl sm:text-4xl md:text-5xl tracking-tight text-[var(--wf-ink)] max-w-3xl leading-[1.1] mb-4">
          {hero.headline}
        </h1>

        <p className="text-[var(--wf-ink-muted)] max-w-2xl text-sm sm:text-base leading-relaxed mb-10">
          {hero.description}
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link
            to={hero.primaryCtaTo}
            className="w-full sm:w-auto px-8 py-4 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase tracking-[0.2em] hover:opacity-85 transition-opacity inline-flex items-center justify-center gap-2.5"
          >
            <span>{hero.primaryCtaLabel}</span>
            <ArrowDownRight className="w-4 h-4" />
          </Link>
          <Link
            to={hero.secondaryCtaTo}
            className="w-full sm:w-auto px-8 py-4 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] bg-[var(--wf-surface)] text-[var(--wf-ink)] font-[var(--font-mono)] text-xs uppercase tracking-[0.2em] transition-colors inline-flex items-center justify-center gap-2.5"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{hero.secondaryCtaLabel}</span>
          </Link>
        </div>

        {/* Studio Metrics Strip */}
        <div className="mt-14 pt-8 border-t border-[var(--wf-border)] w-full grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          <div>
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--wf-ink-subtle)]">
              {hero.metric1Label}
            </p>
            <p className="font-[var(--font-headline)] text-base sm:text-lg font-bold text-[var(--wf-ink)] mt-1">
              {hero.metric1Value}
            </p>
          </div>
          <div>
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--wf-ink-subtle)]">
              {hero.metric2Label}
            </p>
            <p className="font-[var(--font-headline)] text-base sm:text-lg font-bold text-[var(--wf-ink)] mt-1">
              {hero.metric2Value}
            </p>
          </div>
          <div>
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--wf-ink-subtle)]">
              {hero.metric3Label}
            </p>
            <p className="font-[var(--font-headline)] text-base sm:text-lg font-bold text-[var(--wf-ink)] mt-1">
              {hero.metric3Value}
            </p>
          </div>
          <div className="flex items-start justify-between">
            <div>
              <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.2em] text-[var(--wf-ink-subtle)]">
                {hero.metric4Label}
              </p>
              <p className="font-[var(--font-headline)] text-base sm:text-lg font-bold text-[var(--wf-ink)] mt-1">
                {hero.metric4Value}
              </p>
            </div>
            <Disc3
              className={`w-5 h-5 text-[var(--wf-ink-subtle)] mt-1 hidden sm:block ${
                isPlaying ? 'animate-spin' : ''
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
