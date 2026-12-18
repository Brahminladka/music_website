export interface ServiceItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly spec: string;
  readonly deliverables: readonly string[];
}

export type TrackGenre = 'All' | 'Originals';

export interface StreamingLink {
  readonly id: string;
  readonly platform: string;
  readonly url: string;
}

export interface ReleaseTrack {
  readonly id: string;
  readonly title: string;
  readonly artist: string;
  readonly role: string;
  readonly genre: Exclude<TrackGenre, 'All'>;
  readonly bpm: number;
  readonly musicalKey: string;
  readonly durationSec: number;
  readonly durationLabel: string;
  readonly bars: readonly number[];
  readonly signalChain: string;
  readonly synthPreset: 'electronic' | 'hiphop' | 'cinematic' | 'pop';
  readonly audioUrl?: string;
  readonly spotifyUrl?: string;
  readonly streamingLinks?: readonly StreamingLink[];
  readonly youtubeId?: string;
  readonly featured?: boolean;
}

export type VideoCategory = 'All' | 'Originals' | 'Guitar Solos' | 'Covers' | 'Remixes';

export interface YouTubeVideo {
  readonly id: string;
  readonly title: string;
  readonly category: Exclude<VideoCategory, 'All'>;
}

export interface HeroContent {
  readonly headline: string;
  readonly description: string;
  readonly primaryCtaLabel: string;
  readonly primaryCtaTo: string;
  readonly secondaryCtaLabel: string;
  readonly secondaryCtaTo: string;
  readonly metric1Label: string;
  readonly metric1Value: string;
  readonly metric2Label: string;
  readonly metric2Value: string;
  readonly metric3Label: string;
  readonly metric3Value: string;
  readonly metric4Label: string;
  readonly metric4Value: string;
}

export interface CustomSection {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly body: string;
  readonly surface: 'dark' | 'silver';
  readonly ctaLabel?: string;
  readonly ctaUrl?: string;
  readonly imageUrl?: string;
  readonly visible: boolean;
}

export interface BookingRequest {
  readonly id: string;
  readonly roomId: string;
  readonly serviceType: string;
  readonly sessionDate: string;
  readonly durationHours: number;
  readonly includeEngineer: boolean;
  readonly estimatedTotal: number;
  readonly artistName: string;
  readonly artistEmail: string;
  readonly projectNotes: string;
  readonly createdAt: string;
  readonly status: 'Pending' | 'Confirmed' | 'Archived';
}

export interface SocialLinksConfig {
  readonly email: string;
  readonly spotifyTrack: string;
  readonly spotifyEmbed: string;
  readonly youtubeChannel: string;
  readonly youtubeChannelId: string;
  readonly youtubePlaylistId: string;
  readonly instagramArtist: string;
  readonly instagramStudio: string;
  readonly extraLinks?: readonly StreamingLink[];
}

export interface StudioTelemetryConfig {
  readonly brand: string;
  readonly tagline: string;
  readonly specs: string;
  readonly address: string;
  readonly phone: string;
  readonly email: string;
  readonly hours: string;
}

export const ENGINEER_HOURLY_RATE = 750;

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export interface StudioRoom {
  readonly id: string;
  readonly number: string;
  readonly name: string;
  readonly subtitle: string;
  readonly image: string;
  readonly dimensions: string;
  readonly areaSqFt: string;
  readonly console: string;
  readonly monitoring: string;
  readonly conversion: string;
  readonly hourlyRate: number;
  readonly dayRate: number;
  readonly highlights: readonly string[];
}

export type VaultCategory = 'consoles' | 'microphones' | 'dynamics' | 'instruments';

export interface GearItem {
  readonly model: string;
  readonly type: string;
  readonly format: string;
  readonly notes: string;
}

export interface EngineerProfile {
  readonly name: string;
  readonly role: string;
  readonly credits: string;
  readonly specialty: string;
  readonly chain: string;
}

export interface AcademyCourse {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly level: 'Beginner' | 'Intermediate' | 'Pro' | 'All Levels';
  readonly duration: string;
  readonly mode: string;
  readonly feeInr: number;
  readonly summary: string;
  readonly modules: readonly string[];
  readonly tools: string;
}

