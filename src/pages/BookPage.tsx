import { ExternalLink, Instagram, Mail, MapPin, Music2, Phone, Youtube } from 'lucide-react';
import { BookingConfigurator } from '../components/BookingConfigurator';
import { PageHeader } from '../components/PageHeader';
import { useStudioContent } from '../context/StudioContentContext';
import type { StudioRoom } from '../data/studioData';
import { usePageSeo } from '../hooks/usePageSeo';

interface BookPageProps {
  readonly selectedRoomId: StudioRoom['id'];
  readonly onSelectRoom: (roomId: StudioRoom['id']) => void;
}

export function BookPage({ selectedRoomId, onSelectRoom }: BookPageProps) {
  const { content } = useStudioContent();

  usePageSeo({
    title: 'Book Recording Studio in Patna, Bihar | WAVEFORM PRODUCTION',
    description:
      'Book recording, mixing, mastering, or full music production sessions in ₹ INR at Waveform Production in Patna, Bihar, India.',
  });
  return (
    <>
      <PageHeader
        eyebrow="05 / SESSION RESERVATION"
        title="BOOK STUDIO TIME"
        subtitle="Configure your room, production service, duration, and engineer requirements for an instant estimate, or connect directly with Critter Purush and Waveform Production."
        badge="24/7 LOCKOUTS OPEN"
      />

      <BookingConfigurator selectedRoomId={selectedRoomId} onSelectRoom={onSelectRoom} compactHeader />

      {/* Direct Channels Grid */}
      <section className="bg-[var(--wf-bg)] border-t border-[var(--wf-border)] py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.22em] text-[var(--wf-ink-subtle)] mb-6">
            DIRECT STUDIO CHANNELS
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href={`mailto:${content.socials.email}`}
              className="border border-[var(--wf-border)] bg-[var(--wf-surface)] hover:border-[var(--wf-border-strong)] p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <Mail className="w-5 h-5 text-[var(--wf-ink)]" />
              <div>
                <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--wf-ink-subtle)] block">
                  Email Inquiries
                </span>
                <span className="font-[var(--font-headline)] text-sm font-bold text-[var(--wf-ink)] break-all">
                  {content.socials.email}
                </span>
                <span className="font-[var(--font-mono)] text-[10px] text-[var(--wf-ink-muted)] inline-flex items-center gap-1.5 mt-1.5">
                  <Phone className="w-3 h-3" />
                  <span>{content.telemetry.phone}</span>
                </span>
                <span className="font-[var(--font-mono)] text-[10px] text-[var(--wf-ink-subtle)] inline-flex items-center gap-1.5 mt-1">
                  <MapPin className="w-3 h-3" />
                  <span>{content.telemetry.address}</span>
                </span>
              </div>
            </a>

            <a
              href={content.socials.instagramStudio}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[var(--wf-border)] bg-[var(--wf-surface)] hover:border-[var(--wf-border-strong)] p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="flex items-center justify-between">
                <Instagram className="w-5 h-5 text-[var(--wf-ink)]" />
                <ExternalLink className="w-3.5 h-3.5 text-[var(--wf-ink-subtle)]" />
              </div>
              <div>
                <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--wf-ink-subtle)] block">
                  Studio Instagram
                </span>
                <span className="font-[var(--font-headline)] text-sm font-bold text-[var(--wf-ink)]">
                  @waveform.production
                </span>
              </div>
            </a>

            <a
              href={content.socials.instagramArtist}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[var(--wf-border)] bg-[var(--wf-surface)] hover:border-[var(--wf-border-strong)] p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="flex items-center justify-between">
                <Instagram className="w-5 h-5 text-[var(--wf-ink)]" />
                <ExternalLink className="w-3.5 h-3.5 text-[var(--wf-ink-subtle)]" />
              </div>
              <div>
                <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--wf-ink-subtle)] block">
                  Artist Instagram
                </span>
                <span className="font-[var(--font-headline)] text-sm font-bold text-[var(--wf-ink)]">
                  @critterpurushofficial
                </span>
              </div>
            </a>

            <div className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-5 flex flex-col justify-between gap-4">
              <div className="flex items-center gap-3">
                <Youtube className="w-5 h-5 text-[var(--wf-ink)]" />
                <Music2 className="w-5 h-5 text-[var(--wf-ink)]" />
              </div>
              <div className="flex flex-col gap-1.5">
                <a
                  href={content.socials.youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink)] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>YouTube Channel</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={content.socials.spotifyTrack}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] inline-flex items-center gap-1.5"
                >
                  <span>Spotify Release</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
