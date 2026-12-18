import { useState, type FormEvent } from 'react';
import {
  Check,
  ChevronDown,
  GraduationCap,
  Mail,
  X,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useStudioContent } from '../context/StudioContentContext';
import {
  ACADEMY_FAQS,
  formatInr,
  type AcademyCourse,
} from '../data/studioData';
import { usePageSeo } from '../hooks/usePageSeo';

type LevelFilter = 'All' | AcademyCourse['level'];

const LEVELS: readonly LevelFilter[] = [
  'All',
  'Beginner',
  'Intermediate',
  'Pro',
  'All Levels',
];

const BATCH_OPTIONS = [
  'Weekday Morning (10 AM – 1 PM)',
  'Weekday Evening (4 PM – 7 PM)',
  'Weekend Studio Intensive (Sat–Sun)',
  '1-on-1 Private Mentorship',
] as const;

export function AcademyPage() {
  usePageSeo({
    title: 'Waveform Academy — Music Production & Audio Engineering School in Patna, Bihar',
    description:
      'Learn music production, beatmaking, vocal recording, mixing, mastering, and guitar arrangement inside a real commercial studio in Patna, Bihar with Critter Purush.',
  });

  const { content, addAcademyEnrollment } = useStudioContent();
  const courses = content.academyCourses;
  const pillars = content.academyPillars;

  const [levelFilter, setLevelFilter] = useState<LevelFilter>('All');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(
    () => courses[0]?.id ?? null,
  );
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    () => courses[0]?.id ?? '',
  );
  const [batchType, setBatchType] = useState<string>(BATCH_OPTIONS[0]);
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [goals, setGoals] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [submittedApp, setSubmittedApp] = useState<{
    refId: string;
    courseTitle: string;
    feeInr: number;
  } | null>(null);

  const filteredCourses =
    levelFilter === 'All'
      ? courses
      : courses.filter((c) => c.level === levelFilter);

  const selectedCourse =
    courses.find((c) => c.id === selectedCourseId) ?? courses[0];

  const handleSelectCourseForEnroll = (courseId: string) => {
    setSelectedCourseId(courseId);
    const el = document.getElementById('academy-enroll');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedCourse) return;
    const refId = `WFA-${Math.floor(1000 + Math.random() * 9000)}`;
    addAcademyEnrollment({
      id: refId,
      courseId: selectedCourse.id,
      courseTitle: selectedCourse.title,
      courseFeeInr: selectedCourse.feeInr,
      batchType,
      studentName,
      studentEmail,
      studentPhone,
      goals,
    });
    setSubmittedApp({
      refId,
      courseTitle: selectedCourse.title,
      feeInr: selectedCourse.feeInr,
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="WAVEFORM ACADEMY • PATNA, BIHAR, INDIA"
        title="MUSIC PRODUCTION & AUDIO ACADEMY"
        subtitle="Hands-on studio mentorship in music production, beatmaking, vocal tracking, mixing, mastering, and live guitar arrangement—taught inside our working commercial facility in Patna."
        badge="ADMISSIONS OPEN • IN-STUDIO & HYBRID"
      />

      {/* Studio Silver Pillars Section */}
      <section className="bg-[var(--wf-contrast-bg)] text-[var(--wf-contrast-ink)] border-b border-[var(--wf-border)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-contrast-muted)] block mb-2">
                01 / ACADEMY METHODOLOGY
              </span>
              <h2 className="font-[var(--font-headline)] font-extrabold text-3xl md:text-4xl uppercase tracking-tight">
                WHY TRAIN AT WAVEFORM
              </h2>
            </div>
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--wf-contrast-muted)] max-w-sm">
              LEARN ON REAL CONSOLES, MICROPHONES &amp; COMMERCIAL RELEASES IN PATNA.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--wf-contrast-border)]">
            {pillars.map((p) => (
              <article
                key={p.number}
                className="p-7 border-r border-b border-[var(--wf-contrast-border)] flex flex-col justify-between min-h-[230px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-[var(--font-mono)] text-xs tracking-widest text-[var(--wf-contrast-muted)]">
                      {p.number}
                    </span>
                    <span className="font-[var(--font-mono)] text-[10px] tracking-[0.16em] uppercase px-2 py-0.5 border border-[var(--wf-contrast-border)] text-[var(--wf-contrast-muted)]">
                      {p.tag}
                    </span>
                  </div>
                  <h3 className="font-[var(--font-headline)] font-bold text-lg uppercase tracking-tight mb-2.5">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--wf-contrast-muted)]">
                    {p.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum & Courses Section */}
      <section className="bg-[var(--wf-bg)] border-b border-[var(--wf-border)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-ink-subtle)] block mb-3">
                02 / CURRICULUM &amp; FEES (₹ INR)
              </span>
              <h2 className="font-[var(--font-headline)] font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-[var(--wf-ink)]">
                FLAGSHIP PROGRAMS
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter courses by level">
              {LEVELS.map((lvl) => {
                const active = levelFilter === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setLevelFilter(lvl)}
                    className={`px-3.5 py-2 font-[var(--font-mono)] text-xs uppercase tracking-widest border transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-bold'
                        : 'border-[var(--wf-border)] text-[var(--wf-ink-muted)] hover:border-[var(--wf-border-strong)] hover:text-[var(--wf-ink)]'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredCourses.map((course) => {
              const isExpanded = expandedCourseId === course.id;
              const isSelected = selectedCourseId === course.id;
              return (
                <article
                  key={course.id}
                  className={`border bg-[var(--wf-surface)] flex flex-col justify-between transition-colors ${
                    isSelected
                      ? 'border-[var(--wf-border-strong)]'
                      : 'border-[var(--wf-border)] hover:border-[var(--wf-ink-subtle)]'
                  }`}
                >
                  <div className="p-6 md:p-8 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--wf-ink-subtle)]">
                        {course.code} • {course.level.toUpperCase()}
                      </span>
                      <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] px-2.5 py-1 border border-[var(--wf-border)] text-[var(--wf-ink)]">
                        {course.duration}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-[var(--font-headline)] text-2xl font-extrabold uppercase tracking-tight text-[var(--wf-ink)]">
                        {course.title}
                      </h3>
                      <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-wider text-[var(--wf-ink-muted)] mt-1">
                        {course.mode}
                      </p>
                    </div>

                    <p className="text-sm text-[var(--wf-ink-muted)] leading-relaxed">
                      {course.summary}
                    </p>

                    <div className="border-t border-[var(--wf-border)] pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCourseId(isExpanded ? null : course.id)
                        }
                        className="w-full flex items-center justify-between font-[var(--font-mono)] text-xs uppercase tracking-[0.16em] text-[var(--wf-ink)] cursor-pointer"
                      >
                        <span>
                          {isExpanded ? 'Hide Syllabus Modules' : `View ${course.modules.length} Syllabus Modules`}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <ul className="mt-4 space-y-2 border-t border-[var(--wf-border)]/60 pt-4">
                          {course.modules.map((mod, mIdx) => (
                            <li
                              key={mod}
                              className="font-[var(--font-mono)] text-xs text-[var(--wf-ink)] flex items-start gap-2.5"
                            >
                              <span className="text-[var(--wf-ink-subtle)]">
                                0{mIdx + 1}.
                              </span>
                              <span>{mod}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[var(--wf-ink-subtle)] pt-2 border-t border-[var(--wf-border)]">
                      GEAR &amp; TOOLS: {course.tools}
                    </p>
                  </div>

                  <div className="px-6 md:px-8 pb-6 md:pb-8 pt-4 border-t border-[var(--wf-border)] flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--wf-ink-subtle)] block">
                        Program Fee
                      </span>
                      <span className="font-[var(--font-headline)] text-2xl font-extrabold text-[var(--wf-ink)]">
                        {formatInr(course.feeInr)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectCourseForEnroll(course.id)}
                      className={`px-6 py-3 font-[var(--font-mono)] text-xs font-bold uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)]'
                          : 'border-[var(--wf-border-strong)] text-[var(--wf-ink)] hover:bg-[var(--wf-cta-bg)] hover:text-[var(--wf-cta-ink)]'
                      }`}
                    >
                      {isSelected ? 'Selected • Enroll ↓' : 'Apply / Enroll →'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academy Admission / Enrollment Form */}
      <section id="academy-enroll" className="bg-[var(--wf-bg-deep)] border-b border-[var(--wf-border)] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-ink-subtle)] mb-2">
                03 / ADMISSIONS &amp; COUNSELING
              </p>
              <h2 className="font-[var(--font-headline)] text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-[var(--wf-ink)]">
                APPLY TO WAVEFORM ACADEMY
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 border border-[var(--wf-border)] bg-[var(--wf-surface)] px-4 py-2">
              <GraduationCap className="w-4 h-4 text-[var(--wf-ink)]" />
              <span className="font-[var(--font-mono)] text-[11px] tracking-[0.16em] uppercase text-[var(--wf-ink)]">
                LIMITED 8 SEATS PER BATCH
              </span>
            </div>
          </div>

          <div className="border border-[var(--wf-border)] bg-[var(--wf-surface)] p-6 md:p-10">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <label className="block font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-ink-subtle)] mb-2">
                    1. Select Course
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {courses.map((c) => {
                      const active = selectedCourse?.id === c.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setSelectedCourseId(c.id)}
                          className={`p-3.5 text-left border transition-colors cursor-pointer ${
                            active
                              ? 'border-[var(--wf-border-strong)] bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)]'
                              : 'border-[var(--wf-border)] bg-[var(--wf-bg-deep)] text-[var(--wf-ink)] hover:border-[var(--wf-border-strong)]'
                          }`}
                        >
                          <span className="font-[var(--font-headline)] text-xs font-bold block">
                            {c.title}
                          </span>
                          <span
                            className={`font-[var(--font-mono)] text-[11px] mt-1 block ${
                              active ? 'opacity-80' : 'text-[var(--wf-ink-subtle)]'
                            }`}
                          >
                            {c.duration} • {formatInr(c.feeInr)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="batch-select"
                    className="block font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-ink-subtle)] mb-2"
                  >
                    2. Preferred Batch Timing
                  </label>
                  <select
                    id="batch-select"
                    value={batchType}
                    onChange={(e) => setBatchType(e.target.value)}
                    className="w-full bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] text-[var(--wf-ink)] px-4 py-2.5 font-[var(--font-mono)] text-xs focus:border-[var(--wf-border-strong)] focus:outline-none"
                  >
                    {BATCH_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="student-name"
                      className="block font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-ink-subtle)] mb-2"
                    >
                      3. Full Name *
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] text-[var(--wf-ink)] px-4 py-2.5 text-sm focus:border-[var(--wf-border-strong)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="student-email"
                      className="block font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-ink-subtle)] mb-2"
                    >
                      4. Email *
                    </label>
                    <input
                      id="student-email"
                      type="email"
                      required
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] text-[var(--wf-ink)] px-4 py-2.5 text-sm focus:border-[var(--wf-border-strong)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="student-phone"
                      className="block font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-ink-subtle)] mb-2"
                    >
                      5. Phone / WhatsApp *
                    </label>
                    <input
                      id="student-phone"
                      type="tel"
                      required
                      value={studentPhone}
                      onChange={(e) => setStudentPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] text-[var(--wf-ink)] px-4 py-2.5 text-sm focus:border-[var(--wf-border-strong)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="student-goals"
                    className="block font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-ink-subtle)] mb-2"
                  >
                    6. Musical Background &amp; Goals (Optional)
                  </label>
                  <textarea
                    id="student-goals"
                    rows={2}
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    placeholder="Beginner / Beatmaker / Singer / Guitarist — what do you want to master?"
                    className="w-full bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] text-[var(--wf-ink)] px-4 py-2.5 text-sm focus:border-[var(--wf-border-strong)] focus:outline-none"
                  />
                </div>
              </div>

              {/* Right Summary Card */}
              <div className="lg:col-span-5 bg-[var(--wf-bg-deep)] border border-[var(--wf-border)] p-6 md:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div className="border-b border-[var(--wf-border)] pb-4">
                    <p className="font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-ink-subtle)]">
                      ADMISSION SUMMARY
                    </p>
                    <h3 className="font-[var(--font-headline)] text-xl font-bold text-[var(--wf-ink)] mt-1">
                      {selectedCourse?.title}
                    </h3>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-[var(--wf-ink-muted)]">Campus</span>
                      <span className="font-[var(--font-mono)] text-xs text-[var(--wf-ink)]">
                        Patna, Bihar, India
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[var(--wf-ink-muted)]">Duration</span>
                      <span className="font-[var(--font-mono)] text-xs text-[var(--wf-ink)]">
                        {selectedCourse?.duration}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[var(--wf-ink-muted)]">Batch</span>
                      <span className="font-[var(--font-mono)] text-xs text-[var(--wf-ink)] text-right">
                        {batchType}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[var(--wf-ink-muted)]">Certification</span>
                      <span className="font-[var(--font-mono)] text-xs text-[var(--wf-ink)]">
                        Included
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-[var(--wf-border)] pt-5 flex items-baseline justify-between">
                    <span className="font-[var(--font-mono)] text-xs uppercase tracking-widest text-[var(--wf-ink-subtle)]">
                      Program Fee
                    </span>
                    <span className="font-[var(--font-headline)] text-3xl font-extrabold text-[var(--wf-ink)]">
                      {selectedCourse ? formatInr(selectedCourse.feeInr) : '—'}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold tracking-[0.2em] uppercase hover:opacity-85 transition-opacity cursor-pointer"
                >
                  Submit Academy Application
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Academy FAQ */}
      <section className="bg-[var(--wf-bg)] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="mb-10">
            <span className="font-[var(--font-mono)] text-xs tracking-[0.25em] uppercase text-[var(--wf-ink-subtle)] block mb-2">
              04 / QUESTIONS
            </span>
            <h2 className="font-[var(--font-headline)] text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-[var(--wf-ink)]">
              ACADEMY FAQ
            </h2>
          </div>

          <div className="border border-[var(--wf-border)] bg-[var(--wf-surface)] divide-y divide-[var(--wf-border)]">
            {ACADEMY_FAQS.map((faq, idx) => {
              const open = openFaqIdx === idx;
              return (
                <div key={faq.q} className="p-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(open ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-[var(--font-headline)] text-base font-bold text-[var(--wf-ink)]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[var(--wf-ink)] transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="text-sm text-[var(--wf-ink-muted)] leading-relaxed mt-3">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-Website Confirmation Modal for Academy Enrollment */}
      {submittedApp && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSubmittedApp(null)}
        >
          <div
            className="w-full max-w-lg border border-[var(--wf-border-strong)] bg-[var(--wf-bg-deep)] p-7 md:p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--wf-border)] pb-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" />
                </span>
                <div>
                  <span className="font-[var(--font-mono)] text-[10px] tracking-[0.22em] uppercase text-[var(--wf-ink-subtle)] block">
                    ADMISSION REFERENCE • {submittedApp.refId}
                  </span>
                  <h2 className="font-[var(--font-headline)] text-xl font-extrabold uppercase text-[var(--wf-ink)]">
                    Application Submitted
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedApp(null)}
                aria-label="Close modal"
                className="p-1.5 border border-[var(--wf-border)] text-[var(--wf-ink-muted)] hover:text-[var(--wf-ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-[var(--wf-ink-muted)]">
              <p>
                Thank you, <strong className="text-[var(--wf-ink)]">{studentName}</strong>. Your
                application for <strong className="text-[var(--wf-ink)]">{submittedApp.courseTitle}</strong>{' '}
                ({formatInr(submittedApp.feeInr)}) has been logged with Waveform Academy Patna.
              </p>
              <a
                href={`mailto:${content.socials.email}?subject=${encodeURIComponent(
                  `Waveform Academy Application [${submittedApp.refId}] — ${submittedApp.courseTitle}`,
                )}&body=${encodeURIComponent(
                  `Ref: ${submittedApp.refId}\nStudent: ${studentName}\nEmail: ${studentEmail}\nPhone: ${studentPhone}\nCourse: ${submittedApp.courseTitle}\nFee: ${formatInr(submittedApp.feeInr)}\nBatch: ${batchType}\nGoals: ${goals || 'None'}`,
                )}`}
                className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs uppercase tracking-wider text-[var(--wf-ink)] underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Copy to {content.socials.email}</span>
              </a>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSubmittedApp(null)}
                className="px-6 py-3 bg-[var(--wf-cta-bg)] text-[var(--wf-cta-ink)] font-[var(--font-mono)] text-xs font-bold uppercase tracking-[0.18em] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