export interface AcademyPillar {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly tag: string;
}

export interface AcademyEnrollment {
  readonly id: string;
  readonly courseId: string;
  readonly courseTitle: string;
  readonly courseFeeInr: number;
  readonly batchType: string;
  readonly studentName: string;
  readonly studentEmail: string;
  readonly studentPhone: string;
  readonly goals: string;
  readonly createdAt: string;
  readonly status: 'Pending' | 'Admitted' | 'Archived';
}

export const SOCIAL_LINKS: SocialLinksConfig = {
  email: 'critterpurush@gmail.com',
  spotifyTrack:
    'https://open.spotify.com/track/21ii6JCUvpTIkjlX2N5TzT?si=3b986886a7f941ce',
  spotifyEmbed:
    'https://open.spotify.com/embed/track/21ii6JCUvpTIkjlX2N5TzT?theme=0',
  youtubeChannel:
    'https://youtube.com/@critterpurushofficial?si=ZB9I5SJRs-H0M8BO',
  youtubeChannelId: 'UCOYffWmMZbDsre3eX4zfqyg',
  youtubePlaylistId: 'UUOYffWmMZbDsre3eX4zfqyg',
  instagramArtist:
    'https://www.instagram.com/critterpurushofficial?lqvp=MXZ6MjdqbnpwMWx2ZQ==',
  instagramStudio:
    'https://www.instagram.com/waveform.production?hvrq=M251emN0ZW9ib3o=',
  extraLinks: [],
};

export const HERO_CONTENT: HeroContent = {
  headline: 'It All Starts With a Waveform',
  description:
    'An independent music production house, recording studio, and creative label based in Patna, Bihar, India by Critter Purush. Engineered for uncompromising sonic clarity, analog warmth, and end-to-end hit creation.',
  primaryCtaLabel: 'Book Studio Time',
  primaryCtaTo: '/book',
  secondaryCtaLabel: 'Listen to Reels',
  secondaryCtaTo: '/releases',
  metric1Label: 'Studio Location',
  metric1Value: 'Patna, Bihar, IN',
  metric2Label: 'Console Flagship',
  metric2Value: 'SSL 4048 G+ • Neve',
  metric3Label: 'Master Clock',
  metric3Value: '10MHz Rubidium',
  metric4Label: 'Facility Status',
  metric4Value: '24/7 Lockout Open',
};

export const STUDIO_TELEMETRY: StudioTelemetryConfig = {
  brand: 'WAVEFORM PRODUCTION',
  tagline: 'SHAPING SOUNDS, CRAFTING HITS',
  specs: '96KHZ / 24-BIT ANALOG-HYBRID • DOLBY ATMOS • MASTERING',
  address: 'Patna, Bihar 800001, India',
  phone: '+91 93049 71034',
  email: SOCIAL_LINKS.email,
  hours: '24/7 LOCKOUT & SESSION ACCESS',
};

export const SERVICES: readonly ServiceItem[] = [
  {
    number: '01',
    title: 'Music Production & Arrangement',
    description:
      'Full-scale instrumental composition, modular synthesis, live guitar/rhythm tracking, and structural arrangement tailored to your artistic vision.',
    spec: 'ANALOG + HYBRID',
    deliverables: [
      'Custom beat & instrumentation build',
      'Live guitar solos & session arrangement',
      'Vocal production & harmony layering',
    ],
  },
  {
    number: '02',
    title: 'Tracking & Vocal Recording',
    description:
      'Acoustically isolated live room and vocal suite featuring vintage Neumann, Telefunken, and discrete Neve/API signal chains.',
    spec: '96KHZ / 24-BIT',
    deliverables: [
      'Multi-track band & drum tracking',
      'Precision vocal comping & tuning',
      'Zero-latency personal cue mixes',
    ],
  },
  {
    number: '03',
    title: 'Mixing & Stem Mastering',
    description:
      'Surgical stereo and Dolby Atmos 7.1.4 mixing through outboard SSL dynamics, 2-inch tape saturation, and calibrated mastering converters.',
    spec: 'DOLBY ATMOS',
    deliverables: [
      'Analog console summing & stem print',
      'Streaming, vinyl & club master deliverables',
      'DDP, ISRC embedding & Atmos ADM BWF',
    ],
  },
  {
    number: '04',
    title: 'Sound Design & Scoring',
    description:
      'Bespoke foley, electro-acoustic synthesis, and original scoring engineered for cinema, luxury campaigns, and digital releases.',
    spec: 'CUSTOM FOLEY',
    deliverables: [
      'Picture-locked original film scoring',
      'Sonic branding & mnemonic suites',
      '5.1 / Atmos theatrical stems',
    ],
  },
];

