import { useState } from 'react';
import { Disc3, Pause, Play, Volume2, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStudioContent } from '../context/StudioContentContext';
import type { ReleaseTrack, TrackGenre } from '../data/studioData';
import { formatTimecode } from '../hooks/useAudioPlayer';
import { useReveal } from '../hooks/useReveal';
import { StreamingDropdown } from './StreamingDropdown';

const GENRES: readonly TrackGenre[] = ['All', 'Originals'];

interface ReleasesPlayerProps {
  readonly activeTrackId: string | null;
  readonly isPlaying: boolean;
  readonly progressRatio: Record<string, number>;
  readonly durations: Record<string, number>;
  readonly spectrum: readonly number[];
  readonly onToggleTrack: (track: ReleaseTrack) => void;
  readonly onSeekTrack: (track: ReleaseTrack, ratio: number) => void;
  readonly compactHeader?: boolean;
}

export function ReleasesPlayer({
  activeTrackId,
  isPlaying,
  progressRatio,
  durations,
  spectrum,
  onToggleTrack,
  onSeekTrack,
  compactHeader = false,
}: ReleasesPlayerProps) {
  const [selectedGenre, setSelectedGenre] = useState<TrackGenre>('All');
  const { ref, visible } = useReveal();
  const { content } = useStudioContent();

  const filteredTracks =
    selectedGenre === 'All'
      ? content.releases
      : content.releases.filter((track) => track.genre === selectedGenre);

  const featuredTrack = content.releases[0];
  const featuredLinks =
    featuredTrack?.streamingLinks && featuredTrack.streamingLinks.length > 0
      ? featuredTrack.streamingLinks
      : [{ id: 'featured-sp', platform: 'Spotify', url: content.socials.spotifyTrack }];

  const handleBarClick = (track: ReleaseTrack, barIndex: number, totalBars: number) => {
    const ratio = (barIndex + 0.5) / totalBars;
    onSeekTrack(track, ratio);
  };

  return (
    <section id="releases" className="bg-[var(--wf-bg)] border-b border-[var(--wf-border)]">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 md:px-12 ${
          compactHeader ? 'py-14 md:py-16' : 'py-20 md:py-24'
        } wf-reveal ${visible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          {!compactHeader ? (
            <div>
              <span className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-ink-subtle)] block mb-3">
                02 / AUDIO REELS &amp; RELEASES
              </span>
              <h2 className="font-[var(--font-headline)] font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-[var(--wf-ink)]">
                SELECTED RELEASES
              </h2>
              <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[var(--wf-ink-muted)] mt-3 flex items-center gap-2">
                <Volume2 className="w-3.5 h-3.5" />
                <span>Play Master Audio Directly or Stream on Spotify &amp; YouTube</span>
              </p>
            </div>
          ) : (
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--wf-ink-muted)] flex items-center gap-2">
              <Volume2 className="w-4 h-4" />
              <span>Filter by Genre • Play Master Audio or Stream on Spotify</span>
            </p>
          )}

          {/* Monochrome Genre Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter releases by genre">
            {GENRES.map((genre) => {
              const active = selectedGenre === genre;
              return (
                <button
                  key={genre}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-4 py-2 font-[var(--font-mono)] text-xs uppercase tracking-widest border transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-bold'
                      : 'border-[var(--wf-border)] text-[var(--wf-ink-muted)] hover:border-[var(--wf-border-strong)] hover:text-[var(--wf-ink)]'
                  }`}
                >
                  {genre}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Spotify Player Card for Shine & Glow */}
        <div className="mb-8 border border-[var(--wf-border-strong)] bg-[var(--wf-surface)] p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 border border-[var(--wf-border)] px-2.5 py-1">
              <Disc3 className="w-3.5 h-3.5 text-[var(--wf-ink)]" />
              <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-[var(--wf-ink)]">
                FEATURED SPOTIFY RELEASE
              </span>
            </div>
            <h3 className="font-[var(--font-headline)] text-2xl font-extrabold uppercase tracking-tight text-[var(--wf-ink)]">
              Shine &amp; Glow — Critter Purush ft. Sirf Yash
            </h3>
            <p className="text-sm text-[var(--wf-ink-muted)] leading-relaxed">
              Produced, composed &amp; arranged by Critter Purush. Play the full studio MP3
              master below to animate the site waveform or stream on Spotify.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <StreamingDropdown links={featuredLinks} label="Listen On" align="left" />
              <Link
                to="/videos"
                className="px-3.5 py-2 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-[10px] font-bold uppercase tracking-[0.16em] inline-flex items-center gap-1.5 hover:opacity-85 transition-opacity"
              >
                <Youtube className="w-3.5 h-3.5" />
                <span>Watch Lyric Video</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 relative border border-[var(--wf-border)] bg-[#0A0A0A] min-h-[152px] overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center pointer-events-none"
            >
              <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-[#A3A3A3]">
                SPOTIFY EMBED • SHINE &amp; GLOW
              </span>
              <span className="font-[var(--font-mono)] text-[10px] text-[#737373] mt-1">
                OPEN.SPOTIFY.COM/TRACK/21II6JCUVPTIKJLX2N5TZT
              </span>
            </div>
            <iframe
              title="Spotify Embed: Shine & Glow"
              src={content.socials.spotifyEmbed}
              width="100%"
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="relative z-10 block w-full h-[152px] border-0"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTracks.map((track) => {
            const isTrackActive = activeTrackId === track.id && isPlaying;
            const ratio = progressRatio[track.id] ?? 0;
            const totalDuration = durations[track.id] ?? track.durationSec;
            const activeBars = Math.round(ratio * track.bars.length);
            const currentSec = Math.round(ratio * totalDuration);

            return (
              <article
                key={track.id}
                className={`border p-6 flex flex-col gap-5 transition-all duration-200 ${
                  track.featured ? 'md:col-span-2' : ''
                } ${
                  isTrackActive
                    ? 'bg-[var(--wf-surface-elevated)] border-[var(--wf-border-strong)]'
                    : 'bg-[var(--wf-surface)] border-[var(--wf-border)] hover:border-[var(--wf-ink-subtle)]'
                }`}
              >
                <div className="flex items-start justify-between gap-4 flex-wrap sm:flex-nowrap">
                  <div className="flex items-center gap-4 min-w-0">
                    <button
                      type="button"
                      onClick={() => onToggleTrack(track)}
                      aria-label={`${isTrackActive ? 'Pause' : 'Play'} ${track.title}`}
                      className={`w-12 h-12 border flex items-center justify-center transition-colors duration-200 shrink-0 cursor-pointer ${
                        isTrackActive
                          ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)]'
                          : 'border-[var(--wf-border-strong)] text-[var(--wf-ink)] hover:bg-[var(--wf-cta-bg)] hover:text-[var(--wf-cta-ink)]'
                      }`}
                    >
                      {isTrackActive ? (
                        <Pause className="w-5 h-5 fill-current" />
                      ) : (
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      )}
                    </button>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="font-[var(--font-headline)] font-bold text-lg uppercase tracking-tight text-[var(--wf-ink)]">
                          {track.title}
                        </h3>
                        {track.audioUrl && (
                          <span className="font-[var(--font-mono)] text-[9px] uppercase tracking-[0.18em] px-2 py-0.5 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-bold">
                            ORIGINAL
                          </span>
                        )}
                      </div>
                      <p className="font-[var(--font-mono)] text-xs text-[var(--wf-ink-muted)] uppercase tracking-wider mt-0.5 truncate">
                        {track.artist} • {track.role}
                      </p>
                    </div>
                  </div>

                  <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-widest text-[var(--wf-ink-muted)] border border-[var(--wf-border)] px-2.5 py-1 shrink-0">
                    {track.bpm} BPM • {track.musicalKey}
                  </span>
                </div>

                {/* Clickable Monochrome Audio-Reactive Waveform Scrubber */}
                <div className="flex items-center gap-3">
                  <span className="font-[var(--font-mono)] text-[11px] text-[var(--wf-ink-muted)] w-11">
                    {formatTimecode(currentSec)}
                  </span>

                  <div
                    className="flex-1 h-10 flex items-center gap-[3px] cursor-pointer"
                    role="slider"
                    aria-label={`${track.title} playback position`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(ratio * 100)}
                    tabIndex={0}
                  >
                    {track.bars.map((heightPct, idx) => {
                      const filled = idx < activeBars;
                      const energy = isTrackActive
                        ? spectrum[idx % Math.max(1, spectrum.length)] ?? 0
                        : 0;
                      const barHeight = isTrackActive
                        ? Math.min(100, Math.max(18, Math.round(heightPct * (0.65 + energy * 0.7))))
                        : heightPct;

                      return (
                        <button
                          key={`${track.id}-bar-${idx}`}
                          type="button"
                          onClick={() => handleBarClick(track, idx, track.bars.length)}
                          aria-label={`Seek to ${Math.round(((idx + 1) / track.bars.length) * 100)}%`}
                          style={{ height: `${barHeight}%` }}
                          className={`flex-1 transition-[height,background-color] duration-75 cursor-pointer ${
                            filled
                              ? 'bg-[var(--wf-ink)]'
                              : 'bg-[var(--wf-border)] hover:bg-[var(--wf-ink-subtle)]'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <span className="font-[var(--font-mono)] text-[11px] text-[var(--wf-ink-muted)] w-11 text-right">
                    {formatTimecode(totalDuration)}
                  </span>
                </div>

                <div className="pt-3 border-t border-[var(--wf-border)] flex flex-wrap items-center justify-between gap-3">
                  <span className="font-[var(--font-mono)] text-[10px] tracking-[0.14em] uppercase text-[var(--wf-ink-subtle)]">
                    CHAIN: {track.signalChain}
                  </span>
                  <div className="flex items-center gap-3">
                    <StreamingDropdown
                      links={
                        track.streamingLinks && track.streamingLinks.length > 0
                          ? track.streamingLinks
                          : track.spotifyUrl
                            ? [{ id: `${track.id}-sp`, platform: 'Spotify', url: track.spotifyUrl }]
                            : []
                      }
                      label="Stream"
                      align="right"
                    />
                    <span className="font-[var(--font-mono)] text-[10px] tracking-[0.18em] uppercase text-[var(--wf-ink-muted)]">
                      {track.genre}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
