import { useMemo, useState } from 'react';
import { ExternalLink, ListVideo, Play, Search, Youtube } from 'lucide-react';
import { useStudioContent } from '../context/StudioContentContext';
import type { VideoCategory, YouTubeVideo } from '../data/studioData';
import { useReveal } from '../hooks/useReveal';

const CATEGORIES: readonly VideoCategory[] = [
  'All',
  'Originals',
  'Guitar Solos',
  'Covers',
  'Remixes',
];

interface YouTubeTheaterProps {
  readonly compactHeader?: boolean;
}

export function YouTubeTheater({ compactHeader = false }: YouTubeTheaterProps) {
  const { ref, visible } = useReveal();
  const { content } = useStudioContent();
  const videos = content.videos;
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo>(() => videos[0]);
  const [playMode, setPlayMode] = useState<'single' | 'playlist'>('single');
  const [autoplay, setAutoplay] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<VideoCategory>('All');
  const [search, setSearch] = useState('');

  const activeVideo =
    videos.find((v) => v.id === selectedVideo?.id) ?? videos[0];

  const filteredVideos = useMemo(() => {
    return videos.filter((video) => {
      const matchesCategory =
        activeCategory === 'All' || video.category === activeCategory;
      if (!matchesCategory) return false;
      if (!search.trim()) return true;
      return video.title.toLowerCase().includes(search.toLowerCase());
    });
  }, [activeCategory, search, videos]);

  const embedSrc =
    playMode === 'playlist'
      ? `https://www.youtube.com/embed/videoseries?list=${content.socials.youtubePlaylistId}&rel=0${autoplay ? '&autoplay=1' : ''}`
      : `https://www.youtube.com/embed/${activeVideo?.id ?? ''}?rel=0${autoplay ? '&autoplay=1' : ''}`;

  const handleSelectVideo = (video: YouTubeVideo) => {
    setPlayMode('single');
    setSelectedVideo(video);
    setAutoplay(true);
    const theater = document.getElementById('yt-theater-player');
    theater?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <section id="videos" className="bg-[var(--wf-bg-deep)] border-b border-[var(--wf-border)]">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 md:px-12 ${
          compactHeader ? 'py-12 md:py-16' : 'py-20 md:py-24'
        } wf-reveal ${visible ? 'is-visible' : ''}`}
      >
        {/* Header / Controls Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          {!compactHeader ? (
            <div>
              <span className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-ink-subtle)] block mb-3">
                02B / DIRECT VIDEO ARCHIVE • @CRITTERPURUSHOFFICIAL
              </span>
              <h2 className="font-[var(--font-headline)] font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-[var(--wf-ink)]">
                YOUTUBE SESSIONS &amp; COVERS
              </h2>
              <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--wf-ink-muted)] mt-3">
                ALL {videos.length} CHANNEL VIDEOS STREAMING DIRECTLY ON SITE
              </p>
            </div>
          ) : (
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--wf-ink-muted)]">
              SELECT ANY VIDEO BELOW TO PLAY DIRECTLY ON SITE • {videos.length} UPLOADS
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setPlayMode((prev) => (prev === 'playlist' ? 'single' : 'playlist'));
                setAutoplay(true);
              }}
              className={`px-4 py-2.5 border font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors cursor-pointer ${
                playMode === 'playlist'
                  ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-bold'
                  : 'border-[var(--wf-border)] text-[var(--wf-ink)] hover:border-[var(--wf-border-strong)]'
              }`}
            >
              <ListVideo className="w-4 h-4" />
              <span>{playMode === 'playlist' ? 'Playing Full Channel Queue' : 'Play All Videos Queue'}</span>
            </button>

            <a
              href={content.socials.youtubeChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] text-[var(--wf-ink)] font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-colors"
            >
              <Youtube className="w-4 h-4" />
              <span>Channel</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Inline 16:9 Monochrome Theater Player */}
        <div
          id="yt-theater-player"
          className="border border-[var(--wf-border-strong)] bg-black mb-10"
        >
          <div className="aspect-video w-full bg-black relative overflow-hidden">
            {/* Monochrome fallback backdrop while player loads or if offline */}
            <img
              src={`https://i.ytimg.com/vi/${activeVideo?.id ?? ''}/hqdefault.jpg`}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 opacity-25 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
            >
              <span className="font-[var(--font-mono)] text-[11px] tracking-[0.22em] uppercase text-[#E3E3E3]">
                YOUTUBE PLAYER • {activeVideo?.title ?? ''}
              </span>
              <span className="font-[var(--font-mono)] text-[10px] tracking-[0.16em] uppercase text-[#A3A3A3] mt-2">
                YOUTUBE.COM/WATCH?V={activeVideo?.id ?? ''}
              </span>
            </div>
            <iframe
              key={embedSrc}
              src={embedSrc}
              title={playMode === 'playlist' ? 'Critter Purush Official Channel Playlist' : (activeVideo?.title ?? 'YouTube Video')}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="relative z-10 w-full h-full border-0"
            />
          </div>
          <div className="px-5 py-4 bg-[var(--wf-surface)] border-t border-[var(--wf-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-[var(--wf-ink-subtle)] block">
                {playMode === 'playlist'
                  ? `CHANNEL QUEUE • ${videos.length} UPLOADS`
                  : `NOW PLAYING • ${(activeVideo?.category ?? '').toUpperCase()}`}
              </span>
              <h3 className="font-[var(--font-headline)] text-base md:text-lg font-bold text-[var(--wf-ink)] mt-0.5">
                {playMode === 'playlist'
                  ? 'Critter Purush Official — Complete Video Uploads Playlist'
                  : activeVideo?.title}
              </h3>
            </div>
            <a
              href={`https://www.youtube.com/watch?v=${activeVideo?.id ?? ''}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Watch on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Category Filter Tabs & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter YouTube videos">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count =
                category === 'All'
                  ? videos.length
                  : videos.filter((v) => v.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 font-[var(--font-mono)] text-[11px] uppercase tracking-widest border transition-colors cursor-pointer ${
                    active
                      ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-bold'
                      : 'border-[var(--wf-border)] text-[var(--wf-ink-muted)] hover:border-[var(--wf-border-strong)] hover:text-[var(--wf-ink)]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 border border-[var(--wf-border)] bg-[var(--wf-surface)] px-3.5 py-2 w-full md:w-72">
            <Search className="w-4 h-4 text-[var(--wf-ink-subtle)] shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search videos, covers, solos..."
              aria-label="Search YouTube videos"
              className="w-full bg-transparent text-xs font-[var(--font-mono)] text-[var(--wf-ink)] placeholder:text-[var(--wf-ink-subtle)] focus:outline-none"
            />
          </div>
        </div>

        {/* Video Grid — Monochrome Thumbnails with Direct Inline Playback */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-h-[640px] overflow-y-auto pr-1">
          {filteredVideos.map((video, index) => {
            const isCurrent = playMode === 'single' && activeVideo?.id === video.id;
            return (
              <button
                key={video.id}
                type="button"
                onClick={() => handleSelectVideo(video)}
                className={`text-left border flex flex-col justify-between group transition-colors cursor-pointer ${
                  isCurrent
                    ? 'border-[var(--wf-border-strong)] bg-[var(--wf-surface-elevated)]'
                    : 'border-[var(--wf-border)] bg-[var(--wf-surface)] hover:border-[var(--wf-border-strong)]'
                }`}
              >
                <div>
                  <div className="aspect-video w-full overflow-hidden bg-black border-b border-[var(--wf-border)] relative">
                    <img
                      src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.title}
                      loading="lazy"
                      className={`w-full h-full object-cover grayscale transition-all duration-300 ${
                        isCurrent
                          ? 'contrast-125 brightness-110'
                          : 'contrast-125 brightness-90 group-hover:brightness-105 group-hover:scale-[1.03]'
                      }`}
                    />
                    <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                      <span
                        className={`w-10 h-10 border flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
                          isCurrent
                            ? 'bg-white text-black border-white'
                            : 'bg-black/80 text-white border-white/80'
                        }`}
                      >
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </span>
                    </div>
                    <span className="absolute top-2 left-2 bg-black/85 border border-[#2B2B2B] px-2 py-0.5 font-[var(--font-mono)] text-[9px] tracking-widest uppercase text-white">
                      {String(index + 1).padStart(2, '0')} • {video.category}
                    </span>
                  </div>

                  <div className="p-3.5">
                    <p className="font-[var(--font-headline)] text-xs font-bold text-[var(--wf-ink)] line-clamp-2 leading-snug">
                      {video.title}
                    </p>
                  </div>
                </div>

                <div className="px-3.5 pb-3 pt-1 flex items-center justify-between">
                  <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--wf-ink-subtle)]">
                    {isCurrent ? 'ACTIVE IN PLAYER' : 'CLICK TO PLAY'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