export const STREAMING_PLATFORM_PRESETS = [
  'Spotify',
  'YouTube Music',
  'Apple Music',
  'iTunes',
  'JioSaavn',
  'Amazon Music',
  'SoundCloud',
  'Bandcamp',
] as const;

export const RELEASES: readonly ReleaseTrack[] = [
  {
    id: 'shine-and-glow',
    title: 'Shine & Glow',
    artist: 'Critter Purush ft. Sirf Yash',
    role: 'Original Single (2025) • Full Production',
    genre: 'Originals',
    bpm: 94,
    musicalKey: 'C# MIN',
    durationSec: 250,
    durationLabel: '04:10',
    bars: [38, 66, 82, 54, 94, 72, 48, 86, 64, 98, 76, 52, 88, 62, 74, 44, 68, 84, 58, 40],
    signalChain: 'Critter Purush Production • Mixed & Mastered by Aitoreya Mukherjee',
    synthPreset: 'hiphop',
    audioUrl: '/audio/shine-and-glow.mp3',
    spotifyUrl: 'https://open.spotify.com/track/21ii6JCUvpTIkjlX2N5TzT?si=3b986886a7f941ce',
    streamingLinks: [
      {
        id: 'sg-spotify',
        platform: 'Spotify',
        url: 'https://open.spotify.com/track/21ii6JCUvpTIkjlX2N5TzT?si=3b986886a7f941ce',
      },
      {
        id: 'sg-ytm',
        platform: 'YouTube Music',
        url: 'https://music.youtube.com/watch?v=ddN3LitpzwQ&si=iDlxtMZrAK7YUt6F&drli=1',
      },
      {
        id: 'sg-apple',
        platform: 'Apple Music',
        url: 'https://music.apple.com/album/1809628371',
      },
      {
        id: 'sg-itunes',
        platform: 'iTunes',
        url: 'https://itunes.apple.com/album/id1809628371?ls=1&app=itunes',
      },
      {
        id: 'sg-amazon',
        platform: 'Amazon Music',
        url: 'https://music.amazon.com/albums/B0F5NXGDQ8?marketplaceId=A3K6Y4MI8GDYMT&musicTerritory=IN&ref=dm_sh_jjCwN3LZsCKxHucVhGMg5yx3V',
      },
    ],
    youtubeId: 'POKCMQKRuOI',
    featured: true,
  },
  {
    id: 'naari',
    title: 'Naari',
    artist: 'SAZA The Band ft. Critter Purush',
    role: 'Original Single (2021) • Composition & Arrangement',
    genre: 'Originals',
    bpm: 102,
    musicalKey: 'E MIN',
    durationSec: 265,
    durationLabel: '04:25',
    bars: [34, 58, 76, 92, 64, 84, 52, 78, 96, 68, 46, 82, 70, 56, 88, 62, 48, 74, 54, 36],
    signalChain: 'SAZA The Band • Composed & Featured by Critter Purush',
    synthPreset: 'pop',
    audioUrl: '/audio/naari.mp3',
    spotifyUrl: 'https://open.spotify.com/album/0zdBCCixm2rlOkOZfsdmP5',
    streamingLinks: [
      {
        id: 'naari-spotify',
        platform: 'Spotify',
        url: 'https://open.spotify.com/album/0zdBCCixm2rlOkOZfsdmP5',
      },
      {
        id: 'naari-ytm',
        platform: 'YouTube Music',
        url: 'https://music.youtube.com/watch?v=IZeZD8zsU9k&si=PJHhWz89i7-_zwfw&drli=1',
      },
    ],
  },
  {
    id: 'mera-humraaz',
    title: 'Mera Humraaz',
    artist: 'Critter Purush ft. Rooh',
    role: 'Original Hip-Hop Single (2023) • Production & Vocals',
    genre: 'Originals',
    bpm: 88,
    musicalKey: 'A MIN',
    durationSec: 290,
    durationLabel: '04:50',
    bars: [42, 74, 56, 88, 68, 96, 54, 72, 84, 48, 78, 62, 90, 58, 70, 44, 66, 80, 52, 38],
    signalChain: 'Critter Purush ft. Rooh • Vocal Production & Hybrid Mix',
    synthPreset: 'hiphop',
    audioUrl: '/audio/mera-humraaz.mp3',
    streamingLinks: [],
  },
];

