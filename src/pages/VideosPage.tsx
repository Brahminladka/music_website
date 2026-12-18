import { PageHeader } from '../components/PageHeader';
import { YouTubeTheater } from '../components/YouTubeTheater';
import { useStudioContent } from '../context/StudioContentContext';
import { usePageSeo } from '../hooks/usePageSeo';

export function VideosPage() {
  const { content } = useStudioContent();

  usePageSeo({
    title: 'YouTube Video Theater | WAVEFORM PRODUCTION • @critterpurushofficial',
    description:
      'Watch all official lyric videos, guitar solos, acoustic covers, and remixes by Critter Purush directly on Waveform Production.',
  });

  return (
    <>
      <PageHeader
        eyebrow="03 / DIRECT VIDEO ARCHIVE"
        title="YOUTUBE VIDEO THEATER"
        subtitle="Watch every official lyric video, guitar solo, acoustic reprise, and remix from @critterpurushofficial directly on Waveform Production."
        badge={`${content.videos.length} VIDEOS ON SITE`}
      />
      <YouTubeTheater compactHeader />
    </>
  );
}
