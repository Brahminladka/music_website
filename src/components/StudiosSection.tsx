import { useNavigate } from 'react-router-dom';
import { useStudioContent } from '../context/StudioContentContext';
import { formatInr, type StudioRoom } from '../data/studioData';
import { useReveal } from '../hooks/useReveal';
import { assetUrl } from '../utils/assetUrl';

interface StudiosSectionProps {
  readonly selectedRoomId: StudioRoom['id'];
  readonly onSelectRoom: (roomId: StudioRoom['id']) => void;
  readonly compactHeader?: boolean;
}

export function StudiosSection({
  selectedRoomId,
  onSelectRoom,
  compactHeader = false,
}: StudiosSectionProps) {
  const { ref, visible } = useReveal();
  const navigate = useNavigate();
  const { content } = useStudioContent();
  const handleSelect = (roomId: StudioRoom['id']) => {
    onSelectRoom(roomId);
    navigate('/book');
  };

  return (
    <section id="studios" className="bg-[var(--wf-bg-deep)] border-b border-[var(--wf-border)]">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 md:px-12 ${
          compactHeader ? 'py-14 md:py-16' : 'py-20 md:py-24'
        } wf-reveal ${visible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          {!compactHeader ? (
            <div>
              <span className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-ink-subtle)] block mb-3">
                01 / ACOUSTIC ARCHITECTURE
              </span>
              <h2 className="font-[var(--font-headline)] font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-[var(--wf-ink)]">
                STUDIO SUITES &amp; LIVE HALL
              </h2>
            </div>
          ) : (
            <span className="font-[var(--font-mono)] text-xs tracking-[0.22em] uppercase text-[var(--wf-ink-subtle)]">
              01 / CONTROL &amp; TRACKING SUITES
            </span>
          )}
          <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[var(--wf-ink-muted)]">
            ALL ROOM RATES INCLUDE DEDICATED ASSISTANT ENGINEER
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.rooms.map((room) => {
            const isSelected = selectedRoomId === room.id;
            return (
              <article
                key={room.id}
                className={`border bg-[var(--wf-surface)] flex flex-col justify-between group transition-colors duration-200 ${
                  isSelected
                    ? 'border-[var(--wf-border-strong)]'
                    : 'border-[var(--wf-border)] hover:border-[var(--wf-ink-subtle)]'
                }`}
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--wf-border)] bg-black relative">
                    <img
                      src={assetUrl(room.image)}
                      alt={room.name}
                      className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-black/85 border border-[#2B2B2B] px-3 py-1">
                      <span className="font-[var(--font-mono)] text-[10px] tracking-[0.2em] uppercase text-white">
                        {room.number} • {room.areaSqFt}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 md:p-7 space-y-5">
                    <div>
                      <h3 className="font-[var(--font-headline)] text-xl md:text-2xl font-bold text-[var(--wf-ink)]">
                        {room.name}
                      </h3>
                      <p className="text-sm text-[var(--wf-ink-muted)] mt-1">{room.subtitle}</p>
                    </div>

                    <div className="space-y-2.5 pt-4 border-t border-[var(--wf-border)] text-sm">
                      <div className="flex justify-between gap-4">
                        <span className="font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink-subtle)]">
                          Dimensions
                        </span>
                        <span className="text-[var(--wf-ink)] text-right">{room.dimensions}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink-subtle)]">
                          Console
                        </span>
                        <span className="text-[var(--wf-ink)] text-right">{room.console}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink-subtle)]">
                          Monitoring
                        </span>
                        <span className="text-[var(--wf-ink)] text-right">{room.monitoring}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink-subtle)]">
                          Conversion / Tie
                        </span>
                        <span className="text-[var(--wf-ink)] text-right">{room.conversion}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {room.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="font-[var(--font-mono)] text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 border border-[var(--wf-border)] text-[var(--wf-ink-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-7 pt-0 space-y-4">
                  <div className="flex items-baseline justify-between border-t border-[var(--wf-border)] pt-4">
                    <div>
                      <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--wf-ink-subtle)] block">
                        Hourly Rate
                      </span>
                      <span className="font-[var(--font-headline)] text-xl font-bold text-[var(--wf-ink)]">
                        {formatInr(room.hourlyRate)}/hr
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--wf-ink-subtle)] block">
                        10-Hr Lockout
                      </span>
                      <span className="font-[var(--font-headline)] text-xl font-bold text-[var(--wf-ink)]">
                        {formatInr(room.dayRate)}/day
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelect(room.id)}
                    className={`w-full py-3.5 px-4 border font-[var(--font-mono)] text-xs tracking-[0.2em] uppercase transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-bold'
                        : 'border-[var(--wf-border-strong)] bg-transparent text-[var(--wf-ink)] hover:bg-[var(--wf-cta-bg)] hover:text-[var(--wf-cta-ink)]'
                    }`}
                  >
                    {isSelected ? `Selected • Book ${room.id} →` : `Book ${room.id} →`}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