export const YOUTUBE_VIDEOS: readonly YouTubeVideo[] = [
  { id: 'POKCMQKRuOI', title: 'Critter Purush - SHINE & GLOW ft. Sirf Yash [Lyric Video]', category: 'Originals' },
  { id: 'Y3lPwlS9sx0', title: 'I met her in a dream... then wrote this (#ShineAndGlow Lo-Fi)', category: 'Originals' },
  { id: 'KPW6PnfcLQ8', title: 'She was just a dream... until this song (#ShineAndGlow)', category: 'Originals' },
  { id: '_iPQKx8xpMI', title: 'Jab Tak EDM Remix | Cover | Critter Purush | Amaal Mallik', category: 'Remixes' },
  { id: 'rk6w0z2m5Go', title: 'That Legendary Race Guitar Riff! (Part 1: Intro)', category: 'Guitar Solos' },
  { id: 'NBO-KsoZsS0', title: 'Kabhi Jo Badal Barse - Guitar Intro', category: 'Guitar Solos' },
  { id: 'WzYqkoaQfdo', title: 'Khuda Jaane - Iconic Guitar Solo Cover | KK & Shilpa Rao', category: 'Guitar Solos' },
  { id: 't2Mo1NR8WNE', title: 'Milne Hai Mujhse Aayi - Aashiqui 2 | Guitar Solo Cover', category: 'Guitar Solos' },
  { id: '8yTLA6hazwI', title: 'Bekhayali Guitar Intro Cover | Kabir Singh', category: 'Guitar Solos' },
  { id: 'RGCQuC_qxj4', title: 'Na Tum Jano Na Hum – Guitar Solo Cover | Lucky Ali', category: 'Guitar Solos' },
  { id: 'KsM5hc7qP30', title: 'Neele Neele Ambar Par - Guitar Solo Cover', category: 'Guitar Solos' },
  { id: 'LQxTzeAtIGo', title: 'Aaoge Tum Kabhi - Guitar Solo Part-2 (The Local Train)', category: 'Guitar Solos' },
  { id: 'GYexlWoqNZY', title: 'Aaoge Tum Kabhi - Guitar Solo Part-1 (The Local Train)', category: 'Guitar Solos' },
  { id: 'JvLfeOfrcSw', title: 'Choo Lo - The Local Train | Guitar Solo Cover', category: 'Guitar Solos' },
  { id: 'bVftWENlq0c', title: 'Humnava | Cover | Critter Purush | Papon | Mithoon', category: 'Covers' },
  { id: 'rzMoKT-7LfI', title: 'Maand | Cover | Critter Purush | Swaraj Kumar | Bayaan', category: 'Covers' },
  { id: 'vncpqcgyo_g', title: 'Koi Aur Le Gaya Hai | Cover | Akbar Wasif | Swaraj Kumar', category: 'Covers' },
  { id: 'Z1JJHm0oin8', title: 'Jeena Jeena x Kuch Is Tarah | Mashup Cover | Critter Purush', category: 'Covers' },
  { id: 'd28VMk9SMkI', title: 'Banjaara | Cover Song | Critter Purush | Ek Villain', category: 'Covers' },
  { id: 'osmuJGd3BtI', title: 'Muskuraane | Short Cover | Critter Purush | Arijit Singh', category: 'Covers' },
  { id: 'Ks7I22CiY9w', title: 'Tu Hi Aashiqui | Cover Song | Critter Purush', category: 'Covers' },
  { id: 'HxEZcmF6WL8', title: 'Guzarish | Cover Song | Ghajini | Critter Purush', category: 'Covers' },
  { id: 'IUNFhqgO4uw', title: 'Saudebaazi (Encore) | Acoustic Cover | Critter Purush', category: 'Covers' },
  { id: 'nJCMm_Uk6PU', title: 'Tainu Khabar Nahi | Cover Song | Munjya | Critter Purush', category: 'Covers' },
  { id: 'p-gPO_TOvcc', title: 'Tenu Sang Rakhna | Cover | Jigra | Critter Purush', category: 'Covers' },
  { id: 'uj5aScfo05E', title: 'Mai Hu Hero Tera | Acoustic Cover | Critter Purush', category: 'Covers' },
  { id: 'GR_Ufu9LSVw', title: 'Tera Chehra Cover | Reprise Version | Gunjan Sinha', category: 'Covers' },
  { id: 'Wm769ONAdkQ', title: 'Ya Ali | Cover | Gunjan Sinha | Gangster', category: 'Covers' },
  { id: 'kohpqcs_Sjk', title: 'Tu Hi Haqeeqat | Reprise Version | Gunjan Sinha | Tum Mile', category: 'Covers' },
  { id: 'D2mcObhpL74', title: 'Kacha Ghada Hu Mai | Cover | Gunjan Sinha', category: 'Covers' },
  { id: '4cs-Qmcevww', title: 'Piya Aaye Na | Reprise Version | Gunjan Sinha | Aashiqui 2', category: 'Covers' },
  { id: 'B7FFkNpg4MU', title: 'Kina Chir | Acoustic Cover | Gunjan Sinha', category: 'Covers' },
  { id: 'Adij6VusoZ0', title: 'Rang Jo Laagyo | Acoustic Cover | Gunjan Sinha', category: 'Covers' },
  { id: 'yP-PR37O_88', title: 'Accha Lagta Hai | Acoustic Version | Gunjan Sinha', category: 'Covers' },
  { id: 'WR9GL_jb0Ko', title: 'Aashiq Banaya Aapne | Cover | Gunjan Sinha', category: 'Covers' },
  { id: 'hBAvRswjhTA', title: 'O Re Piya | Cover | Gunjan Sinha', category: 'Covers' },
  { id: 'jWEIr2iaBOI', title: 'Tu Aaja Mere Maahi | Cover | Gunjan Sinha | Raaz 2', category: 'Covers' },
];

