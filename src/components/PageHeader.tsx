interface PageHeaderProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly badge?: string;
}

export function PageHeader({ eyebrow, title, subtitle, badge }: PageHeaderProps) {
  return (
    <section className="bg-[var(--wf-bg-deep)] architectural-grid border-b border-[var(--wf-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-14 md:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-3xl">
            <p className="font-[var(--font-mono)] text-xs tracking-[0.24em] uppercase text-[var(--wf-ink-subtle)]">
              {eyebrow}
            </p>
            <h1 className="font-[var(--font-headline)] text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[var(--wf-ink)] leading-[1.04]">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-[var(--wf-ink-muted)] leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>

          {badge && (
            <div className="inline-flex items-center gap-2.5 border border-[var(--wf-border)] bg-[var(--wf-surface)] px-4 py-2.5 self-start lg:self-end shrink-0">
              <span className="w-2 h-2 rounded-full bg-[var(--wf-ink)]" />
              <span className="font-[var(--font-mono)] text-[11px] tracking-[0.18em] uppercase text-[var(--wf-ink)]">
                {badge}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
