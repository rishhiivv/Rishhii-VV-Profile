"use client";

import { education } from "@/data/portfolio";
import { PerspectiveReveal, Reveal } from "./MotionPrimitives";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="w-full border-t border-hairline bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky left heading */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-rosso" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-subtle">
                Academic Foundation
              </p>
            </div>
            <h2
              id="education-heading"
              className="mt-4 font-display text-[clamp(2.4rem,4.5vw,3.5rem)] font-bold uppercase leading-[0.94] tracking-[0.02em] text-ink"
            >
              Education
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.7] text-ink-muted">
              Long-term foundation at CS Academy, Erode — combining sciences, mathematics, business administration, entrepreneurship, and artificial intelligence.
            </p>
          </Reveal>

          {/* Right column entries with glowing Rosso timeline rail */}
          <div className="lg:col-span-8">
            <ol className="relative space-y-6 border-l-2 border-rosso/35 pl-6 sm:pl-10">
              {education.map((entry, idx) => (
                <li key={entry.id} className="relative">
                  {/* Glowing node dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] top-8 h-3 w-3 rounded-full border-2 sm:-left-[47px] ${
                      entry.isCurrent
                        ? "border-giallo bg-rosso shadow-[0_0_12px_#ef1a2d]"
                        : "border-rosso bg-surface"
                    }`}
                  />
                  <PerspectiveReveal delay={idx * 0.06}>
                    <div className="grid gap-5 rounded-2xl border border-hairline bg-surface-alt p-6 transition-colors hover:border-rosso sm:grid-cols-12 sm:gap-8 sm:p-8">
                    <div className="sm:col-span-4">
                      <p className="font-mono text-[13px] font-semibold text-ink tabular-nums">
                        {entry.period}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {entry.isCurrent ? (
                          <span className="border border-rosso/50 bg-rosso/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-rosso">
                            Current
                          </span>
                        ) : (
                          <span className="border border-hairline bg-surface-alt px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                            Completed
                          </span>
                        )}
                      </div>

                      {entry.grade && (
                        <div className="mt-5 border-l-2 border-rosso pl-3">
                          <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                            Result
                          </p>
                          <p className="mt-0.5 font-display text-[22px] font-bold uppercase tracking-[0.04em] text-ink tabular-nums">
                            {entry.grade}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="sm:col-span-8">
                      <h3 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold uppercase leading-[1] tracking-[0.025em] text-ink">
                        {entry.institution}
                      </h3>
                      <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-rosso">
                        {entry.track}
                      </p>

                      <div className="mt-5">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">
                          Subjects
                        </p>
                        <ul className="mt-2.5 flex flex-wrap gap-1.5">
                          {entry.subjects.map((subject) => (
                            <li
                              key={subject}
                              className="border border-hairline bg-surface-alt px-3 py-1 text-[12px] font-medium text-ink"
                            >
                              {subject}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {entry.activities && entry.activities.length > 0 && (
                        <div className="mt-5">
                          <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">
                            Activities &amp; Societies
                          </p>
                          <p className="mt-1.5 text-[14.5px] text-ink-muted">
                            {entry.activities.join(" · ")}
                          </p>
                        </div>
                      )}
                    </div>
                    </div>
                  </PerspectiveReveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