export const STUDIO_ROOMS: readonly StudioRoom[] = [
  {
    id: 'Studio A',
    number: 'ROOM 01',
    name: 'Studio A — SSL Flagship Control Room',
    subtitle: 'Large-format analog mixing, Atmos 7.1.4 & tracking command center',
    image: '/images/control-room-a.jpg',
    dimensions: "28' × 22' × 14'",
    areaSqFt: '616 SQ FT',
    console: 'SSL 4048 G+ w/ Ultimation',
    monitoring: 'Augspurger Duo 15 + ATC SCM45A',
    conversion: 'Avid MTRX II 64×64 (Pro Tools HDX)',
    hourlyRate: 2500,
    dayRate: 20000,
    highlights: ['Direct tie-lines to Live Room', 'Dolby Atmos 7.1.4 calibrated', 'Studer A800 2-inch tape'],
  },
  {
    id: 'Studio B',
    number: 'ROOM 02',
    name: 'Studio B — Vocal & Overdub Suite',
    subtitle: 'Intimate production, vocal tracking, and analog synth laboratory',
    image: '/images/vocal-suite-b.jpg',
    dimensions: "18' × 15' × 11'",
    areaSqFt: '270 SQ FT',
    console: 'Neve 8816 + 16ch API Sidecar',
    monitoring: 'Barefoot MicroMain27 Gen2',
    conversion: 'Prism Sound Titan + Lynx Aurora(n)',
    hourlyRate: 1500,
    dayRate: 12000,
    highlights: ['Isolated floating vocal booth', 'Sony C-800G & Neumann U47 ready', 'Private artist lounge'],
  },
  {
    id: 'Studio C',
    number: 'ROOM 03',
    name: 'Studio C — Analog Mastering Room',
    subtitle: 'Critical stereo & stem mastering with zero-coloration monitoring',
    image: '/images/mastering-suite-c.jpg',
    dimensions: "20' × 16' × 12'",
    areaSqFt: '320 SQ FT',
    console: 'Dangerous Music Master + Maselec',
    monitoring: 'PMC MB2-XBD-A + Bryston 4B³',
    conversion: 'Lavry Gold AD122-96 MX / DA924',
    hourlyRate: 1800,
    dayRate: 15000,
    highlights: ['10MHz Rubidium master clock', 'Maselec & Manley mastering chain', 'Vinyl lacquer pre-mastering'],
  },
  {
    id: 'Live Room',
    number: 'ROOM 04',
    name: 'Live Room — Acoustic Scoring Hall',
    subtitle: 'Soaring 18ft timber-diffused hall for drums, ensembles & grand piano',
    image: '/images/live-room.jpg',
    dimensions: "40' × 30' × 18'",
    areaSqFt: '1,200 SQ FT',
    console: 'Tied to Studio A (64ch Mogami)',
    monitoring: 'Aviom & HearBack Pro Cue System',
    conversion: '2 Isolated Amp / Percussion Booths',
    hourlyRate: 3000,
    dayRate: 24000,
    highlights: ['Steinway & Sons Model D Grand', 'Variable acoustic gobos', '18ft clear ceiling decay'],
  },
];

