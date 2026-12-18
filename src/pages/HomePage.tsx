import { ArrowRight, Disc3, Pause, Play, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CustomSectionsRenderer } from '../components/CustomSectionsRenderer';
import { Hero } from '../components/Hero';
import { ServicesGrid } from '../components/ServicesGrid';
import { StreamingDropdown } from '../components/StreamingDropdown';
import { useStudioContent } from '../context/StudioContentContext';
import { formatInr, type ReleaseTrack } from '../data/studioData';
import { formatTimecode } from '../hooks/useAudioPlayer';
import { usePageSeo } from '../hooks/usePageSeo';
import { assetUrl } from '../utils/assetUrl';

interface HomePageProps {
  readonly activeTrackId: string | null;
  readonly isPlaying: boolean;
  readonly progressRatio: Record<string, number>;
  readonly durations: Record<string, number>;
  readonly spectrum: readonly number[];
  readonly onToggleTrack: (track: ReleaseTrack) => void;
  readonly onStopPlayback: () => void;
}

export function HomePage({
  activeTrackId,
  isPlaying,
  progressRatio,
  durations,
  spectrum,
  onToggleTrack,
  onStopPlayback,
}: HomePageProps) {
  const { content } = useStudioContent();

  usePageSeo({
    title: 'WAVEFORM PRODUCTION — Music Production & Recording Studio in Patna, Bihar',
    description:
      'Waveform Production by Critter Purush is a music production, vocal recording, mixing, and mastering studio in Patna, Bihar, India. Listen to Shine & Glow, Naari, and Mera Humraaz.',
  });
  const releases = content.releases;
  const releasedTracks = releases.filter((t) => Boolean(t.audioUrl) || t.genre === 'Originals');
  const featured = releases[0];
  const activeTrack = releases.find((t) => t.id === activeTrackId);
  const heroTrack = activeTrack ?? featured;
  const activeReleased =
    releasedTracks.find((t) => t.id === activeTrackId) ?? releasedTracks[0] ?? featured;
  const isReleasedPlaying = activeReleased ? activeTrackId === activeReleased.id && isPlaying : false;
  const releasedRatio = activeReleased ? (progressRatio[activeReleased.id] ?? 0) : 0;
  const releasedTotal = activeReleased
    ? (durations[activeReleased.id] ?? activeReleased.durationSec)
    : 0;
  const leadVideo = content.videos[0];

  return (
    <>
      <Hero
        isPlaying={isPlaying}
        activeTrackTitle={activeTrack?.title}
        spectrum={spectrum}
        onToggleFeaturedSong={() => {
          if (isPlaying) {
            onStopPlayback();
          } else if (heroTrack) {
            onToggleTrack(heroTrack);
          }
        }}
      />

      <ServicesGrid />

      {/* Dynamic Custom Sections added via Admin Portal */}
      <CustomSectionsRenderer />

      {/* Featured Releases & Video Theater Portal */}
      {activeReleased && (
        <section className="bg-[var(--wf-bg)] border-b border-[var(--wf-border)]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-ink-subtle)] block mb-3">
                  02 / ORIGINALS &amp; VISUALS
                </span>
                <h2 className="font-[var(--font-headline)] font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-[var(--wf-ink)]">
                  ORIGINALS
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/releases"
                  className="px-4 py-2.5 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--wf-ink)] inline-flex items-center gap-2 transition-colors"
                >
                  <span>All Releases</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/videos"
                  className="px-4 py-2.5 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center gap-2 hover:opacity-85 transition-opacity"
                >
                  <Youtube className="w-4 h-4" />
                  <span>Watch All {content.videos.length} Videos</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Originals Stack Card */}
              <div className="lg:col-span-7 border border-[var(--wf-border-strong)] bg-[var(--wf-surface)] p-6 md:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <span className="inline-flex items-center gap-2 border border-[var(--wf-border)] px-2.5 py-1 font-[var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-[var(--wf-ink)]">
                      <Disc3 className="w-3.5 h-3.5" />
                      <span>ORIGINALS • {releasedTracks.length} TRACKS</span>
                    </span>
                    <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-widest text-[var(--wf-ink-muted)]">
                      {activeReleased.bpm} BPM • {activeReleased.musicalKey}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-[var(--font-headline)] text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-[var(--wf-ink)]">
                      {activeReleased.title}
                    </h3>
                    <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--wf-ink-muted)] mt-1">
                      {activeReleased.artist} • {activeReleased.signalChain}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => onToggleTrack(activeReleased)}
                      aria-label={
                        isReleasedPlaying
                          ? `Pause ${activeReleased.title}`
                          : `Play ${activeReleased.title}`
                      }
                      className="w-12 h-12 border border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] flex items-center justify-center shrink-0 cursor-pointer hover:opacity-85 transition-opacity"
                    >
                      {isReleasedPlaying ? (
                        <Pause className="w-5 h-5 fill-current" />
                      ) : (
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      )}
                    </button>

                    <div className="flex-1 h-10 flex items-center gap-[3px]">
                      {activeReleased.bars.map((h, idx) => {
                        const activeBars = Math.round(
                          releasedRatio * activeReleased.bars.length,
                        );
                        const filled = idx < activeBars;
                        const energy = isReleasedPlaying
                          ? spectrum[idx % Math.max(1, spectrum.length)] ?? 0
                          : 0;
                        const height = isReleasedPlaying
                          ? Math.min(100, Math.max(18, Math.round(h * (0.65 + energy * 0.7))))
                          : h;
                        return (
                          <span
                            key={idx}
                            style={{ height: `${height}%` }}
                            className={`flex-1 transition-[height] duration-75 ${
                              filled ? 'bg-[var(--wf-ink)]' : 'bg-[var(--wf-border)]'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <span className="font-[var(--font-mono)] text-xs text-[var(--wf-ink-muted)]">
                      {formatTimecode(Math.round(releasedRatio * releasedTotal))} /{' '}
                      {formatTimecode(releasedTotal)}
                    </span>
                  </div>

                  {/* Quick Switcher for Originals */}
                  <div className="pt-3 border-t border-[var(--wf-border)] space-y-2">
                    {releasedTracks.map((track) => {
                      const playingThis = activeTrackId === track.id && isPlaying;
                      const selectedThis = activeReleased.id === track.id;
                      return (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => onToggleTrack(track)}
                          className={`w-full px-3.5 py-2.5 border flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                            selectedThis
                              ? 'border-[var(--wf-border-strong)] bg-[var(--wf-bg-deep)]'
                              : 'border-[var(--wf-border)] hover:border-[var(--wf-border-strong)]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-7 h-7 border border-[var(--wf-border-strong)] flex items-center justify-center shrink-0">
                              {playingThis ? (
                                <Pause className="w-3.5 h-3.5 fill-current" />
                              ) : (
                                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className="font-[var(--font-headline)] text-xs font-bold uppercase text-[var(--wf-ink)] truncate">
                                {track.title}
                              </p>
                              <p className="font-[var(--font-mono)] text-[10px] text-[var(--wf-ink-muted)] truncate">
                                {track.artist}
                              </p>
                            </div>
                          </div>
                          <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--wf-ink-subtle)] shrink-0">
                            {track.durationLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--wf-border)] flex flex-wrap items-center justify-between gap-3">
                  <StreamingDropdown
                    links={
                      activeReleased.streamingLinks && activeReleased.streamingLinks.length > 0
                        ? activeReleased.streamingLinks
                        : activeReleased.spotifyUrl
                          ? [{ id: `${activeReleased.id}-sp`, platform: 'Spotify', url: activeReleased.spotifyUrl }]
                          : []
                    }
                    label="Listen On"
                    align="left"
                  />
                  <Link
                    to="/releases"
                    className="font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)]"
                  >
                    Explore Full Discography →
                  </Link>
                </div>
              </div>

              {/* Direct YouTube Cinema Preview Card */}
              <div className="lg:col-span-5 border border-[var(--wf-border)] bg-[var(--wf-surface)] flex flex-col justify-between">
                <div className="aspect-video w-full bg-black border-b border-[var(--wf-border)] overflow-hidden relative group">
                  {leadVideo && (
                    <img
                      src={`https://i.ytimg.com/vi/${leadVideo.id}/hqdefault.jpg`}
                      alt={leadVideo.title}
                      className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                  <Link
                    to="/videos"
                    aria-label="Open YouTube Sessions & Covers Theater"
                    className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center"
                  >
                    <span className="w-14 h-14 bg-white text-black flex items-center justify-center">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </Link>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1 gap-4">
                  <div>
                    <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-[var(--wf-ink-subtle)]">
                      @CRITTERPURUSHOFFICIAL • {content.videos.length} VIDEOS
                    </span>
                    <h3 className="font-[var(--font-headline)] text-xl font-bold text-[var(--wf-ink)] mt-1">
                      Watch Lyric Videos, Guitar Solos &amp; Covers On Site
                    </h3>
                  </div>
                  <Link
                    to="/videos"
                    className="font-[var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[var(--wf-ink)] font-bold inline-flex items-center justify-between pt-3 border-t border-[var(--wf-border)]"
                  >
                    <span>Open Direct Video Theater</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Studio Rooms Teaser */}
      <section className="bg-[var(--wf-bg-deep)] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-ink-subtle)] block mb-3">
                03 / STUDIO SPACES
              </span>
              <h2 className="font-[var(--font-headline)] font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-[var(--wf-ink)]">
                ACOUSTIC ENVIRONMENTS
              </h2>
            </div>
            <Link
              to="/studios"
              className="font-[var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[var(--wf-ink)] border-b border-[var(--wf-border-strong)] pb-1 inline-flex items-center gap-2 self-start md:self-end"
            >
              <span>Inspect All Rooms &amp; Gear Vault</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.rooms.map((room) => (
              <Link
                key={room.id}
                to="/studios"
                className="border border-[var(--wf-border)] bg-[var(--wf-surface)] hover:border-[var(--wf-border-strong)] transition-colors group flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden border-b border-[var(--wf-border)] bg-black">
                    <img
                      src={assetUrl(room.image)}
                      alt={room.name}
                      className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-[var(--wf-ink-subtle)]">
                      {room.number} • {room.areaSqFt}
                    </span>
                    <h3 className="font-[var(--font-headline)] font-bold text-lg text-[var(--wf-ink)] mt-1">
                      {room.id}
                    </h3>
                    <p className="font-[var(--font-mono)] text-[11px] text-[var(--wf-ink-muted)] mt-1">
                      {room.console}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-3 border-t border-[var(--wf-border)] flex items-center justify-between">
                  <span className="font-[var(--font-mono)] text-xs font-bold text-[var(--wf-ink)]">
                    {formatInr(room.hourlyRate)}/hr
                  </span>
                  <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--wf-ink-muted)]">
                    View Suite →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
