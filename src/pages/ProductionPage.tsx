import { Link } from 'react-router-dom';
import { EngineersSection } from '../components/EngineersSection';
import { PageHeader } from '../components/PageHeader';
import { ServicesGrid } from '../components/ServicesGrid';
import { usePageSeo } from '../hooks/usePageSeo';

export function ProductionPage() {
  usePageSeo({
    title: 'Production & Engineering Services | WAVEFORM PRODUCTION Patna, Bihar',
    description:
      'Music production, arrangement, vocal tracking, mixing, and mastering in Patna, Bihar, India led by Critter Purush and our engineering roster.',
  });
  return (
    <>
      <PageHeader
        eyebrow="01 / CAPABILITIES & TEAM"
        title="PRODUCTION & ENGINEERING"
        subtitle="Full-cycle music production, live instrument tracking, hybrid analog mixing, and mastering led by Critter Purush and our resident engineering roster."
        badge="END-TO-END PRODUCTION"
      />
      <ServicesGrid compactHeader />
      <EngineersSection />
      <section className="bg-[var(--wf-bg-deep)] py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.2em] text-[var(--wf-ink-subtle)]">
              READY TO RECORD
            </p>
            <h2 className="font-[var(--font-headline)] text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-[var(--wf-ink)] mt-1">
              START YOUR NEXT RECORD WITH US
            </h2>
          </div>
          <Link
            to="/book"
            className="px-8 py-4 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase tracking-[0.2em] hover:opacity-85 transition-opacity"
          >
            Configure a Session →
          </Link>
        </div>
      </section>
    </>
  );
}
