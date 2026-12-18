import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Check,
  Download,
  Eye,
  EyeOff,
  Lock,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Unlock,
  Upload,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { useStudioContent, type StudioSiteContent } from '../context/StudioContentContext';
import {
  formatInr,
  STREAMING_PLATFORM_PRESETS,
  type AcademyCourse,
  type CustomSection,
  type EngineerProfile,
  type GearItem,
  type ReleaseTrack,
  type ServiceItem,
  type StreamingLink,
  type StudioRoom,
  type VaultCategory,
  type VideoCategory,
  type YouTubeVideo,
} from '../data/studioData';
import { usePageSeo } from '../hooks/usePageSeo';

type AdminTab =
  | 'brand'
  | 'releases'
  | 'videos'
  | 'sections'
  | 'studio'
  | 'academy'
  | 'bookings';

type ModalState =
  | { kind: 'closed' }
  | { kind: 'confirm_save' }
  | { kind: 'saved_success'; summary: readonly string[] }
  | { kind: 'confirm_reset' };

const ADMIN_SESSION_KEY = 'waveform-admin-unlocked';

function extractYoutubeId(raw: string): string {
  const trimmed = raw.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match =
    trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/) ||
    trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/) ||
    trimmed.match(/\/shorts\/([a-zA-Z0-9_-]{11})/) ||
    trimmed.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : trimmed;
}

const INPUT_CLS =
  'w-full bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] text-[var(--wf-ink)] px-3.5 py-2 text-xs font-[var(--font-mono)] focus:border-[var(--wf-border-strong)] focus:outline-none';
const LABEL_CLS =
  'block font-[var(--font-mono)] text-[10px] tracking-[0.18em] uppercase text-[var(--wf-ink-subtle)] mb-1.5';

