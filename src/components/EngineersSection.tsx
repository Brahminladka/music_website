import { useStudioContent } from '../context/StudioContentContext';
import { useReveal } from '../hooks/useReveal';

export function EngineersSection() {
  const { ref, visible } = useReveal();
  const { content } = useStudioContent();

  return (
    <section id="engineers" className="bg-[var(--wf-bg)] border-b border-[var(--wf-border)]">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 wf-reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-ink-subtle)] block mb-3">
              04 / RESIDENT ROSTER
            </span>
            <h2 className="font-[var(--font-headline)] font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-[var(--wf-ink)]">
              PRODUCERS &amp; ENGINEERS
            </h2>
          </div>
          <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[var(--wf-ink-muted)] max-w-sm">
            CREDITS-VERIFIED IN-HOUSE TEAM AVAILABLE FOR TRACKING, MIXING &amp; MASTERING.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {content.engineers.map((eng, idx) => (
            <article
              key={eng.name}
              className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-7 flex flex-col justify-between gap-6 hover:border-[var(--wf-ink-subtle)] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--wf-border)] pb-4 mb-5">
                  <span className="font-[var(--font-mono)] text-xs tracking-[0.2em] uppercase text-[var(--wf-ink-subtle)]">
                    ENG 0{idx + 1}
                  </span>
                  <span className="font-[var(--font-mono)] text-[10px] tracking-[0.16em] uppercase px-2 py-0.5 border border-[var(--wf-border)] text-[var(--wf-ink-muted)]">
                    RESIDENT
                  </span>
                </div>

                <h3 className="font-[var(--font-headline)] text-2xl font-bold uppercase tracking-tight text-[var(--wf-ink)]">
                  {eng.name}
                </h3>
                <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--wf-ink-muted)] mt-1">
                  {eng.role}
                </p>

                <p className="text-sm text-[var(--wf-ink-muted)] leading-relaxed mt-5">
                  {eng.specialty}
                </p>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-[var(--wf-border)]">
                <div>
                  <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--wf-ink-subtle)] block">
                    Selected Credits
                  </span>
                  <span className="font-[var(--font-mono)] text-xs text-[var(--wf-ink)]">
                    {eng.credits}
                  </span>
                </div>
                <div>
                  <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.18em] text-[var(--wf-ink-subtle)] block">
                    Signature Signal Chain
                  </span>
                  <span className="font-[var(--font-mono)] text-xs text-[var(--wf-ink-muted)]">
                    {eng.chain}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
