import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import {
  ACADEMY_COURSES,
  ACADEMY_PILLARS,
  ENGINEERS,
  GEAR_VAULT,
  HERO_CONTENT,
  RELEASES,
  SERVICES,
  SOCIAL_LINKS,
  STUDIO_ROOMS,
  STUDIO_TELEMETRY,
  YOUTUBE_VIDEOS,
  type AcademyCourse,
  type AcademyEnrollment,
  type AcademyPillar,
  type BookingRequest,
  type CustomSection,
  type EngineerProfile,
  type GearItem,
  type HeroContent,
  type ReleaseTrack,
  type ServiceItem,
  type SocialLinksConfig,
  type StudioRoom,
  type StudioTelemetryConfig,
  type VaultCategory,
  type YouTubeVideo,
} from '../data/studioData';

export interface StudioSiteContent {
  readonly telemetry: StudioTelemetryConfig;
  readonly socials: SocialLinksConfig;
  readonly hero: HeroContent;
  readonly services: readonly ServiceItem[];
  readonly releases: readonly ReleaseTrack[];
  readonly videos: readonly YouTubeVideo[];
  readonly rooms: readonly StudioRoom[];
  readonly gearVault: Record<VaultCategory, readonly GearItem[]>;
  readonly engineers: readonly EngineerProfile[];
  readonly academyCourses: readonly AcademyCourse[];
  readonly academyPillars: readonly AcademyPillar[];
  readonly academyEnrollments: readonly AcademyEnrollment[];
  readonly customSections: readonly CustomSection[];
  readonly bookings: readonly BookingRequest[];
  readonly adminPasscode: string;
}

const STORAGE_KEY = 'waveform-studio-cms-v2';

const DEFAULT_CONTENT: StudioSiteContent = {
  telemetry: STUDIO_TELEMETRY,
  socials: SOCIAL_LINKS,
  hero: HERO_CONTENT,
  services: SERVICES,
  releases: RELEASES,
  videos: YOUTUBE_VIDEOS,
  rooms: STUDIO_ROOMS,
  gearVault: GEAR_VAULT,
  engineers: ENGINEERS,
  academyCourses: ACADEMY_COURSES,
  academyPillars: ACADEMY_PILLARS,
  academyEnrollments: [],
  customSections: [],
  bookings: [],
  adminPasscode: 'waveform2026',
};

function migrateReleases(
  savedReleases?: readonly ReleaseTrack[],
): readonly ReleaseTrack[] {
  if (!savedReleases) return RELEASES;
  return savedReleases.map((track) => {
    if (track.streamingLinks !== undefined) return track;
    const defaultMatch = RELEASES.find((d) => d.id === track.id);
    if (defaultMatch?.streamingLinks) {
      return { ...track, streamingLinks: defaultMatch.streamingLinks };
    }
    return {
      ...track,
      streamingLinks: track.spotifyUrl
        ? [{ id: `${track.id}-spotify`, platform: 'Spotify', url: track.spotifyUrl }]
        : [],
    };
  });
}

function loadInitialContent(): StudioSiteContent {
  if (typeof window === 'undefined') return DEFAULT_CONTENT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONTENT;
    const parsed = JSON.parse(raw) as Partial<StudioSiteContent>;
    return {
      ...DEFAULT_CONTENT,
      ...parsed,
      telemetry: { ...DEFAULT_CONTENT.telemetry, ...(parsed.telemetry ?? {}) },
      socials: { ...DEFAULT_CONTENT.socials, ...(parsed.socials ?? {}) },
      hero: { ...DEFAULT_CONTENT.hero, ...(parsed.hero ?? {}) },
      releases: migrateReleases(parsed.releases),
      gearVault: { ...DEFAULT_CONTENT.gearVault, ...(parsed.gearVault ?? {}) },
    };
  } catch {
    return DEFAULT_CONTENT;
  }
}

interface StudioContentContextValue {
  readonly content: StudioSiteContent;
  readonly updateTelemetry: (patch: Partial<StudioTelemetryConfig>) => void;
  readonly updateSocials: (patch: Partial<SocialLinksConfig>) => void;
  readonly updateHero: (patch: Partial<HeroContent>) => void;
  readonly setReleases: (next: readonly ReleaseTrack[]) => void;
  readonly setVideos: (next: readonly YouTubeVideo[]) => void;
  readonly setServices: (next: readonly ServiceItem[]) => void;
  readonly setRooms: (next: readonly StudioRoom[]) => void;
  readonly setEngineers: (next: readonly EngineerProfile[]) => void;
  readonly setGearCategory: (category: VaultCategory, items: readonly GearItem[]) => void;
  readonly setCustomSections: (next: readonly CustomSection[]) => void;
  readonly addBooking: (booking: Omit<BookingRequest, 'createdAt' | 'status'>) => void;
  readonly updateBookingStatus: (id: string, status: BookingRequest['status']) => void;
  readonly deleteBooking: (id: string) => void;
  readonly addAcademyEnrollment: (
    enrollment: Omit<AcademyEnrollment, 'createdAt' | 'status'>,
  ) => void;
  readonly updateEnrollmentStatus: (id: string, status: AcademyEnrollment['status']) => void;
  readonly deleteEnrollment: (id: string) => void;
  readonly updatePasscode: (nextCode: string) => void;
  readonly importContentJson: (rawJson: string) => boolean;
  readonly replaceAllContent: (next: StudioSiteContent) => void;
  readonly resetToDefaults: () => void;
}

const StudioContentContext = createContext<StudioContentContextValue | null>(null);

