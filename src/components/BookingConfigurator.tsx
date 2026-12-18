import { useState, type FormEvent } from 'react';
import { Check, Calendar, Mail } from 'lucide-react';
import { useStudioContent } from '../context/StudioContentContext';
import {
  ENGINEER_HOURLY_RATE,
  formatInr,
  type StudioRoom,
} from '../data/studioData';
import { useReveal } from '../hooks/useReveal';

type ServiceOption = 'Recording' | 'Mixing' | 'Mastering' | 'Full Production';

interface BookingConfiguratorProps {
  readonly selectedRoomId: StudioRoom['id'];
  readonly onSelectRoom: (roomId: StudioRoom['id']) => void;
  readonly compactHeader?: boolean;
}

const SERVICE_OPTIONS: readonly ServiceOption[] = [
  'Recording',
  'Mixing',
  'Mastering',
  'Full Production',
];

const DURATION_OPTIONS = [
  { hours: 4, label: '4 Hours (Half-Day)' },
  { hours: 8, label: '8 Hours (Standard)' },
  { hours: 10, label: '10 Hours (Full Lockout)' },
  { hours: 20, label: '20 Hours (2-Day Block)' },
] as const;

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function BookingConfigurator({
  selectedRoomId,
  onSelectRoom,
  compactHeader = false,
}: BookingConfiguratorProps) {
  const { ref, visible } = useReveal();
  const { content, addBooking } = useStudioContent();
  const [serviceType, setServiceType] = useState<ServiceOption>('Recording');
  const [sessionDate, setSessionDate] = useState<string>(getTomorrowIso);
  const [durationHours, setDurationHours] = useState<number>(10);
  const [includeEngineer, setIncludeEngineer] = useState<boolean>(true);
  const [artistName, setArtistName] = useState<string>('');
  const [artistEmail, setArtistEmail] = useState<string>('');
  const [projectNotes, setProjectNotes] = useState<string>('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activeRoom =
    content.rooms.find((r) => r.id === selectedRoomId) ?? content.rooms[0];

  const roomCost =
    durationHours === 10
      ? activeRoom.dayRate
      : durationHours === 20
        ? activeRoom.dayRate * 2
        : activeRoom.hourlyRate * durationHours;

  const engineerCost = includeEngineer ? durationHours * ENGINEER_HOURLY_RATE : 0;
  const totalEstimate = roomCost + engineerCost;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const refCode = `WF-${Math.floor(1000 + Math.random() * 9000)}`;
    addBooking({
      id: refCode,
      roomId: activeRoom.id,
      serviceType,
      sessionDate,
      durationHours,
      includeEngineer,
      estimatedTotal: totalEstimate,
      artistName,
      artistEmail,
      projectNotes,
    });
    setSubmittedRef(refCode);
  };

  return (
    <section id="book-session" className="bg-[var(--wf-bg-deep)] py-14 md:py-20">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 md:px-12 wf-reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        {!compactHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-ink-subtle)] mb-2">
                06 / SESSION RESERVATION
              </p>
              <h2 className="font-[var(--font-headline)] text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-[var(--wf-ink)]">
                BOOKING CONFIGURATOR
              </h2>
            </div>
            <div className="inline-flex items-center gap-2.5 border border-[var(--wf-border)] bg-[var(--wf-surface)] px-4 py-2">
              <span className="w-2 h-2 rounded-full bg-[var(--wf-ink)]" />
              <span className="font-[var(--font-mono)] text-[11px] tracking-[0.18em] uppercase text-[var(--wf-ink)]">
                LIVE AVAILABILITY • 24/7 LOCKOUTS OPEN
              </span>
            </div>
          </div>
        )}

        <div className="bg-[var(--wf-surface)] border border-[var(--wf-border)] p-6 md:p-10">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Controls */}
            <div className="lg:col-span-7 space-y-8">
              {/* 1. Room Selector */}
              <div>
                <label className="block font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-subtle)] mb-3">
                  1. Select Studio Room
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {content.rooms.map((room) => {
                    const active = room.id === selectedRoomId;
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => {
                          onSelectRoom(room.id);
                          setSubmittedRef(null);
                        }}
                        className={`p-3.5 text-left border transition-colors duration-200 cursor-pointer ${
                          active
                            ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)]'
                            : 'border-[var(--wf-border)] bg-[var(--wf-bg-deep)] text-[var(--wf-ink)] hover:border-[var(--wf-border-strong)]'
                        }`}
                      >
                        <span className="font-[var(--font-headline)] text-sm font-bold block">
                          {room.id}
                        </span>
                        <span
                          className={`font-[var(--font-mono)] text-[11px] uppercase tracking-wider ${
                            active ? 'opacity-80' : 'text-[var(--wf-ink-subtle)]'
                          }`}
                        >
                          {formatInr(room.hourlyRate)} / hr
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Service Type */}
              <div>
                <label className="block font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-subtle)] mb-3">
                  2. Service Type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {SERVICE_OPTIONS.map((service) => {
                    const active = serviceType === service;
                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => {
                          setServiceType(service);
                          setSubmittedRef(null);
                        }}
                        className={`py-2.5 px-3 font-[var(--font-mono)] text-[11px] tracking-widest uppercase border transition-colors duration-200 cursor-pointer ${
                          active
                            ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-bold'
                            : 'border-[var(--wf-border)] bg-[var(--wf-bg-deep)] text-[var(--wf-ink)] hover:border-[var(--wf-border-strong)]'
                        }`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Date & Duration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="session-date"
                    className="block font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-subtle)] mb-2"
                  >
                    3. Preferred Date
                  </label>
                  <div className="relative">
                    <input
                      id="session-date"
                      type="date"
                      required
                      value={sessionDate}
                      onChange={(e) => {
                        setSessionDate(e.target.value);
                        setSubmittedRef(null);
                      }}
                      className="w-full bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] text-[var(--wf-ink)] px-4 py-2.5 font-[var(--font-mono)] text-xs tracking-wider focus:border-[var(--wf-border-strong)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="session-duration"
                    className="block font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-subtle)] mb-2"
                  >
                    4. Block Duration
                  </label>
                  <select
                    id="session-duration"
                    value={durationHours}
                    onChange={(e) => {
                      setDurationHours(Number(e.target.value));
                      setSubmittedRef(null);
                    }}
                    className="w-full bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] text-[var(--wf-ink)] px-4 py-2.5 font-[var(--font-mono)] text-xs tracking-wider focus:border-[var(--wf-border-strong)] focus:outline-none"
                  >
                    {DURATION_OPTIONS.map((opt) => (
                      <option key={opt.hours} value={opt.hours}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 4. Senior Lead Engineer Toggle */}
              <div className="flex items-center justify-between border border-[var(--wf-border)] bg-[var(--wf-bg-deep)] p-4">
                <div>
                  <p className="font-[var(--font-headline)] text-sm font-bold text-[var(--wf-ink)]">
                    Include Senior Lead Engineer
                  </p>
                  <p className="text-xs text-[var(--wf-ink-muted)] mt-0.5">
                    Dedicated credits-verified house engineer (+{formatInr(ENGINEER_HOURLY_RATE)}/hr)
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={includeEngineer}
                  aria-label="Include Senior Lead Engineer"
                  onClick={() => {
                    setIncludeEngineer((prev) => !prev);
                    setSubmittedRef(null);
                  }}
                  className={`w-12 h-6 border relative transition-colors duration-200 cursor-pointer ${
                    includeEngineer
                      ? 'bg-[var(--wf-cta-bg)] border-[var(--wf-border-strong)]'
                      : 'bg-[var(--wf-surface)] border-[var(--wf-border)]'
                  }`}
                >
                  <span
                    className={`block w-4 h-4 transition-transform duration-200 ${
                      includeEngineer
                        ? 'translate-x-6 bg-[var(--wf-cta-ink)]'
                        : 'translate-x-1 bg-[var(--wf-ink-muted)]'
                    }`}
                  />
                </button>
              </div>

              {/* 5. Client Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="artist-name"
                    className="block font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-subtle)] mb-2"
                  >
                    5. Artist / Label Name
                  </label>
                  <input
                    id="artist-name"
                    type="text"
                    required
                    placeholder="e.g. Kaelen Voss / Independent"
                    value={artistName}
                    onChange={(e) => setArtistName(e.target.value)}
                    className="w-full bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] text-[var(--wf-ink)] px-4 py-2.5 text-sm placeholder:text-[var(--wf-ink-subtle)] focus:border-[var(--wf-border-strong)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="artist-email"
                    className="block font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-subtle)] mb-2"
                  >
                    6. Contact Email
                  </label>
                  <input
                    id="artist-email"
                    type="email"
                    required
                    placeholder="artist@domain.com"
                    value={artistEmail}
                    onChange={(e) => setArtistEmail(e.target.value)}
                    className="w-full bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] text-[var(--wf-ink)] px-4 py-2.5 text-sm placeholder:text-[var(--wf-ink-subtle)] focus:border-[var(--wf-border-strong)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="project-notes"
                  className="block font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-subtle)] mb-2"
                >
                  7. Instrumentation / Technical Notes (Optional)
                </label>
                <textarea
                  id="project-notes"
                  rows={2}
                  placeholder="Steinway tuning, 2-inch tape reels, Dolby Atmos stem deliverables..."
                  value={projectNotes}
                  onChange={(e) => setProjectNotes(e.target.value)}
                  className="w-full bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] text-[var(--wf-ink)] px-4 py-2.5 text-sm placeholder:text-[var(--wf-ink-subtle)] focus:border-[var(--wf-border-strong)] focus:outline-none"
                />
              </div>
            </div>

            {/* Right Live Quote Breakdown */}
            <div className="lg:col-span-5 bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] p-6 md:p-8 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="border-b border-[var(--wf-border)] pb-4 flex items-center justify-between">
                  <div>
                    <p className="font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-subtle)]">
                      LIVE ESTIMATE
                    </p>
                    <h3 className="font-[var(--font-headline)] text-xl font-bold text-[var(--wf-ink)] mt-1">
                      Session Breakdown
                    </h3>
                  </div>
                  <Calendar className="w-5 h-5 text-[var(--wf-ink-subtle)]" />
                </div>

                <div className="space-y-3.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--wf-ink-muted)]">Selected Room</span>
                    <span className="font-[var(--font-mono)] text-xs uppercase text-[var(--wf-ink)]">
                      {activeRoom.id}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--wf-ink-muted)]">Service Type</span>
                    <span className="font-[var(--font-mono)] text-xs uppercase text-[var(--wf-ink)]">
                      {serviceType}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--wf-ink-muted)]">Session Date</span>
                    <span className="font-[var(--font-mono)] text-xs text-[var(--wf-ink)]">
                      {sessionDate || 'TBD'}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--wf-ink-muted)]">
                      Room Rate ({durationHours} hrs)
                    </span>
                    <span className="font-[var(--font-mono)] text-xs text-[var(--wf-ink)]">
                      {formatInr(roomCost)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--wf-ink-muted)]">Assistant Engineer</span>
                    <span className="font-[var(--font-mono)] text-xs text-[var(--wf-ink)]">
                      Included
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[var(--wf-ink-muted)]">Senior Lead Engineer</span>
                    <span className="font-[var(--font-mono)] text-xs text-[var(--wf-ink)]">
                      {includeEngineer ? formatInr(engineerCost) : 'Not Included'}
                    </span>
                  </div>
                </div>

                <div className="border-t border-[var(--wf-border)] pt-5 flex items-baseline justify-between">
                  <span className="font-[var(--font-mono)] text-xs tracking-widest uppercase text-[var(--wf-ink-subtle)]">
                    Estimated Total
                  </span>
                  <span className="font-[var(--font-headline)] text-3xl md:text-4xl font-extrabold text-[var(--wf-ink)]">
                    {formatInr(totalEstimate)}
                  </span>
                </div>
              </div>

              <div className="pt-8 space-y-4">
                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold tracking-[0.2em] uppercase hover:opacity-85 transition-opacity cursor-pointer"
                >
                  Request Studio Session
                </button>

                {submittedRef && (
                  <div className="border border-[var(--wf-border-strong)] bg-[var(--wf-surface)] p-4 flex items-start gap-3">
                    <Check className="w-4 h-4 text-[var(--wf-ink)] shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <p className="font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink)] font-bold">
                        HOLD REQUEST LOGGED • {submittedRef}
                      </p>
                      <p className="text-xs text-[var(--wf-ink-muted)]">
                        {activeRoom.id} ({serviceType}, {durationHours}h on {sessionDate}) queued
                        for {artistName}. Reach us directly at{' '}
                        <a href={`mailto:${content.socials.email}`} className="underline text-[var(--wf-ink)]">
                          {content.socials.email}
                        </a>
                        .
                      </p>
                      <a
                        href={`mailto:${content.socials.email}?subject=${encodeURIComponent(
                          `Studio Session Request [${submittedRef}] — ${activeRoom.id} (${serviceType})`,
                        )}&body=${encodeURIComponent(
                          `Reference: ${submittedRef}\nArtist/Label: ${artistName}\nContact: ${artistEmail}\nRoom: ${activeRoom.id}\nService: ${serviceType}\nDate: ${sessionDate}\nDuration: ${durationHours} hrs\nLead Engineer: ${includeEngineer ? 'Yes' : 'No'}\nEstimated Total: ${formatInr(totalEstimate)}\nNotes: ${projectNotes || 'None'}`,
                        )}`}
                        className="inline-flex items-center gap-1.5 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-[var(--wf-ink)] underline"
                      >
                        <Mail className="w-3 h-3" />
                        <span>Send Directly to {content.socials.email}</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
