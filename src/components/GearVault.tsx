import { useState } from 'react';
import { Search } from 'lucide-react';
import { useStudioContent } from '../context/StudioContentContext';
import type { VaultCategory } from '../data/studioData';
import { useReveal } from '../hooks/useReveal';

const TABS: readonly { key: VaultCategory; label: string }[] = [
  { key: 'consoles', label: 'Consoles & Tape' },
  { key: 'microphones', label: 'Microphones' },
  { key: 'dynamics', label: 'Dynamics / EQ' },
  { key: 'instruments', label: 'Instruments' },
];

export function GearVault() {
  const [activeTab, setActiveTab] = useState<VaultCategory>('consoles');
  const [query, setQuery] = useState('');
  const { ref, visible } = useReveal();
  const { content } = useStudioContent();

  const items = content.gearVault[activeTab].filter((item) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.model.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q) ||
      item.format.toLowerCase().includes(q) ||
      item.notes.toLowerCase().includes(q)
    );
  });

  return (
    <section
      id="gear-vault"
      className="bg-[var(--wf-contrast-bg)] text-[var(--wf-contrast-ink)] border-b border-[var(--wf-border)]"
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 wf-reveal ${
          visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-contrast-muted)] mb-2">
              02 / TECHNICAL INVENTORY
            </p>
            <h2 className="font-[var(--font-headline)] text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
              OUTBOARD &amp; MICROPHONE VAULT
            </h2>
          </div>

          {/* Category Tabs */}
          <div
            className="flex flex-wrap lg:flex-nowrap gap-2 shrink-0"
            role="tablist"
            aria-label="Gear Vault Categories"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-3.5 py-2 font-[var(--font-mono)] text-xs tracking-widest uppercase whitespace-nowrap border border-[var(--wf-contrast-ink)] transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--wf-contrast-ink)] text-[var(--wf-contrast-bg)] font-bold'
                      : 'bg-transparent text-[var(--wf-contrast-ink)] hover:bg-black/10'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search Filter */}
        <div className="mb-6 flex items-center gap-3 border border-[var(--wf-contrast-border)] px-4 py-2.5 max-w-md bg-transparent">
          <Search className="w-4 h-4 text-[var(--wf-contrast-muted)] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${TABS.find((t) => t.key === activeTab)?.label.toLowerCase()}...`}
            aria-label="Filter equipment inventory"
            className="w-full bg-transparent text-sm text-[var(--wf-contrast-ink)] placeholder:text-[var(--wf-contrast-muted)] focus:outline-none font-[var(--font-mono)]"
          />
        </div>

        {/* Hairline Technical Table */}
        <div className="w-full max-w-full border border-[var(--wf-contrast-ink)] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--wf-contrast-ink)] bg-black/5">
                <th className="py-3.5 px-5 font-[var(--font-mono)] text-xs tracking-widest uppercase font-bold">
                  Model
                </th>
                <th className="py-3.5 px-5 font-[var(--font-mono)] text-xs tracking-widest uppercase font-bold">
                  Category / Type
                </th>
                <th className="py-3.5 px-5 font-[var(--font-mono)] text-xs tracking-widest uppercase font-bold">
                  Channel / Format
                </th>
                <th className="py-3.5 px-5 font-[var(--font-mono)] text-xs tracking-widest uppercase font-bold">
                  Studio Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--wf-contrast-border)] text-sm">
              {items.length > 0 ? (
                items.map((row) => (
                  <tr key={row.model} className="hover:bg-black/5 transition-colors duration-150">
                    <td className="py-4 px-5 font-[var(--font-headline)] font-bold">
                      {row.model}
                    </td>
                    <td className="py-4 px-5 text-[var(--wf-contrast-muted)]">{row.type}</td>
                    <td className="py-4 px-5 font-[var(--font-mono)] text-xs">{row.format}</td>
                    <td className="py-4 px-5 text-[var(--wf-contrast-muted)]">{row.notes}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="py-8 px-5 text-center font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-contrast-muted)]"
                  >
                    No equipment matches &ldquo;{query}&rdquo; in this vault category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