export function StudioContentProvider({ children }: { readonly children: ReactNode }) {
  const [content, setContent] = useState<StudioSiteContent>(loadInitialContent);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [content]);

  const updateTelemetry = useCallback((patch: Partial<StudioTelemetryConfig>) => {
    setContent((prev) => ({
      ...prev,
      telemetry: { ...prev.telemetry, ...patch },
    }));
  }, []);

  const updateSocials = useCallback((patch: Partial<SocialLinksConfig>) => {
    setContent((prev) => ({
      ...prev,
      socials: { ...prev.socials, ...patch },
    }));
  }, []);

  const updateHero = useCallback((patch: Partial<HeroContent>) => {
    setContent((prev) => ({
      ...prev,
      hero: { ...prev.hero, ...patch },
    }));
  }, []);

  const setReleases = useCallback((next: readonly ReleaseTrack[]) => {
    setContent((prev) => ({ ...prev, releases: next }));
  }, []);

  const setVideos = useCallback((next: readonly YouTubeVideo[]) => {
    setContent((prev) => ({ ...prev, videos: next }));
  }, []);

  const setServices = useCallback((next: readonly ServiceItem[]) => {
    setContent((prev) => ({ ...prev, services: next }));
  }, []);

  const setRooms = useCallback((next: readonly StudioRoom[]) => {
    setContent((prev) => ({ ...prev, rooms: next }));
  }, []);

  const setEngineers = useCallback((next: readonly EngineerProfile[]) => {
    setContent((prev) => ({ ...prev, engineers: next }));
  }, []);

  const setGearCategory = useCallback(
    (category: VaultCategory, items: readonly GearItem[]) => {
      setContent((prev) => ({
        ...prev,
        gearVault: { ...prev.gearVault, [category]: items },
      }));
    },
    [],
  );

  const setCustomSections = useCallback((next: readonly CustomSection[]) => {
    setContent((prev) => ({ ...prev, customSections: next }));
  }, []);

  const addBooking = useCallback(
    (booking: Omit<BookingRequest, 'createdAt' | 'status'>) => {
      const entry: BookingRequest = {
        ...booking,
        createdAt: new Date().toISOString(),
        status: 'Pending',
      };
      setContent((prev) => ({
        ...prev,
        bookings: [entry, ...prev.bookings],
      }));
    },
    [],
  );

  const updateBookingStatus = useCallback(
    (id: string, status: BookingRequest['status']) => {
      setContent((prev) => ({
        ...prev,
        bookings: prev.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
      }));
    },
    [],
  );

  const deleteBooking = useCallback((id: string) => {
    setContent((prev) => ({
      ...prev,
      bookings: prev.bookings.filter((b) => b.id !== id),
    }));
  }, []);

  const addAcademyEnrollment = useCallback(
    (enrollment: Omit<AcademyEnrollment, 'createdAt' | 'status'>) => {
      const entry: AcademyEnrollment = {
        ...enrollment,
        createdAt: new Date().toISOString(),
        status: 'Pending',
      };
      setContent((prev) => ({
        ...prev,
        academyEnrollments: [entry, ...prev.academyEnrollments],
      }));
    },
    [],
  );

  const updateEnrollmentStatus = useCallback(
    (id: string, status: AcademyEnrollment['status']) => {
      setContent((prev) => ({
        ...prev,
        academyEnrollments: prev.academyEnrollments.map((a) =>
          a.id === id ? { ...a, status } : a,
        ),
      }));
    },
    [],
  );

  const deleteEnrollment = useCallback((id: string) => {
    setContent((prev) => ({
      ...prev,
      academyEnrollments: prev.academyEnrollments.filter((a) => a.id !== id),
    }));
  }, []);

  const updatePasscode = useCallback((nextCode: string) => {
    if (!nextCode.trim()) return;
    setContent((prev) => ({ ...prev, adminPasscode: nextCode.trim() }));
  }, []);

  const importContentJson = useCallback((rawJson: string): boolean => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<StudioSiteContent>;
      if (!parsed || typeof parsed !== 'object') return false;
      setContent({
        ...DEFAULT_CONTENT,
        ...parsed,
        telemetry: { ...DEFAULT_CONTENT.telemetry, ...(parsed.telemetry ?? {}) },
        socials: { ...DEFAULT_CONTENT.socials, ...(parsed.socials ?? {}) },
        hero: { ...DEFAULT_CONTENT.hero, ...(parsed.hero ?? {}) },
        gearVault: { ...DEFAULT_CONTENT.gearVault, ...(parsed.gearVault ?? {}) },
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const replaceAllContent = useCallback((next: StudioSiteContent) => {
    setContent(next);
  }, []);

  const resetToDefaults = useCallback(() => {
    setContent(DEFAULT_CONTENT);
  }, []);

  return (
    <StudioContentContext.Provider
      value={{
        content,
        updateTelemetry,
        updateSocials,
        updateHero,
        setReleases,
        setVideos,
        setServices,
        setRooms,
        setEngineers,
        setGearCategory,
        setCustomSections,
        addBooking,
        updateBookingStatus,
        deleteBooking,
        addAcademyEnrollment,
        updateEnrollmentStatus,
        deleteEnrollment,
        updatePasscode,
        importContentJson,
        replaceAllContent,
        resetToDefaults,
      }}
    >
      {children}
    </StudioContentContext.Provider>
  );
}

export function useStudioContent(): StudioContentContextValue {
  const ctx = useContext(StudioContentContext);
  if (!ctx) {
    throw new Error('useStudioContent must be used inside StudioContentProvider');
  }
  return ctx;
}
