import { PageHeader } from '../components/PageHeader';
import { ReleasesPlayer } from '../components/ReleasesPlayer';
import type { ReleaseTrack } from '../data/studioData';
import { usePageSeo } from '../hooks/usePageSeo';

interface ReleasesPageProps {
  readonly activeTrackId: string | null;
  readonly isPlaying: boolean;
  readonly progressRatio: Record<string, number>;
  readonly durations: Record<string, number>;
  readonly spectrum: readonly number[];
  readonly onToggleTrack: (track: ReleaseTrack) => void;
  readonly onSeekTrack: (track: ReleaseTrack, ratio: number) => void;
}

export function ReleasesPage({
  activeTrackId,
  isPlaying,
  progressRatio,
  durations,
  spectrum,
  onToggleTrack,
  onSeekTrack,
}: ReleasesPageProps) {
  usePageSeo({
    title: 'Originals & Audio Catalog | WAVEFORM PRODUCTION • Critter Purush',
    description:
      'Stream Shine & Glow, Naari, and Mera Humraaz produced at Waveform Production in Patna, Bihar on Spotify, YouTube Music, Apple Music, iTunes, and Amazon Music.',
  });
  return (
    <>
      <PageHeader
        eyebrow="02 / DISCOGRAPHY & MASTER REELS"
        title="RELEASES & AUDIO CATALOG"
        subtitle="Listen to full-length masters including Shine & Glow by Critter Purush ft. Sirf Yash, stream directly on Spotify, and audition studio mixing and mastering reels."
        badge="SPOTIFY & MASTER MP3"
      />
      <ReleasesPlayer
        activeTrackId={activeTrackId}
        isPlaying={isPlaying}
        progressRatio={progressRatio}
        durations={durations}
        spectrum={spectrum}
        onToggleTrack={onToggleTrack}
        onSeekTrack={onSeekTrack}
        compactHeader
      />
    </>
  );
}