export const GEAR_VAULT: Record<VaultCategory, readonly GearItem[]> = {
  consoles: [
    {
      model: 'SSL 4048 G+',
      type: 'Large-Format Analog Console',
      format: '48-Channel / Total Recall',
      notes: 'Recapped 2024, Ultimation faders, G-Series Stereo Bus Compressor',
    },
    {
      model: 'Neve 8816 + 16ch API',
      type: 'Summing & Sidecar',
      format: '16×2 + 16 Discrete Preamps',
      notes: 'API 512c & 550A/B loaded, transformer-coupled mix bus',
    },
    {
      model: 'Dangerous Music Master',
      type: 'Mastering Transfer Console',
      format: 'Stereo / M-S Matrix',
      notes: 'Stepped attenuators, 3-insert analog loop, zero-coloration routing',
    },
    {
      model: 'Studer A800 MkIII',
      type: '2-Inch Analog Tape',
      format: '24-Track / 15 & 30 IPS',
      notes: 'Calibrated to ATR / SM900 tape, wired directly to Studio A patchbay',
    },
  ],
  microphones: [
    {
      model: 'Neumann U47 (Vintage 1961)',
      type: 'Tube Condenser',
      format: 'Cardioid / Omni (VF14)',
      notes: 'Matched power supply, flagship lead vocal & upright bass standard',
    },
    {
      model: 'Telefunken ELA M 251E',
      type: 'Tube Condenser',
      format: 'Multi-Pattern (CK12)',
      notes: 'Silky upper-harmonic air, reserved for lead vocals & acoustic strings',
    },
    {
      model: 'Sony C-800G',
      type: 'Tube Condenser',
      format: 'Cardioid / Omni',
      notes: 'Peltier-cooled precision, Studio B vocal chain mainstay',
    },
    {
      model: 'Coles 4038 (Matched Pair)',
      type: 'Ribbon',
      format: 'Figure-8',
      notes: 'Natural transient smoothing for drum overheads, brass & guitar cabs',
    },
  ],
  dynamics: [
    {
      model: 'Fairchild 670',
      type: 'Vari-Mu Tube Limiter',
      format: 'Stereo / Dual Mono',
      notes: 'Original 1959 unit, unmistakable analog buss cohesion and weight',
    },
    {
      model: 'UREI 1176LN (Rev D & F)',
      type: 'FET Compressor',
      format: 'Matched Stereo Pair',
      notes: 'Blackface units for forward vocal presence and aggressive snare snap',
    },
    {
      model: 'Pultec EQP-1A3 (Pair)',
      type: 'Passive Tube EQ',
      format: 'Stereo / Dual Mono',
      notes: 'Classic low-end punch and open 10kHz–16kHz high-frequency shelf',
    },
    {
      model: 'Shadow Hills Mastering Comp',
      type: 'Dual-Stage Optical / VCA',
      format: 'Stereo Stepped',
      notes: 'Selectable Nickel, Iron, and Steel output transformers in Studio C',
    },
  ],
  instruments: [
    {
      model: 'Steinway & Sons Model D',
      type: "9' Concert Grand Piano",
      format: 'Acoustic / MIDI-Equipped',
      notes: 'Concert-tuned prior to every session inside the 1,200 sq ft Live Room',
    },
    {
      model: 'Sequential Prophet-5 (Rev 4)',
      type: 'Polyphonic Analog Synth',
      format: '5-Voice',
      notes: 'Switchable Curtis and Rossum analog filter architecture',
    },
    {
      model: 'Moog Minimoog Model D',
      type: 'Monophonic Analog Synth',
      format: '3-Oscillator',
      notes: '1974 vintage unit, serviced and CV-calibrated for sub-bass synthesis',
    },
    {
      model: 'Fender Rhodes MkI 73',
      type: 'Electro-Mechanical Piano',
      format: '1976 Suitcase',
      notes: 'Direct stereo vibrato & preamp outputs patched into Neve preamps',
    },
  ],
};

