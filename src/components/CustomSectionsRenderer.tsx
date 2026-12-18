import { ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStudioContent } from '../context/StudioContentContext';
import { assetUrl } from '../utils/assetUrl';

export function CustomSectionsRenderer() {
  const { content } = useStudioContent();
  const visibleSections = content.customSections.filter((s) => s.visible);

  if (visibleSections.length === 0) return null;

  return (
    <>
      {visibleSections.map((section) => {
        const isSilver = section.surface === 'silver';
        const isExternal = Boolean(section.ctaUrl?.startsWith('http'));

        return (
          <section
            key={section.id}
            className={`border-b border-[var(--wf-border)] ${
              isSilver
                ? 'bg-[var(--wf-contrast-bg)] text-[var(--wf-contrast-ink)]'
                : 'bg-[var(--wf-bg)] text-[var(--wf-ink)]'
            }`}
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className={section.imageUrl ? 'lg:col-span-7 space-y-5' : 'lg:col-span-12 space-y-5 max-w-3xl'}>
                {section.eyebrow && (
                  <span
                    className={`font-[var(--font-mono)] text-xs tracking-[0.24em] uppercase block ${
                      isSilver ? 'text-[var(--wf-contrast-muted)]' : 'text-[var(--wf-ink-subtle)]'
                    }`}
                  >
                    {section.eyebrow}
                  </span>
                )}
                <h2 className="font-[var(--font-headline)] font-extrabold text-3xl md:text-5xl uppercase tracking-tight">
                  {section.title}
                </h2>
                <p
                  className={`text-sm sm:text-base leading-relaxed whitespace-pre-line ${
                    isSilver ? 'text-[var(--wf-contrast-muted)]' : 'text-[var(--wf-ink-muted)]'
                  }`}
                >
                  {section.body}
                </p>

                {section.ctaLabel && section.ctaUrl && (
                  <div className="pt-2">
                    {isExternal ? (
                      <a
                        href={section.ctaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2.5 px-6 py-3.5 font-[var(--font-mono)] text-xs font-bold uppercase tracking-[0.18em] transition-opacity hover:opacity-85 ${
                          isSilver
                            ? 'bg-[var(--wf-contrast-ink)] text-[var(--wf-contrast-bg)]'
                            : 'bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)]'
                        }`}
                      >
                        <span>{section.ctaLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link
                        to={section.ctaUrl}
                        className={`inline-flex items-center gap-2.5 px-6 py-3.5 font-[var(--font-mono)] text-xs font-bold uppercase tracking-[0.18em] transition-opacity hover:opacity-85 ${
                          isSilver
                            ? 'bg-[var(--wf-contrast-ink)] text-[var(--wf-contrast-bg)]'
                            : 'bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)]'
                        }`}
                      >
                        <span>{section.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                )}
              </div>

              {section.imageUrl && (
                <div className="lg:col-span-5 border border-[var(--wf-border)] bg-black overflow-hidden aspect-[16/10]">
                  <img
                    src={assetUrl(section.imageUrl)}
                    alt={section.title}
                    className="w-full h-full object-cover grayscale contrast-125"
                  />
                </div>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
