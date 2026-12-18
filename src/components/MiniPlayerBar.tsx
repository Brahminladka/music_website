import { Pause, Play, Volume2, X } from 'lucide-react';
import type { ReleaseTrack } from '../data/studioData';
import { formatTimecode } from '../hooks/useAudioPlayer';

interface MiniPlayerBarProps {
  readonly track: ReleaseTrack | undefined;
  readonly isPlaying: boolean;
  readonly volume: number;
  readonly progressRatio: number;
  readonly durationSec: number;
  readonly spectrum: readonly number[];
  readonly onToggle: () => void;
  readonly onVolumeChange: (nextVolume: number) => void;
  readonly onSeek: (ratio: number) => void;
  readonly onClose: () => void;
}

export function MiniPlayerBar({
  track,
  isPlaying,
  volume,
  progressRatio,
  durationSec,
  spectrum,
  onToggle,
  onVolumeChange,
  onSeek,
  onClose,
}: MiniPlayerBarProps) {
  if (!track) return null;

  const currentSec = Math.round(progressRatio * durationSec);

  return (
    <aside
      aria-label="Persistent Studio Audio Transport"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:w-[500px] z-50 border border-[var(--wf-border-strong)] bg-[var(--wf-bg-deep)]/95 backdrop-blur-md shadow-2xl"
    >
      {/* Top hairline progress scrubber */}
      <div
        role="progressbar"
        aria-valuenow={Math.round(progressRatio * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = (e.clientX - rect.left) / rect.width;
          onSeek(ratio);
        }}
        className="w-full h-1.5 bg-[var(--wf-border)] cursor-pointer relative"
      >
        <div
          className="h-full bg-[var(--wf-ink)] transition-[width] duration-150"
          style={{ width: `${Math.round(progressRatio * 100)}%` }}
        />
      </div>

      <div className="px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggle}
            aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
            className="w-10 h-10 border border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] flex items-center justify-center shrink-0 cursor-pointer hover:opacity-85 transition-opacity"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <div className="min-w-0">
            <p className="font-[var(--font-headline)] text-xs font-bold uppercase tracking-wide text-[var(--wf-ink)] truncate">
              {track.title}
            </p>
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--wf-ink-muted)] truncate">
              {track.artist}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {/* Mini live frequency meter */}
          <div className="hidden sm:flex items-end gap-[2px] h-5 w-10" aria-hidden="true">
            {Array.from({ length: 6 }).map((_, idx) => {
              const lvl = spectrum[(idx * 4) % Math.max(1, spectrum.length)] ?? 0;
              const h = isPlaying ? Math.max(20, Math.round(lvl * 100)) : 22;
              return (
                <span
                  key={idx}
                  style={{ height: `${h}%` }}
                  className="flex-1 bg-[var(--wf-ink)] transition-[height] duration-75"
                />
              );
            })}
          </div>

          {/* Volume Control */}
          <label className="hidden sm:flex items-center gap-1.5" aria-label="Volume">
            <Volume2 className="w-3.5 h-3.5 text-[var(--wf-ink-muted)]" />
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              aria-label="Playback Volume"
              className="w-16 accent-[var(--wf-ink)] cursor-pointer"
            />
          </label>

          <span className="font-[var(--font-mono)] text-[10px] text-[var(--wf-ink-muted)]">
            {formatTimecode(currentSec)} / {formatTimecode(durationSec)}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close audio player"
            className="p-1.5 border border-[var(--wf-border)] text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] hover:border-[var(--wf-border-strong)] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