export const ENGINEERS: readonly EngineerProfile[] = [
  {
    name: 'Critter Purush (Swaraj Kumar)',
    role: 'Founder • Producer, Vocalist & Lead Guitarist',
    credits: 'Shine & Glow ft. Sirf Yash • Waveform Production',
    specialty: 'Original composition, arrangement, vocal production, guitar solos & acoustic covers',
    chain: 'Custom Guitar Chain → Neve 1073 → Hybrid Analog-Digital Mix',
  },
  {
    name: 'Marcus Vance',
    role: 'Chief Mastering Engineer',
    credits: 'Electronic / Pop / Cinema • Dolby Atmos 7.1.4',
    specialty: 'Stem mastering, vinyl pre-masters & spatial translation',
    chain: 'Lavry Gold → Maselec MEA-2 → Shadow Hills Mastering Comp',
  },
  {
    name: 'Elena Rostova',
    role: 'Senior Mix Engineer',
    credits: 'Hip-Hop / R&B / Indie / Bollywood Reprises',
    specialty: 'SSL 4048 G+ hybrid mixing, punchy low-end & vocal architecture',
    chain: 'SSL 4048 G+ → Fairchild 670 → Studer A800 30 IPS',
  },
];

export const ACADEMY_PILLARS: readonly AcademyPillar[] = [
  {
    number: '01',
    title: 'Real Studio Console Training',
    description:
      'Train directly inside our acoustically treated Patna control rooms and vocal booths—not just on laptops.',
    tag: 'HANDS-ON HARDWARE',
  },
  {
    number: '02',
    title: 'Artist-Led Mentorship',
    description:
      'Learn production, guitar arrangement, and vocal direction directly from Critter Purush and studio engineers.',
    tag: 'SMALL BATCHES',
  },
  {
    number: '03',
    title: 'Live Tracking Workshops',
    description:
      'Practice mic placement, vocal comping, guitar amp capture, and personal cue mixing with real vocalists.',
    tag: 'STUDIO PRACTICUM',
  },
  {
    number: '04',
    title: 'Release & Portfolio Launch',
    description:
      'Graduate with a mixed & mastered commercial track ready for Spotify, YouTube Music, Apple Music & JioSaavn.',
    tag: 'CERTIFIED GRADUATION',
  },
];

