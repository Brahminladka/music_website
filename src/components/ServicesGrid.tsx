import { Link } from 'react-router-dom';
import { useStudioContent } from '../context/StudioContentContext';
import { useReveal } from '../hooks/useReveal';

interface ServicesGridProps {
  readonly compactHeader?: boolean;
}

export function ServicesGrid({ compactHeader = false }: ServicesGridProps) {
  const { ref, visible } = useReveal();
  const { content } = useStudioContent();

  return (
    <section
      id="production"
      className="bg-[var(--wf-contrast-bg)] text-[var(--wf-contrast-ink)] border-b border-[var(--wf-border)]"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 md:px-12 ${
          compactHeader ? 'py-14 md:py-16' : 'py-20 md:py-24'
        } wf-reveal ${visible ? 'is-visible' : ''}`}
      >
        {!compactHeader && (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-contrast-muted)] block mb-3">
                01 / CAPABILITIES
              </span>
              <h2 className="font-[var(--font-headline)] font-extrabold text-3xl md:text-5xl uppercase tracking-tight">
                PRODUCTION SERVICES
              </h2>
            </div>
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[var(--wf-contrast-muted)] max-w-sm">
              END-TO-END SONIC ARCHITECTURE FROM INITIAL DEMO TO COMMERCIAL MASTER.
            </p>
          </div>
        )}

        {/* 1px Hairline Console Grid matching Studio Silver edition */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--wf-contrast-border)]">
          {content.services.map((service) => (
            <article
              key={service.number}
              className="p-8 border-r border-b border-[var(--wf-contrast-border)] flex flex-col justify-between min-h-[300px] hover:bg-black/5 dark:hover:bg-black/5 transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-[var(--font-mono)] text-xs tracking-widest text-[var(--wf-contrast-muted)]">
                    {service.number}
                  </span>
                  <span className="font-[var(--font-mono)] text-[10px] tracking-[0.18em] uppercase px-2 py-0.5 border border-[var(--wf-contrast-border)] text-[var(--wf-contrast-muted)]">
                    {service.spec}
                  </span>
                </div>

                <h3 className="font-[var(--font-headline)] font-bold text-xl uppercase tracking-tight mb-3">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--wf-contrast-muted)] mb-5">
                  {service.description}
                </p>

                <ul className="space-y-1.5 border-t border-[var(--wf-contrast-border)] pt-4">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="font-[var(--font-mono)] text-[11px] tracking-wide text-[var(--wf-contrast-ink)]/85 flex items-start gap-2"
                    >
                      <span className="opacity-50">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/book"
                className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.18em] mt-8 pt-4 border-t border-[var(--wf-contrast-border)] inline-flex items-center justify-between hover:opacity-70 transition-opacity"
              >
                <span>Reserve Service</span>
                <span>→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