export function AdminPage() {
  usePageSeo({
    title: 'CritterPurush Studio Control | WAVEFORM PRODUCTION',
    description: 'Private studio content management portal for Waveform Production.',
    noIndex: true,
  });

  const {
    content,
    updateBookingStatus,
    deleteBooking,
    updateEnrollmentStatus,
    deleteEnrollment,
    importContentJson,
    replaceAllContent,
    resetToDefaults,
  } = useStudioContent();

  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
  });
  const [passInput, setPassInput] = useState('');
  const [authError, setAuthError] = useState(false);

  // Staged draft state for explicit Save + Website Confirmation Pop-up
  const [draft, setDraft] = useState<StudioSiteContent>(content);
  const [activeTab, setActiveTab] = useState<AdminTab>('brand');
  const [gearSubTab, setGearSubTab] = useState<VaultCategory>('consoles');
  const [modal, setModal] = useState<ModalState>({ kind: 'closed' });
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // New YouTube Video Quick Form
  const [newVidUrl, setNewVidUrl] = useState('');
  const [newVidTitle, setNewVidTitle] = useState('');
  const [newVidCat, setNewVidCat] = useState<Exclude<VideoCategory, 'All'>>('Originals');

  // New Custom Section Quick Form
  const [newSecEyebrow, setNewSecEyebrow] = useState('NEW SECTION');
  const [newSecTitle, setNewSecTitle] = useState('');
  const [newSecBody, setNewSecBody] = useState('');
  const [newSecSurface, setNewSecSurface] = useState<'dark' | 'silver'>('dark');
  const [newSecCtaLabel, setNewSecCtaLabel] = useState('');
  const [newSecCtaUrl, setNewSecCtaUrl] = useState('');
  const [newSecImageUrl, setNewSecImageUrl] = useState('');

  // Security & JSON Import
  const [nextPasscode, setNextPasscode] = useState('');
  const [importText, setImportText] = useState('');

  // Keep draft bookings & academy enrollments synced with live store
  useEffect(() => {
    setDraft((prev) => ({
      ...prev,
      bookings: content.bookings,
      academyEnrollments: content.academyEnrollments,
    }));
  }, [content.bookings, content.academyEnrollments]);

  // Escape closes any open confirmation modal
  useEffect(() => {
    if (modal.kind === 'closed') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModal({ kind: 'closed' });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal.kind]);

  const changedSections = useMemo(() => {
    const diffs: string[] = [];
    if (
      JSON.stringify(draft.telemetry) !== JSON.stringify(content.telemetry) ||
      JSON.stringify(draft.hero) !== JSON.stringify(content.hero) ||
      JSON.stringify(draft.socials) !== JSON.stringify(content.socials)
    ) {
      diffs.push('Brand, Hero & Links');
    }
    if (JSON.stringify(draft.releases) !== JSON.stringify(content.releases)) {
      diffs.push(`Originals & Streaming Links (${draft.releases.length})`);
    }
    if (JSON.stringify(draft.videos) !== JSON.stringify(content.videos)) {
      diffs.push(`YouTube Videos (${draft.videos.length})`);
    }
    if (JSON.stringify(draft.customSections) !== JSON.stringify(content.customSections)) {
      diffs.push(`Custom Sections (${draft.customSections.length})`);
    }
    if (
      JSON.stringify(draft.services) !== JSON.stringify(content.services) ||
      JSON.stringify(draft.rooms) !== JSON.stringify(content.rooms) ||
      JSON.stringify(draft.engineers) !== JSON.stringify(content.engineers) ||
      JSON.stringify(draft.gearVault) !== JSON.stringify(content.gearVault)
    ) {
      diffs.push('Services, Studios, Engineers & Gear');
    }
    if (
      JSON.stringify(draft.academyCourses) !== JSON.stringify(content.academyCourses) ||
      JSON.stringify(draft.academyPillars) !== JSON.stringify(content.academyPillars)
    ) {
      diffs.push(`Academy Courses (${draft.academyCourses.length})`);
    }
    if (draft.adminPasscode !== content.adminPasscode) {
      diffs.push('Portal Passcode');
    }
    return diffs;
  }, [content, draft]);

  const hasUnsavedChanges = changedSections.length > 0;

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (passInput.trim() === content.adminPasscode) {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      setUnlocked(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const handleLock = () => {
    window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setUnlocked(false);
    setPassInput('');
  };

  const handleConfirmPublish = () => {
    const summary = [...changedSections];
    replaceAllContent(draft);
    setModal({ kind: 'saved_success', summary });
  };

  const handleDiscardChanges = () => {
    setDraft(content);
    setStatusMessage('Unsaved draft changes discarded');
    window.setTimeout(() => setStatusMessage(null), 2500);
  };

  const handleConfirmReset = () => {
    resetToDefaults();
    setModal({ kind: 'closed' });
    setStatusMessage('Website reset to default studio configuration');
    window.setTimeout(() => setStatusMessage(null), 3000);
  };

  useEffect(() => {
    if (!hasUnsavedChanges) {
      setDraft(content);
    }
  }, [content, hasUnsavedChanges]);

  if (!unlocked) {
    return (
      <>
        <PageHeader
          eyebrow="STUDIO CONTROL CENTER"
          title="CRITTERPURUSH"
          subtitle="Manage studio branding, URLs, original tracks, streaming platforms, YouTube videos, custom homepage sections, studio rooms, gear vault, and incoming session bookings."
          badge="PROTECTED ACCESS"
        />
        <section className="bg-[var(--wf-bg)] py-20">
          <div className="max-w-md mx-auto px-6">
            <form
              onSubmit={handleUnlock}
              className="border border-[var(--wf-border-strong)] bg-[var(--wf-surface)] p-8 space-y-6"
            >
              <div className="flex items-center gap-3 border-b border-[var(--wf-border)] pb-4">
                <Lock className="w-5 h-5 text-[var(--wf-ink)]" />
                <div>
                  <h2 className="font-[var(--font-headline)] text-lg font-bold uppercase text-[var(--wf-ink)]">
                    CritterPurush Control Unlock
                  </h2>
                  <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--wf-ink-subtle)]">
                    Default Passcode: waveform2026
                  </p>
                </div>
              </div>

              <div>
                <label htmlFor="admin-passcode" className={LABEL_CLS}>
                  Passcode
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  value={passInput}
                  onChange={(e) => {
                    setPassInput(e.target.value);
                    setAuthError(false);
                  }}
                  placeholder="Enter studio passcode..."
                  required
                  className={INPUT_CLS}
                />
                {authError && (
                  <p className="font-[var(--font-mono)] text-[11px] text-[var(--wf-ink)] mt-2 border-l-2 border-[var(--wf-border-strong)] pl-2">
                    Incorrect passcode. Default is waveform2026.
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase tracking-[0.2em] hover:opacity-85 transition-opacity cursor-pointer"
              >
                Unlock CritterPurush Portal
              </button>
            </form>
          </div>
        </section>
      </>
    );
  }

  // Draft mutation helpers
  const patchTelemetry = (patch: Partial<StudioSiteContent['telemetry']>) => {
    setDraft((prev) => ({ ...prev, telemetry: { ...prev.telemetry, ...patch } }));
  };

  const patchSocials = (patch: Partial<StudioSiteContent['socials']>) => {
    setDraft((prev) => ({ ...prev, socials: { ...prev.socials, ...patch } }));
  };

  const patchHero = (patch: Partial<StudioSiteContent['hero']>) => {
    setDraft((prev) => ({ ...prev, hero: { ...prev.hero, ...patch } }));
  };

  const updateDraftRelease = (idx: number, patch: Partial<ReleaseTrack>) => {
    setDraft((prev) => ({
      ...prev,
      releases: prev.releases.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    }));
  };

  const handleAddRelease = () => {
    const newTrack: ReleaseTrack = {
      id: `track-${Date.now()}`,
      title: 'New Original Track',
      artist: 'Critter Purush',
      role: 'Original Single • Full Production',
      genre: 'Originals',
      bpm: 100,
      musicalKey: 'C MIN',
      durationSec: 210,
      durationLabel: '03:30',
      bars: [40, 68, 52, 84, 62, 94, 48, 76, 58, 88, 66, 44, 72, 54, 64, 38, 60, 78, 50, 34],
      signalChain: 'Waveform Production • Hybrid Mix & Master',
      synthPreset: 'hiphop',
      audioUrl: '',
      streamingLinks: [],
    };
    setDraft((prev) => ({ ...prev, releases: [newTrack, ...prev.releases] }));
  };

  const handleAddVideo = (e: FormEvent) => {
    e.preventDefault();
    const id = extractYoutubeId(newVidUrl);
    if (!id || !newVidTitle.trim()) return;
    const item: YouTubeVideo = {
      id,
      title: newVidTitle.trim(),
      category: newVidCat,
    };
    setDraft((prev) => ({ ...prev, videos: [item, ...prev.videos] }));
    setNewVidUrl('');
    setNewVidTitle('');
  };

  const handleAddCustomSection = (e: FormEvent) => {
    e.preventDefault();
    if (!newSecTitle.trim()) return;
    const section: CustomSection = {
      id: `sec-${Date.now()}`,
      eyebrow: newSecEyebrow.trim(),
      title: newSecTitle.trim(),
      body: newSecBody.trim(),
      surface: newSecSurface,
      ctaLabel: newSecCtaLabel.trim() || undefined,
      ctaUrl: newSecCtaUrl.trim() || undefined,
      imageUrl: newSecImageUrl.trim() || undefined,
      visible: true,
    };
    setDraft((prev) => ({ ...prev, customSections: [...prev.customSections, section] }));
    setNewSecTitle('');
    setNewSecBody('');
    setNewSecCtaLabel('');
    setNewSecCtaUrl('');
    setNewSecImageUrl('');
  };

  const moveCustomSection = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= draft.customSections.length) return;
    const copy = [...draft.customSections];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    setDraft((prev) => ({ ...prev, customSections: copy }));
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'waveform-production-site-config.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Configuration JSON downloaded');
    window.setTimeout(() => setStatusMessage(null), 2500);
  };

  const TABS: readonly { key: AdminTab; label: string }[] = [
    { key: 'brand', label: 'Brand, Hero & Links' },
    { key: 'releases', label: `Originals (${draft.releases.length})` },
    { key: 'videos', label: `YouTube (${draft.videos.length})` },
    { key: 'sections', label: `Custom Sections (${draft.customSections.length})` },
    { key: 'studio', label: 'Services, Studios & Gear' },
    { key: 'academy', label: `Academy (${draft.academyCourses.length})` },
    { key: 'bookings', label: `Bookings (${draft.bookings.length}) & Backup` },
  ];

  return (
    <>
      <PageHeader
        eyebrow="LIVE STUDIO CMS • EDIT THEN SAVE TO PUBLISH"
        title="CRITTERPURUSH STUDIO MANAGER"
        subtitle="Edit text, URLs, multi-platform streaming links, social channels, originals, YouTube videos, custom sections, services, rooms, and gear, then click Save Changes to publish across the entire website."
        badge={hasUnsavedChanges ? 'UNSAVED CHANGES' : 'ALL CHANGES PUBLISHED'}
      />

      <section className="bg-[var(--wf-bg)] py-12 md:py-16 pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 space-y-8">
          {/* Top Bar */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-[var(--wf-border)] pb-6">
            <div className="flex flex-wrap gap-2">
              {TABS.map((t) => {
                const active = activeTab === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setActiveTab(t.key)}
                    className={`px-3.5 py-2 font-[var(--font-mono)] text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-bold'
                        : 'border-[var(--wf-border)] bg-[var(--wf-surface)] text-[var(--wf-ink-muted)] hover:border-[var(--wf-border-strong)] hover:text-[var(--wf-ink)]'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {statusMessage && (
                <span className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-[var(--wf-ink)] border border-[var(--wf-border-strong)] px-3 py-1.5">
                  <Check className="w-3.5 h-3.5" />
                  <span>{statusMessage}</span>
                </span>
              )}

              {hasUnsavedChanges && (
                <button
                  type="button"
                  onClick={handleDiscardChanges}
                  className="px-3.5 py-2 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] cursor-pointer"
                >
                  Discard
                </button>
              )}

              <button
                type="button"
                disabled={!hasUnsavedChanges}
                onClick={() => setModal({ kind: 'confirm_save' })}
                className={`px-4 py-2 font-[var(--font-mono)] text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-2 border transition-all ${
                  hasUnsavedChanges
                    ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] cursor-pointer hover:opacity-85'
                    : 'border-[var(--wf-border)] bg-[var(--wf-surface)] text-[var(--wf-ink-subtle)] opacity-50 cursor-not-allowed'
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                <span>{hasUnsavedChanges ? 'Save Changes' : 'Saved'}</span>
              </button>

              <Link
                to="/"
                className="px-3.5 py-2 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-[var(--wf-ink)]"
              >
                View Site →
              </Link>
              <button
                type="button"
                onClick={handleLock}
                className="px-3.5 py-2 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Unlock className="w-3.5 h-3.5" />
                <span>Lock</span>
              </button>
            </div>
          </div>

          {/* TAB 1: BRAND, HERO & URLS */}
          {activeTab === 'brand' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-6 space-y-5">
                <h2 className="font-[var(--font-headline)] text-lg font-bold uppercase text-[var(--wf-ink)] border-b border-[var(--wf-border)] pb-3">
                  Brand &amp; Hero Copy
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={LABEL_CLS}>Brand Name</label>
                    <input
                      className={INPUT_CLS}
                      value={draft.telemetry.brand}
                      onChange={(e) => patchTelemetry({ brand: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Tagline</label>
                    <input
                      className={INPUT_CLS}
                      value={draft.telemetry.tagline}
                      onChange={(e) => patchTelemetry({ tagline: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className={LABEL_CLS}>Hero Headline</label>
                  <input
                    className={INPUT_CLS}
                    value={draft.hero.headline}
                    onChange={(e) => patchHero({ headline: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Hero Description</label>
                  <textarea
                    rows={3}
                    className={INPUT_CLS}
                    value={draft.hero.description}
                    onChange={(e) => patchHero({ description: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={LABEL_CLS}>Primary CTA Label</label>
                    <input
                      className={INPUT_CLS}
                      value={draft.hero.primaryCtaLabel}
                      onChange={(e) => patchHero({ primaryCtaLabel: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Primary CTA Route / URL</label>
                    <input
                      className={INPUT_CLS}
                      value={draft.hero.primaryCtaTo}
                      onChange={(e) => patchHero({ primaryCtaTo: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Secondary CTA Label</label>
                    <input
                      className={INPUT_CLS}
                      value={draft.hero.secondaryCtaLabel}
                      onChange={(e) => patchHero({ secondaryCtaLabel: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Secondary CTA Route / URL</label>
                    <input
                      className={INPUT_CLS}
                      value={draft.hero.secondaryCtaTo}
                      onChange={(e) => patchHero({ secondaryCtaTo: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[var(--wf-border)]">
                  <div>
                    <label className={LABEL_CLS}>Metric 1 Label</label>
                    <input
                      className={INPUT_CLS}
                      value={draft.hero.metric1Label}
                      onChange={(e) => patchHero({ metric1Label: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Metric 1 Value</label>
                    <input
                      className={INPUT_CLS}
                      value={draft.hero.metric1Value}
                      onChange={(e) => patchHero({ metric1Value: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Metric 2 Label</label>
                    <input
                      className={INPUT_CLS}
                      value={draft.hero.metric2Label}
                      onChange={(e) => patchHero({ metric2Label: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Metric 2 Value</label>
                    <input
                      className={INPUT_CLS}
                      value={draft.hero.metric2Value}
                      onChange={(e) => patchHero({ metric2Value: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-6 space-y-5">
                <h2 className="font-[var(--font-headline)] text-lg font-bold uppercase text-[var(--wf-ink)] border-b border-[var(--wf-border)] pb-3">
                  All Studio URLs, Socials &amp; Contact Email
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={LABEL_CLS}>Studio Contact Email</label>
                    <input
                      type="email"
                      className={INPUT_CLS}
                      value={draft.socials.email}
                      onChange={(e) => {
                        patchSocials({ email: e.target.value });
                        patchTelemetry({ email: e.target.value });
                      }}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Studio Phone / WhatsApp</label>
                    <input
                      className={INPUT_CLS}
                      value={draft.telemetry.phone}
                      onChange={(e) => patchTelemetry({ phone: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className={LABEL_CLS}>Studio Address (Patna, Bihar, India)</label>
                  <input
                    className={INPUT_CLS}
                    value={draft.telemetry.address}
                    onChange={(e) => patchTelemetry({ address: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Spotify Featured Track URL</label>
                  <input
                    className={INPUT_CLS}
                    value={draft.socials.spotifyTrack}
                    onChange={(e) => patchSocials({ spotifyTrack: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Spotify Embed Iframe URL</label>
                  <input
                    className={INPUT_CLS}
                    value={draft.socials.spotifyEmbed}
                    onChange={(e) => patchSocials({ spotifyEmbed: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>YouTube Channel URL</label>
                  <input
                    className={INPUT_CLS}
                    value={draft.socials.youtubeChannel}
                    onChange={(e) => patchSocials({ youtubeChannel: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>YouTube Uploads Playlist ID (for Play All Queue)</label>
                  <input
                    className={INPUT_CLS}
                    value={draft.socials.youtubePlaylistId}
                    onChange={(e) => patchSocials({ youtubePlaylistId: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Instagram Studio URL (@waveform.production)</label>
                  <input
                    className={INPUT_CLS}
                    value={draft.socials.instagramStudio}
                    onChange={(e) => patchSocials({ instagramStudio: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLS}>Instagram Artist URL (@critterpurushofficial)</label>
                  <input
                    className={INPUT_CLS}
                    value={draft.socials.instagramArtist}
                    onChange={(e) => patchSocials({ instagramArtist: e.target.value })}
                  />
                </div>

                {/* Extra Studio / Platform Links (YT Music, JioSaavn, Apple Music, etc.) */}
                <div className="pt-4 border-t border-[var(--wf-border)] space-y-3">
                  <div className="flex items-center justify-between">
                    <label className={LABEL_CLS}>Extra Platform / Social Links (Footer)</label>
                    <button
                      type="button"
                      onClick={() => {
                        const next: StreamingLink[] = [
                          ...(draft.socials.extraLinks ?? []),
                          {
                            id: `extra-${Date.now()}`,
                            platform: 'YouTube Music',
                            url: '',
                          },
                        ];
                        patchSocials({ extraLinks: next });
                      }}
                      className="px-2.5 py-1 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-[10px] font-bold uppercase cursor-pointer"
                    >
                      + Add Extra Link
                    </button>
                  </div>
                  {(draft.socials.extraLinks ?? []).map((extra, eIdx) => (
                    <div key={extra.id} className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-4">
                        <input
                          list="platform-presets"
                          className={INPUT_CLS}
                          value={extra.platform}
                          placeholder="Platform"
                          onChange={(e) => {
                            const next = (draft.socials.extraLinks ?? []).map((item, i) =>
                              i === eIdx ? { ...item, platform: e.target.value } : item,
                            );
                            patchSocials({ extraLinks: next });
                          }}
                        />
                      </div>
                      <div className="col-span-7">
                        <input
                          className={INPUT_CLS}
                          value={extra.url}
                          placeholder="https://..."
                          onChange={(e) => {
                            const next = (draft.socials.extraLinks ?? []).map((item, i) =>
                              i === eIdx ? { ...item, url: e.target.value } : item,
                            );
                            patchSocials({ extraLinks: next });
                          }}
                        />
                      </div>
                      <div className="col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            const next = (draft.socials.extraLinks ?? []).filter(
                              (_, i) => i !== eIdx,
                            );
                            patchSocials({ extraLinks: next });
                          }}
                          className="p-2 border border-[var(--wf-border)] cursor-pointer"
                          aria-label="Remove extra link"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ORIGINALS / TRACKS */}
          {activeTab === 'releases' && (
            <div className="space-y-6">
              <datalist id="platform-presets">
                {STREAMING_PLATFORM_PRESETS.map((p) => (
                  <option key={p} value={p} />
                ))}
              </datalist>
              <div className="flex items-center justify-between">
                <h2 className="font-[var(--font-headline)] text-xl font-bold uppercase text-[var(--wf-ink)]">
                  Manage Originals &amp; Streaming Links
                </h2>
                <button
                  type="button"
                  onClick={handleAddRelease}
                  className="px-4 py-2.5 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Original</span>
                </button>
              </div>

              <div className="space-y-5">
                {draft.releases.map((track, idx) => (
                  <div
                    key={track.id}
                    className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-[var(--wf-border)] pb-3">
                      <span className="font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-ink)] font-bold">
                        TRACK 0{idx + 1} • {track.title}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            releases: prev.releases.filter((t) => t.id !== track.id),
                          }))
                        }
                        className="px-2.5 py-1 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] font-[var(--font-mono)] text-[10px] uppercase inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className={LABEL_CLS}>Track Title</label>
                        <input
                          className={INPUT_CLS}
                          value={track.title}
                          onChange={(e) => updateDraftRelease(idx, { title: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLS}>Artist / Featuring</label>
                        <input
                          className={INPUT_CLS}
                          value={track.artist}
                          onChange={(e) => updateDraftRelease(idx, { artist: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLS}>Role / Credits</label>
                        <input
                          className={INPUT_CLS}
                          value={track.role}
                          onChange={(e) => updateDraftRelease(idx, { role: e.target.value })}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className={LABEL_CLS}>BPM</label>
                          <input
                            type="number"
                            className={INPUT_CLS}
                            value={track.bpm}
                            onChange={(e) =>
                              updateDraftRelease(idx, { bpm: Number(e.target.value) || 100 })
                            }
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLS}>Key</label>
                          <input
                            className={INPUT_CLS}
                            value={track.musicalKey}
                            onChange={(e) =>
                              updateDraftRelease(idx, { musicalKey: e.target.value })
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className={LABEL_CLS}>Audio File URL (/audio/... or https://...)</label>
                        <input
                          className={INPUT_CLS}
                          value={track.audioUrl ?? ''}
                          placeholder="/audio/shine-and-glow.mp3"
                          onChange={(e) =>
                            updateDraftRelease(idx, { audioUrl: e.target.value || undefined })
                          }
                        />
                      </div>
                      <div>
                        <label className={LABEL_CLS}>Signal Chain / Notes</label>
                        <input
                          className={INPUT_CLS}
                          value={track.signalChain}
                          onChange={(e) =>
                            updateDraftRelease(idx, { signalChain: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    {/* Multi-Platform Streaming Links Manager */}
                    <div className="pt-4 border-t border-[var(--wf-border)] space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={LABEL_CLS}>
                          Streaming Platforms (YT Music, Spotify, Apple Music, iTunes, JioSaavn, Amazon Music, Extra)
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const currentLinks = track.streamingLinks ?? [];
                            const nextLinks: StreamingLink[] = [
                              ...currentLinks,
                              {
                                id: `${track.id}-link-${Date.now()}`,
                                platform: 'JioSaavn',
                                url: '',
                              },
                            ];
                            updateDraftRelease(idx, { streamingLinks: nextLinks });
                          }}
                          className="px-3 py-1.5 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Add Platform Link</span>
                        </button>
                      </div>

                      {(track.streamingLinks ?? []).length === 0 ? (
                        <p className="font-[var(--font-mono)] text-[11px] text-[var(--wf-ink-subtle)]">
                          No streaming links yet. Click &ldquo;+ Add Platform Link&rdquo; to attach Spotify, YouTube Music, iTunes, JioSaavn, Amazon Music, or custom URLs.
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {(track.streamingLinks ?? []).map((link, lIdx) => (
                            <div key={link.id} className="grid grid-cols-12 gap-2 items-center">
                              <div className="col-span-4 sm:col-span-3">
                                <input
                                  list="platform-presets"
                                  className={INPUT_CLS}
                                  value={link.platform}
                                  placeholder="Platform name"
                                  onChange={(e) => {
                                    const nextLinks = (track.streamingLinks ?? []).map((item, i) =>
                                      i === lIdx ? { ...item, platform: e.target.value } : item,
                                    );
                                    updateDraftRelease(idx, { streamingLinks: nextLinks });
                                  }}
                                />
                              </div>
                              <div className="col-span-7 sm:col-span-8">
                                <input
                                  className={INPUT_CLS}
                                  value={link.url}
                                  placeholder="https://..."
                                  onChange={(e) => {
                                    const nextLinks = (track.streamingLinks ?? []).map((item, i) =>
                                      i === lIdx ? { ...item, url: e.target.value } : item,
                                    );
                                    updateDraftRelease(idx, { streamingLinks: nextLinks });
                                  }}
                                />
                              </div>
                              <div className="col-span-1 flex justify-end">
                                <button
                                  type="button"
                                  onClick={() => {
                                    const nextLinks = (track.streamingLinks ?? []).filter(
                                      (_, i) => i !== lIdx,
                                    );
                                    updateDraftRelease(idx, { streamingLinks: nextLinks });
                                  }}
                                  aria-label="Remove streaming link"
                                  className="p-2 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: YOUTUBE VIDEOS */}
          {activeTab === 'videos' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddVideo}
                className="border border-[var(--wf-border-strong)] bg-[var(--wf-surface)] p-6 space-y-4"
              >
                <h2 className="font-[var(--font-headline)] text-lg font-bold uppercase text-[var(--wf-ink)]">
                  + Add New YouTube Video
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  <div className="md:col-span-4">
                    <label className={LABEL_CLS}>YouTube URL or 11-Char Video ID</label>
                    <input
                      required
                      className={INPUT_CLS}
                      value={newVidUrl}
                      onChange={(e) => setNewVidUrl(e.target.value)}
                      placeholder="https://youtube.com/watch?v=... or ID"
                    />
                  </div>
                  <div className="md:col-span-4">
                    <label className={LABEL_CLS}>Video Title</label>
                    <input
                      required
                      className={INPUT_CLS}
                      value={newVidTitle}
                      onChange={(e) => setNewVidTitle(e.target.value)}
                      placeholder="Song / Cover Title"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className={LABEL_CLS}>Category</label>
                    <select
                      className={INPUT_CLS}
                      value={newVidCat}
                      onChange={(e) =>
                        setNewVidCat(e.target.value as Exclude<VideoCategory, 'All'>)
                      }
                    >
                      <option value="Originals">Originals</option>
                      <option value="Guitar Solos">Guitar Solos</option>
                      <option value="Covers">Covers</option>
                      <option value="Remixes">Remixes</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Add Video
                    </button>
                  </div>
                </div>
              </form>

              <div className="border border-[var(--wf-border)] bg-[var(--wf-surface)] divide-y divide-[var(--wf-border)] max-h-[560px] overflow-y-auto">
                {draft.videos.map((v, idx) => (
                  <div
                    key={`${v.id}-${idx}`}
                    className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
                  >
                    <div className="md:col-span-2">
                      <input
                        className={INPUT_CLS}
                        value={v.id}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            videos: prev.videos.map((item, i) =>
                              i === idx ? { ...item, id: extractYoutubeId(e.target.value) } : item,
                            ),
                          }))
                        }
                      />
                    </div>
                    <div className="md:col-span-6">
                      <input
                        className={INPUT_CLS}
                        value={v.title}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            videos: prev.videos.map((item, i) =>
                              i === idx ? { ...item, title: e.target.value } : item,
                            ),
                          }))
                        }
                      />
                    </div>
                    <div className="md:col-span-2">
                      <select
                        className={INPUT_CLS}
                        value={v.category}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            videos: prev.videos.map((item, i) =>
                              i === idx
                                ? {
                                    ...item,
                                    category: e.target.value as Exclude<VideoCategory, 'All'>,
                                  }
                                : item,
                            ),
                          }))
                        }
                      >
                        <option value="Originals">Originals</option>
                        <option value="Guitar Solos">Guitar Solos</option>
                        <option value="Covers">Covers</option>
                        <option value="Remixes">Remixes</option>
                      </select>
                    </div>
                    <div className="md:col-span-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            videos: prev.videos.filter((_, i) => i !== idx),
                          }))
                        }
                        className="px-3 py-2 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] font-[var(--font-mono)] text-[10px] uppercase text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: CUSTOM SECTIONS BUILDER */}
          {activeTab === 'sections' && (
            <div className="space-y-8">
              <form
                onSubmit={handleAddCustomSection}
                className="border border-[var(--wf-border-strong)] bg-[var(--wf-surface)] p-6 space-y-4"
              >
                <h2 className="font-[var(--font-headline)] text-lg font-bold uppercase text-[var(--wf-ink)]">
                  + Create New Homepage Section
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className={LABEL_CLS}>Section Eyebrow</label>
                    <input
                      className={INPUT_CLS}
                      value={newSecEyebrow}
                      onChange={(e) => setNewSecEyebrow(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Section Title *</label>
                    <input
                      required
                      className={INPUT_CLS}
                      value={newSecTitle}
                      onChange={(e) => setNewSecTitle(e.target.value)}
                      placeholder="e.g. UPCOMING LIVE TOUR / MERCH"
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Surface Polarity</label>
                    <select
                      className={INPUT_CLS}
                      value={newSecSurface}
                      onChange={(e) => setNewSecSurface(e.target.value as 'dark' | 'silver')}
                    >
                      <option value="dark">Obsidian Dark Surface</option>
                      <option value="silver">Studio Silver Contrast Surface</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLS}>Section Body Content</label>
                  <textarea
                    rows={3}
                    className={INPUT_CLS}
                    value={newSecBody}
                    onChange={(e) => setNewSecBody(e.target.value)}
                    placeholder="Write announcements, label roster updates, upcoming drops, or studio packages..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className={LABEL_CLS}>CTA Button Label (Optional)</label>
                    <input
                      className={INPUT_CLS}
                      value={newSecCtaLabel}
                      onChange={(e) => setNewSecCtaLabel(e.target.value)}
                      placeholder="e.g. Listen Now"
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>CTA Link / Route (Optional)</label>
                    <input
                      className={INPUT_CLS}
                      value={newSecCtaUrl}
                      onChange={(e) => setNewSecCtaUrl(e.target.value)}
                      placeholder="/releases or https://..."
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLS}>Image URL (Optional)</label>
                    <input
                      className={INPUT_CLS}
                      value={newSecImageUrl}
                      onChange={(e) => setNewSecImageUrl(e.target.value)}
                      placeholder="/images/live-room.jpg"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Add Section to Draft
                </button>
              </form>

              {draft.customSections.length === 0 ? (
                <div className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-8 text-center font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-ink-subtle)]">
                  No custom sections created yet. Use the form above to add any new section to your homepage.
                </div>
              ) : (
                <div className="space-y-4">
                  {draft.customSections.map((sec, idx) => (
                    <div
                      key={sec.id}
                      className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--wf-border)] pb-3">
                        <span className="font-[var(--font-mono)] text-xs font-bold uppercase text-[var(--wf-ink)]">
                          {sec.title} ({sec.surface.toUpperCase()})
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => moveCustomSection(idx, -1)}
                            aria-label="Move section up"
                            className="p-1.5 border border-[var(--wf-border)] cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveCustomSection(idx, 1)}
                            aria-label="Move section down"
                            className="p-1.5 border border-[var(--wf-border)] cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                customSections: prev.customSections.map((s) =>
                                  s.id === sec.id ? { ...s, visible: !s.visible } : s,
                                ),
                              }))
                            }
                            className="px-2.5 py-1 border border-[var(--wf-border)] font-[var(--font-mono)] text-[10px] uppercase inline-flex items-center gap-1 cursor-pointer"
                          >
                            {sec.visible ? (
                              <>
                                <Eye className="w-3.5 h-3.5" />
                                <span>Visible</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="w-3.5 h-3.5" />
                                <span>Hidden</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                customSections: prev.customSections.filter((s) => s.id !== sec.id),
                              }))
                            }
                            className="px-2.5 py-1 border border-[var(--wf-border)] font-[var(--font-mono)] text-[10px] uppercase inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className={LABEL_CLS}>Eyebrow</label>
                          <input
                            className={INPUT_CLS}
                            value={sec.eyebrow}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                customSections: prev.customSections.map((s) =>
                                  s.id === sec.id ? { ...s, eyebrow: e.target.value } : s,
                                ),
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLS}>Title</label>
                          <input
                            className={INPUT_CLS}
                            value={sec.title}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                customSections: prev.customSections.map((s) =>
                                  s.id === sec.id ? { ...s, title: e.target.value } : s,
                                ),
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLS}>Surface</label>
                          <select
                            className={INPUT_CLS}
                            value={sec.surface}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                customSections: prev.customSections.map((s) =>
                                  s.id === sec.id
                                    ? { ...s, surface: e.target.value as 'dark' | 'silver' }
                                    : s,
                                ),
                              }))
                            }
                          >
                            <option value="dark">Obsidian Dark</option>
                            <option value="silver">Studio Silver</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className={LABEL_CLS}>Body</label>
                        <textarea
                          rows={2}
                          className={INPUT_CLS}
                          value={sec.body}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              customSections: prev.customSections.map((s) =>
                                s.id === sec.id ? { ...s, body: e.target.value } : s,
                              ),
                            }))
                          }
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className={LABEL_CLS}>CTA Label</label>
                          <input
                            className={INPUT_CLS}
                            value={sec.ctaLabel ?? ''}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                customSections: prev.customSections.map((s) =>
                                  s.id === sec.id ? { ...s, ctaLabel: e.target.value } : s,
                                ),
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLS}>CTA URL / Route</label>
                          <input
                            className={INPUT_CLS}
                            value={sec.ctaUrl ?? ''}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                customSections: prev.customSections.map((s) =>
                                  s.id === sec.id ? { ...s, ctaUrl: e.target.value } : s,
                                ),
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLS}>Image URL</label>
                          <input
                            className={INPUT_CLS}
                            value={sec.imageUrl ?? ''}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                customSections: prev.customSections.map((s) =>
                                  s.id === sec.id ? { ...s, imageUrl: e.target.value } : s,
                                ),
                              }))
                            }
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: SERVICES, STUDIOS, ENGINEERS & GEAR */}
          {activeTab === 'studio' && (
            <div className="space-y-10">
              {/* Services */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-[var(--font-headline)] text-xl font-bold uppercase text-[var(--wf-ink)]">
                    Production Services
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      const next: ServiceItem = {
                        number: `0${draft.services.length + 1}`,
                        title: 'New Production Service',
                        description: 'Custom studio production service.',
                        spec: 'CUSTOM',
                        deliverables: ['Full multi-track stem delivery'],
                      };
                      setDraft((prev) => ({ ...prev, services: [...prev.services, next] }));
                    }}
                    className="px-3.5 py-2 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-[11px] font-bold uppercase cursor-pointer"
                  >
                    + Add Service
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {draft.services.map((srv, idx) => (
                    <div
                      key={`${srv.number}-${idx}`}
                      className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-5 space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-[var(--font-mono)] text-xs font-bold">
                          SERVICE {srv.number}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              services: prev.services.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          className={INPUT_CLS}
                          value={srv.title}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              services: prev.services.map((s, i) =>
                                i === idx ? { ...s, title: e.target.value } : s,
                              ),
                            }))
                          }
                        />
                        <input
                          className={INPUT_CLS}
                          value={srv.spec}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              services: prev.services.map((s, i) =>
                                i === idx ? { ...s, spec: e.target.value } : s,
                              ),
                            }))
                          }
                        />
                      </div>
                      <textarea
                        rows={2}
                        className={INPUT_CLS}
                        value={srv.description}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            services: prev.services.map((s, i) =>
                              i === idx ? { ...s, description: e.target.value } : s,
                            ),
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Studio Rooms */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-[var(--font-headline)] text-xl font-bold uppercase text-[var(--wf-ink)]">
                    Studio Rooms &amp; Rates
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      const room: StudioRoom = {
                        id: `Studio ${draft.rooms.length + 1}`,
                        number: `ROOM 0${draft.rooms.length + 1}`,
                        name: 'New Studio Suite',
                        subtitle: 'Isolated tracking & mixing suite',
                        image: '/images/control-room-a.jpg',
                        dimensions: "20' × 15' × 11'",
                        areaSqFt: '300 SQ FT',
                        console: 'Hybrid Analog Setup',
                        monitoring: 'Reference Studio Monitors',
                        conversion: '96kHz / 24-bit',
                        hourlyRate: 1500,
                        dayRate: 12000,
                        highlights: ['Isolated acoustic treatment'],
                      };
                      setDraft((prev) => ({ ...prev, rooms: [...prev.rooms, room] }));
                    }}
                    className="px-3.5 py-2 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-[11px] font-bold uppercase cursor-pointer"
                  >
                    + Add Room
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {draft.rooms.map((room, idx) => (
                    <div
                      key={`${room.id}-${idx}`}
                      className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-5 space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-[var(--font-mono)] text-xs font-bold">{room.id}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              rooms: prev.rooms.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <input
                        className={INPUT_CLS}
                        value={room.name}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            rooms: prev.rooms.map((r, i) =>
                              i === idx ? { ...r, name: e.target.value } : r,
                            ),
                          }))
                        }
                      />
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={LABEL_CLS}>Hourly Rate (₹ INR)</label>
                          <input
                            type="number"
                            className={INPUT_CLS}
                            value={room.hourlyRate}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                rooms: prev.rooms.map((r, i) =>
                                  i === idx ? { ...r, hourlyRate: Number(e.target.value) } : r,
                                ),
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLS}>10-Hr Day Rate (₹ INR)</label>
                          <input
                            type="number"
                            className={INPUT_CLS}
                            value={room.dayRate}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                rooms: prev.rooms.map((r, i) =>
                                  i === idx ? { ...r, dayRate: Number(e.target.value) } : r,
                                ),
                              }))
                            }
                          />
                        </div>
                      </div>
                      <input
                        className={INPUT_CLS}
                        value={room.console}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            rooms: prev.rooms.map((r, i) =>
                              i === idx ? { ...r, console: e.target.value } : r,
                            ),
                          }))
                        }
                      />
                      <input
                        className={INPUT_CLS}
                        value={room.image}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            rooms: prev.rooms.map((r, i) =>
                              i === idx ? { ...r, image: e.target.value } : r,
                            ),
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineers */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-[var(--font-headline)] text-xl font-bold uppercase text-[var(--wf-ink)]">
                    Producers &amp; Engineers
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      const eng: EngineerProfile = {
                        name: 'New Engineer',
                        role: 'Producer / Mix Engineer',
                        credits: 'Waveform Production Roster',
                        specialty: 'Tracking, Mixing & Production',
                        chain: 'Neve 1073 → SSL Bus',
                      };
                      setDraft((prev) => ({ ...prev, engineers: [...prev.engineers, eng] }));
                    }}
                    className="px-3.5 py-2 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-[11px] font-bold uppercase cursor-pointer"
                  >
                    + Add Engineer
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {draft.engineers.map((eng, idx) => (
                    <div
                      key={`${eng.name}-${idx}`}
                      className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-5 space-y-2.5"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-[var(--font-mono)] text-[10px]">ENG 0{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              engineers: prev.engineers.filter((_, i) => i !== idx),
                            }))
                          }
                          className="cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        className={INPUT_CLS}
                        value={eng.name}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            engineers: prev.engineers.map((x, i) =>
                              i === idx ? { ...x, name: e.target.value } : x,
                            ),
                          }))
                        }
                      />
                      <input
                        className={INPUT_CLS}
                        value={eng.role}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            engineers: prev.engineers.map((x, i) =>
                              i === idx ? { ...x, role: e.target.value } : x,
                            ),
                          }))
                        }
                      />
                      <input
                        className={INPUT_CLS}
                        value={eng.credits}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            engineers: prev.engineers.map((x, i) =>
                              i === idx ? { ...x, credits: e.target.value } : x,
                            ),
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Gear Vault */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="font-[var(--font-headline)] text-xl font-bold uppercase text-[var(--wf-ink)]">
                    Outboard &amp; Gear Vault
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {(['consoles', 'microphones', 'dynamics', 'instruments'] as const).map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setGearSubTab(cat)}
                          className={`px-3 py-1.5 font-[var(--font-mono)] text-[10px] uppercase border cursor-pointer ${
                            gearSubTab === cat
                              ? 'bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] border-[var(--wf-border-strong)] font-bold'
                              : 'border-[var(--wf-border)] text-[var(--wf-ink-muted)]'
                          }`}
                        >
                          {cat}
                        </button>
                      ),
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        const newItem: GearItem = {
                          model: 'New Studio Hardware',
                          type: 'Outboard Unit',
                          format: 'Stereo',
                          notes: 'Added via CritterPurush Portal',
                        };
                        setDraft((prev) => ({
                          ...prev,
                          gearVault: {
                            ...prev.gearVault,
                            [gearSubTab]: [...prev.gearVault[gearSubTab], newItem],
                          },
                        }));
                      }}
                      className="px-3 py-1.5 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-[10px] font-bold uppercase cursor-pointer"
                    >
                      + Add Gear
                    </button>
                  </div>
                </div>
                <div className="border border-[var(--wf-border)] bg-[var(--wf-surface)] divide-y divide-[var(--wf-border)]">
                  {draft.gearVault[gearSubTab].map((item, idx) => (
                    <div
                      key={`${item.model}-${idx}`}
                      className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
                    >
                      <div className="md:col-span-3">
                        <input
                          className={INPUT_CLS}
                          value={item.model}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              gearVault: {
                                ...prev.gearVault,
                                [gearSubTab]: prev.gearVault[gearSubTab].map((g, i) =>
                                  i === idx ? { ...g, model: e.target.value } : g,
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div className="md:col-span-2">
                        <input
                          className={INPUT_CLS}
                          value={item.type}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              gearVault: {
                                ...prev.gearVault,
                                [gearSubTab]: prev.gearVault[gearSubTab].map((g, i) =>
                                  i === idx ? { ...g, type: e.target.value } : g,
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div className="md:col-span-2">
                        <input
                          className={INPUT_CLS}
                          value={item.format}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              gearVault: {
                                ...prev.gearVault,
                                [gearSubTab]: prev.gearVault[gearSubTab].map((g, i) =>
                                  i === idx ? { ...g, format: e.target.value } : g,
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div className="md:col-span-4">
                        <input
                          className={INPUT_CLS}
                          value={item.notes}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              gearVault: {
                                ...prev.gearVault,
                                [gearSubTab]: prev.gearVault[gearSubTab].map((g, i) =>
                                  i === idx ? { ...g, notes: e.target.value } : g,
                                ),
                              },
                            }))
                          }
                        />
                      </div>
                      <div className="md:col-span-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              gearVault: {
                                ...prev.gearVault,
                                [gearSubTab]: prev.gearVault[gearSubTab].filter((_, i) => i !== idx),
                              },
                            }))
                          }
                          className="p-2 border border-[var(--wf-border)] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: ACADEMY COURSES & ADMISSIONS */}
          {activeTab === 'academy' && (
            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-[var(--font-headline)] text-xl font-bold uppercase text-[var(--wf-ink)]">
                    Academy Courses &amp; Fees (₹ INR)
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      const next: AcademyCourse = {
                        id: `course-${Date.now()}`,
                        code: `WFA-${draft.academyCourses.length + 1}01`,
                        title: 'New Academy Course',
                        level: 'Beginner',
                        duration: '8 Weeks',
                        mode: 'Offline Patna Studio',
                        feeInr: 15000,
                        summary: 'Hands-on studio training module.',
                        modules: ['Module 1: Fundamentals', 'Module 2: Studio Project'],
                        tools: 'Studio Console & DAW',
                      };
                      setDraft((prev) => ({
                        ...prev,
                        academyCourses: [...prev.academyCourses, next],
                      }));
                    }}
                    className="px-4 py-2 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase cursor-pointer"
                  >
                    + Add Course
                  </button>
                </div>

                <div className="space-y-4">
                  {draft.academyCourses.map((course, cIdx) => (
                    <div
                      key={course.id}
                      className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-6 space-y-4"
                    >
                      <div className="flex justify-between items-center border-b border-[var(--wf-border)] pb-3">
                        <span className="font-[var(--font-mono)] text-xs font-bold uppercase">
                          {course.code} • {course.title}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              academyCourses: prev.academyCourses.filter((_, i) => i !== cIdx),
                            }))
                          }
                          className="px-2.5 py-1 border border-[var(--wf-border)] font-[var(--font-mono)] text-[10px] uppercase inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-2">
                          <label className={LABEL_CLS}>Course Title</label>
                          <input
                            className={INPUT_CLS}
                            value={course.title}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                academyCourses: prev.academyCourses.map((c, i) =>
                                  i === cIdx ? { ...c, title: e.target.value } : c,
                                ),
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLS}>Duration</label>
                          <input
                            className={INPUT_CLS}
                            value={course.duration}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                academyCourses: prev.academyCourses.map((c, i) =>
                                  i === cIdx ? { ...c, duration: e.target.value } : c,
                                ),
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLS}>Fee (₹ INR)</label>
                          <input
                            type="number"
                            className={INPUT_CLS}
                            value={course.feeInr}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                academyCourses: prev.academyCourses.map((c, i) =>
                                  i === cIdx ? { ...c, feeInr: Number(e.target.value) || 0 } : c,
                                ),
                              }))
                            }
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className={LABEL_CLS}>Level</label>
                          <select
                            className={INPUT_CLS}
                            value={course.level}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                academyCourses: prev.academyCourses.map((c, i) =>
                                  i === cIdx
                                    ? { ...c, level: e.target.value as AcademyCourse['level'] }
                                    : c,
                                ),
                              }))
                            }
                          >
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Pro">Pro</option>
                            <option value="All Levels">All Levels</option>
                          </select>
                        </div>
                        <div>
                          <label className={LABEL_CLS}>Campus / Mode</label>
                          <input
                            className={INPUT_CLS}
                            value={course.mode}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                academyCourses: prev.academyCourses.map((c, i) =>
                                  i === cIdx ? { ...c, mode: e.target.value } : c,
                                ),
                              }))
                            }
                          />
                        </div>
                        <div>
                          <label className={LABEL_CLS}>Tools &amp; Hardware</label>
                          <input
                            className={INPUT_CLS}
                            value={course.tools}
                            onChange={(e) =>
                              setDraft((prev) => ({
                                ...prev,
                                academyCourses: prev.academyCourses.map((c, i) =>
                                  i === cIdx ? { ...c, tools: e.target.value } : c,
                                ),
                              }))
                            }
                          />
                        </div>
                      </div>

                      <div>
                        <label className={LABEL_CLS}>Summary</label>
                        <textarea
                          rows={2}
                          className={INPUT_CLS}
                          value={course.summary}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              academyCourses: prev.academyCourses.map((c, i) =>
                                i === cIdx ? { ...c, summary: e.target.value } : c,
                              ),
                            }))
                          }
                        />
                      </div>

                      <div>
                        <label className={LABEL_CLS}>Syllabus Modules (one per line)</label>
                        <textarea
                          rows={3}
                          className={INPUT_CLS}
                          value={course.modules.join('\n')}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              academyCourses: prev.academyCourses.map((c, i) =>
                                i === cIdx
                                  ? {
                                      ...c,
                                      modules: e.target.value
                                        .split('\n')
                                        .map((line) => line.trim())
                                        .filter(Boolean),
                                    }
                                  : c,
                              ),
                            }))
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Academy Student Applications */}
              <div className="space-y-4">
                <h2 className="font-[var(--font-headline)] text-xl font-bold uppercase text-[var(--wf-ink)]">
                  Academy Student Applications ({content.academyEnrollments.length})
                </h2>
                {content.academyEnrollments.length === 0 ? (
                  <div className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-8 text-center font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-ink-subtle)]">
                    No academy applications yet. Submissions from /academy appear here automatically.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {content.academyEnrollments.map((app) => (
                      <div
                        key={app.id}
                        className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <span className="font-[var(--font-mono)] text-xs font-bold">
                              {app.id} • {app.studentName}
                            </span>
                            <span className="font-[var(--font-mono)] text-[10px] uppercase px-2 py-0.5 border border-[var(--wf-border-strong)]">
                              {app.status}
                            </span>
                          </div>
                          <p className="font-[var(--font-mono)] text-xs text-[var(--wf-ink-muted)]">
                            {app.courseTitle} ({formatInr(app.courseFeeInr)}) • {app.batchType} •{' '}
                            {app.studentPhone} • {app.studentEmail}
                          </p>
                          {app.goals && (
                            <p className="text-xs text-[var(--wf-ink-subtle)]">{app.goals}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            className={INPUT_CLS}
                            value={app.status}
                            onChange={(e) =>
                              updateEnrollmentStatus(
                                app.id,
                                e.target.value as 'Pending' | 'Admitted' | 'Archived',
                              )
                            }
                          >
                            <option value="Pending">Pending</option>
                            <option value="Admitted">Admitted</option>
                            <option value="Archived">Archived</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => deleteEnrollment(app.id)}
                            className="p-2 border border-[var(--wf-border)] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: BOOKINGS & BACKUP */}
          {activeTab === 'bookings' && (
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="font-[var(--font-headline)] text-xl font-bold uppercase text-[var(--wf-ink)]">
                  Studio Session Requests ({content.bookings.length})
                </h2>
                {content.bookings.length === 0 ? (
                  <div className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-8 text-center font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-ink-subtle)]">
                    No booking requests submitted yet. Requests made on /book appear here automatically.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {content.bookings.map((b) => (
                      <div
                        key={b.id}
                        className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <span className="font-[var(--font-mono)] text-xs font-bold text-[var(--wf-ink)]">
                              {b.id} • {b.artistName}
                            </span>
                            <span className="font-[var(--font-mono)] text-[10px] uppercase px-2 py-0.5 border border-[var(--wf-border-strong)]">
                              {b.status}
                            </span>
                          </div>
                          <p className="font-[var(--font-mono)] text-xs text-[var(--wf-ink-muted)]">
                            {b.roomId} • {b.serviceType} • {b.sessionDate} ({b.durationHours} hrs) •{' '}
                            {formatInr(b.estimatedTotal)} • {b.artistEmail}
                          </p>
                          {b.projectNotes && (
                            <p className="text-xs text-[var(--wf-ink-subtle)]">{b.projectNotes}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            className={INPUT_CLS}
                            value={b.status}
                            onChange={(e) =>
                              updateBookingStatus(
                                b.id,
                                e.target.value as 'Pending' | 'Confirmed' | 'Archived',
                              )
                            }
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Archived">Archived</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => deleteBooking(b.id)}
                            className="p-2 border border-[var(--wf-border)] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Security & JSON Backup */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-6 space-y-4">
                  <h3 className="font-[var(--font-headline)] text-base font-bold uppercase text-[var(--wf-ink)]">
                    CritterPurush Passcode &amp; Reset
                  </h3>
                  <div className="flex gap-3">
                    <input
                      type="password"
                      className={INPUT_CLS}
                      value={nextPasscode}
                      onChange={(e) => setNextPasscode(e.target.value)}
                      placeholder="New passcode (save changes to apply)..."
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!nextPasscode.trim()) return;
                        setDraft((prev) => ({ ...prev, adminPasscode: nextPasscode.trim() }));
                        setNextPasscode('');
                        setModal({ kind: 'confirm_save' });
                      }}
                      className="px-4 py-2 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase shrink-0 cursor-pointer"
                    >
                      Stage
                    </button>
                  </div>
                  <div className="pt-3 border-t border-[var(--wf-border)] flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="px-4 py-2 border border-[var(--wf-border-strong)] font-[var(--font-mono)] text-xs uppercase inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export JSON Backup</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setModal({ kind: 'confirm_reset' })}
                      className="px-4 py-2 border border-[var(--wf-border)] font-[var(--font-mono)] text-xs uppercase inline-flex items-center gap-2 cursor-pointer text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset All to Defaults</span>
                    </button>
                  </div>
                </div>

                <div className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-6 space-y-4">
                  <h3 className="font-[var(--font-headline)] text-base font-bold uppercase text-[var(--wf-ink)]">
                    Import Site Config JSON
                  </h3>
                  <textarea
                    rows={4}
                    className={INPUT_CLS}
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                    placeholder="Paste exported JSON configuration here..."
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const ok = importContentJson(importText);
                      setStatusMessage(
                        ok ? 'Configuration imported & published' : 'Invalid JSON format',
                      );
                      window.setTimeout(() => setStatusMessage(null), 3000);
                    }}
                    className="px-4 py-2 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Import Configuration</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Save Footer inside every tab */}
          <div className="pt-6 border-t border-[var(--wf-border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink-muted)]">
              {hasUnsavedChanges
                ? `PENDING UPDATES: ${changedSections.join(' • ')}`
                : 'ALL CHANGES ARE SAVED & LIVE ACROSS THE WEBSITE'}
            </p>
            <div className="flex items-center gap-3">
              {hasUnsavedChanges && (
                <button
                  type="button"
                  onClick={handleDiscardChanges}
                  className="px-4 py-3 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink)] cursor-pointer"
                >
                  Discard Draft
                </button>
              )}
              <button
                type="button"
                disabled={!hasUnsavedChanges}
                onClick={() => setModal({ kind: 'confirm_save' })}
                className={`px-6 py-3 font-[var(--font-mono)] text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center gap-2 border ${
                  hasUnsavedChanges
                    ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] cursor-pointer hover:opacity-85'
                    : 'border-[var(--wf-border)] bg-[var(--wf-surface)] text-[var(--wf-ink-subtle)] opacity-50 cursor-not-allowed'
                }`}
              >
                <Save className="w-4 h-4" />
                <span>Save Website Changes</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Floating Unsaved Bar */}
      {hasUnsavedChanges && modal.kind === 'closed' && (
        <div className="fixed bottom-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-auto md:min-w-[540px] z-40 border border-[var(--wf-border-strong)] bg-[var(--wf-bg-deep)]/95 backdrop-blur-md px-5 py-3.5 shadow-2xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[var(--wf-ink)] animate-pulse" />
            <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-[var(--wf-ink)]">
              {changedSections.length} Section{changedSections.length > 1 ? 's' : ''} Modified
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDiscardChanges}
              className="px-3.5 py-2 border border-[var(--wf-border)] font-[var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] cursor-pointer"
            >
              Discard
            </button>
            <button
              type="button"
              onClick={() => setModal({ kind: 'confirm_save' })}
              className="px-4 py-2 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>
      )}

      {/* FULL-WEBSITE MONOCHROME CONFIRMATION POP-UP MODAL */}
      {modal.kind !== 'closed' && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setModal({ kind: 'closed' })}
        >
          <div
            className="w-full max-w-lg border border-[var(--wf-border-strong)] bg-[var(--wf-bg-deep)] p-7 md:p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {modal.kind === 'confirm_save' && (
              <>
                <div className="flex items-start justify-between gap-4 border-b border-[var(--wf-border)] pb-4">
                  <div>
                    <span className="font-[var(--font-mono)] text-[10px] tracking-[0.22em] uppercase text-[var(--wf-ink-subtle)] block">
                      CRITTERPURUSH • PUBLISH CONFIRMATION
                    </span>
                    <h2 className="font-[var(--font-headline)] text-xl md:text-2xl font-extrabold uppercase text-[var(--wf-ink)] mt-1">
                      Confirm Website Save
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModal({ kind: 'closed' })}
                    aria-label="Close confirmation dialog"
                    className="p-1.5 border border-[var(--wf-border)] text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-[var(--wf-ink-muted)] leading-relaxed">
                    You are about to publish your updates across the live **Waveform Production** website. Review the modified areas below:
                  </p>
                  <ul className="border border-[var(--wf-border)] bg-[var(--wf-surface)] divide-y divide-[var(--wf-border)]">
                    {changedSections.map((item) => (
                      <li
                        key={item}
                        className="px-4 py-2.5 font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink)] flex items-center gap-2.5"
                      >
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModal({ kind: 'closed' })}
                    className="px-5 py-3 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmPublish}
                    className="px-6 py-3 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 cursor-pointer hover:opacity-85"
                  >
                    <Save className="w-4 h-4" />
                    <span>Confirm &amp; Save to Website</span>
                  </button>
                </div>
              </>
            )}

            {modal.kind === 'saved_success' && (
              <>
                <div className="flex items-start justify-between gap-4 border-b border-[var(--wf-border)] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="font-[var(--font-mono)] text-[10px] tracking-[0.22em] uppercase text-[var(--wf-ink-subtle)] block">
                        PUBLISH COMPLETE
                      </span>
                      <h2 className="font-[var(--font-headline)] text-xl md:text-2xl font-extrabold uppercase text-[var(--wf-ink)]">
                        Website Updated
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModal({ kind: 'closed' })}
                    aria-label="Close success dialog"
                    className="p-1.5 border border-[var(--wf-border)] text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3">
                  <p className="text-sm text-[var(--wf-ink-muted)] leading-relaxed">
                    Your updates have been saved and published live across all pages of **Waveform Production**:
                  </p>
                  <ul className="border border-[var(--wf-border)] bg-[var(--wf-surface)] divide-y divide-[var(--wf-border)]">
                    {modal.summary.map((item) => (
                      <li
                        key={item}
                        className="px-4 py-2 font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink)]"
                      >
                        ✓ {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModal({ kind: 'closed' })}
                    className="px-5 py-3 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink)] cursor-pointer"
                  >
                    Continue Editing
                  </button>
                  <Link
                    to="/"
                    onClick={() => setModal({ kind: 'closed' })}
                    className="px-6 py-3 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase tracking-[0.18em] text-center hover:opacity-85"
                  >
                    View Live Website →
                  </Link>
                </div>
              </>
            )}

            {modal.kind === 'confirm_reset' && (
              <>
                <div className="flex items-start justify-between gap-4 border-b border-[var(--wf-border)] pb-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-6 h-6 text-[var(--wf-ink)] shrink-0" />
                    <div>
                      <span className="font-[var(--font-mono)] text-[10px] tracking-[0.22em] uppercase text-[var(--wf-ink-subtle)] block">
                        RESET CONFIRMATION
                      </span>
                      <h2 className="font-[var(--font-headline)] text-xl font-extrabold uppercase text-[var(--wf-ink)]">
                        Reset All Studio Content?
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setModal({ kind: 'closed' })}
                    aria-label="Close reset dialog"
                    className="p-1.5 border border-[var(--wf-border)] text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-[var(--wf-ink-muted)] leading-relaxed">
                  This restores all brand text, URLs, originals, videos, custom sections, studio rooms, gear vault items, and passcode back to default settings.
                </p>

                <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModal({ kind: 'closed' })}
                    className="px-5 py-3 border border-[var(--wf-border)] hover:border-[var(--wf-border-strong)] font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="px-6 py-3 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase tracking-[0.18em] cursor-pointer hover:opacity-85"
                  >
                    Confirm Reset
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