export const ACADEMY_COURSES: readonly AcademyCourse[] = [
  {
    id: 'prod-diploma',
    code: 'WFA-101',
    title: 'Complete Music Production & Beatmaking',
    level: 'Beginner',
    duration: '12 Weeks',
    mode: 'Offline Patna Studio + Hybrid',
    feeInr: 28000,
    summary:
      'Master modern music production from blank DAW session to commercial release—covering rhythm programming, chord theory, synthesis, and arrangement.',
    modules: [
      'DAW Workflow, Tempo & Gain Staging',
      'Drum Programming, 808s & Groove Architecture',
      'Chord Progressions, Basslines & Melody Hooks',
      'Analog & Soft-Synth Sound Design',
      'Vocal Recording, Comping & Arrangement',
      'Final Mix Prep & Commercial Distribution',
    ],
    tools: 'Logic Pro / FL Studio / Ableton • Prophet-5 • Moog Model D',
  },
  {
    id: 'mix-master',
    code: 'WFA-201',
    title: 'Audio Engineering, Mixing & Mastering',
    level: 'Intermediate',
    duration: '10 Weeks',
    mode: 'In-Studio Control Room A & C',
    feeInr: 32000,
    summary:
      'Deep technical training in microphone physics, console signal flow, surgical EQ/compression, vocal clarity, and streaming-compliant mastering.',
    modules: [
      'Acoustics, Monitoring & Phase Alignment',
      'Vocal & Instrument Microphone Techniques',
      'SSL Console Routing & Hybrid Summing',
      'Surgical EQ, Dynamics & Parallel Processing',
      'Time-Based FX, Depth & Stereo Imaging',
      'LUFS Mastering, Stem Prints & Vinyl/Atmos Prep',
    ],
    tools: 'Pro Tools HDX • SSL 4048 G+ • UREI 1176 • Pultec EQP-1A3',
  },
  {
    id: 'guitar-indie',
    code: 'WFA-301',
    title: 'Guitar Soloing, Songwriting & Indie Production',
    level: 'All Levels',
    duration: '8 Weeks',
    mode: 'Patna Live Room + Vocal Suite',
    feeInr: 18000,
    summary:
      'Build expressive electric/acoustic guitar phrasing, Bollywood & indie arrangement skills, and self-recorded vocal/guitar demos.',
    modules: [
      'Fretboard Fluency, Scales & Bending Phrasing',
      'Iconic Bollywood & Indie Solo Breakdowns',
      'Rhythm Tightness & Acoustic Fingerpicking',
      'Song Structure, Lyrics & Hook Writing',
      'Miking Acoustic & Electric Guitar Cabs',
      'Self-Producing Covers & Original Singles',
    ],
    tools: 'Electric & Acoustic Guitars • Neumann U47 • Coles 4038 • Neve 1073',
  },
  {
    id: 'scoring-atmos',
    code: 'WFA-401',
    title: 'Sound Design, Film Scoring & Spatial Audio',
    level: 'Pro',
    duration: '6 Weeks',
    mode: 'Masterclass Intensive',
    feeInr: 22000,
    summary:
      'Craft custom foley, tension textures, hybrid orchestral cues, and 7.1.4 spatial mixes for cinema, trailers, and visual campaigns.',
    modules: [
      'Foley Capture & Field Recording',
      'Modular & Granular Sound Design',
      'Picture-Locked Tempo Mapping & Cues',
      'Hybrid Orchestral & Piano Arrangement',
      'Dolby Atmos 7.1.4 Panning & Bed/Object Routing',
      'Client Revisions & Theatrical Stem Delivery',
    ],
    tools: 'Steinway Model D • Dolby Atmos Renderer • Modular Racks',
  },
];

export const ACADEMY_FAQS = [
  {
    q: 'Where are offline studio classes conducted?',
    a: 'All in-person studio sessions and console labs take place at Waveform Production in Patna, Bihar, with flexible weekday and weekend batches.',
  },
  {
    q: 'Do I need to own expensive studio gear or microphones before joining?',
    a: 'No. Students get supervised access to our studio microphones, consoles, synths, and reference monitoring during scheduled lab hours. Bringing your own laptop or headphones is recommended for homework.',
  },
  {
    q: 'Do students receive a certificate and real portfolio track?',
    a: 'Yes. Every graduating student completes a mixed & mastered capstone project inside the studio and receives an official Waveform Production Academy certificate.',
  },
  {
    q: 'Are installment plans or 1-on-1 mentorships available?',
    a: 'Yes—2-part fee installments and custom 1-on-1 mentorship tracks with Critter Purush can be arranged directly during enrollment.',
  },
] as const;
