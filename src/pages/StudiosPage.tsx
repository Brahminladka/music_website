import { GearVault } from '../components/GearVault';
import { PageHeader } from '../components/PageHeader';
import { StudiosSection } from '../components/StudiosSection';
import type { StudioRoom } from '../data/studioData';
import { usePageSeo } from '../hooks/usePageSeo';

interface StudiosPageProps {
  readonly selectedRoomId: StudioRoom['id'];
  readonly onSelectRoom: (roomId: StudioRoom['id']) => void;
}

export function StudiosPage({ selectedRoomId, onSelectRoom }: StudiosPageProps) {
  usePageSeo({
    title: 'Studios & Outboard Gear Vault in Patna, Bihar | WAVEFORM PRODUCTION',
    description:
      'Explore Studio A, Vocal Suite B, Mastering Suite C, and Live Room rates in ₹ INR along with our outboard consoles, microphones, and instruments in Patna, Bihar.',
  });
  return (
    <>
      <PageHeader
        eyebrow="04 / ACOUSTIC ARCHITECTURE"
        title="STUDIOS & GEAR VAULT"
        subtitle="Four acoustically isolated suites engineered for critical tracking, analog summing, and mastering-grade listening—backed by our full outboard and microphone vault."
        badge="NC-15 • 78 DB STC"
      />
      <StudiosSection selectedRoomId={selectedRoomId} onSelectRoom={onSelectRoom} compactHeader />
      <GearVault />
    </>
  );
}
