"use client";

import { Award, BookOpen } from "lucide-react";
import { certifications, courses, skillCategories } from "@/data/portfolio";
import { PerspectiveReveal, Reveal, Tilt3DCard } from "./MotionPrimitives";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="w-full border-t border-hairline bg-surface-alt py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Certifications Header */}
        <Reveal className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-rosso" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-subtle">
                Licenses &amp; Certifications
              </p>
            </div>
            <h2
              id="credentials-heading"
              className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-bold uppercase leading-[0.94] tracking-[0.02em] text-ink"
            >
              Credentials &amp; Skills
            </h2>
          </div>
          <p className="max-w-[360px] text-[13.5px] leading-relaxed text-ink-muted">
            Verified credentials and coursework listed on LinkedIn, paired with core applied capabilities.
          </p>
        </Reveal>

        {/* 4 Certifications grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {certifications.map((cert, idx) => (
            <PerspectiveReveal key={cert.id} delay={idx * 0.05}>
              <Tilt3DCard maxTilt={5} glareOpacity={0.22}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-hairline bg-surface p-6 transition-colors duration-200 hover:border-rosso sm:p-7">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-rosso">
                      <Award className="h-4 w-4" strokeWidth={1.75} />
                      <span>{cert.issuer}</span>
                    </div>
                    {cert.issued && (
                      <span className="shrink-0 font-mono text-[11.5px] text-ink-subtle tabular-nums">
                        {cert.issued}
                        {cert.expires ? ` → ${cert.expires}` : ""}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-[25px] font-bold uppercase leading-[1.06] tracking-[0.02em] text-ink">
                    {cert.title}
                  </h3>

                  {cert.credentialId && (
                    <p className="mt-3 font-mono text-[12px] text-ink-muted tabular-nums">
                      CREDENTIAL ID: <span className="font-semibold text-ink">{cert.credentialId}</span>
                    </p>
                  )}

                  {cert.note && (
                    <p className="mt-3 text-[13px] leading-relaxed text-ink-subtle">
                      {cert.note}
                    </p>
                  )}
                </div>

                <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                  {cert.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded border border-hairline bg-surface-alt px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
              </Tilt3DCard>
            </PerspectiveReveal>
          ))}
        </div>

        {/* Courses bar */}
        <Reveal delay={0.12} className="mt-6">
          <div className="flex flex-col gap-4 border border-hairline bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <BookOpen className="h-4 w-4 shrink-0 text-rosso" strokeWidth={1.75} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
                Coursework
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              {courses.map((course) => (
                <p
                  key={course.id}
                  className="text-[14px] font-semibold text-ink"
                >
                  {course.provider} —{" "}
                  <span className="font-normal text-ink-muted">{course.title}</span>
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Skills Matrix — zero fake proficiency percentages */}
        <div className="mt-20 border-t border-hairline pt-16">
          <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-subtle">
                Capabilities Matrix
              </p>
              <h3 className="mt-2 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold uppercase tracking-[0.02em] text-ink">
                Applied Skills
              </h3>
            </div>
            <p className="text-[12.5px] text-ink-subtle">
              Listed directly from roles, MUNs, and certifications
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skillCategories.map((group, idx) => (
              <PerspectiveReveal key={group.id} delay={idx * 0.05}>
                <Tilt3DCard maxTilt={6} glareOpacity={0.2}>
                  <div className="flex h-full flex-col rounded-2xl border border-hairline bg-surface p-6 transition-colors hover:border-rosso">
                    <p className="font-mono text-[11px] font-bold text-rosso tabular-nums">
                      0{idx + 1}
                    </p>
                    <h4 className="mt-2 font-display text-[20px] font-bold uppercase tracking-[0.03em] text-ink">
                      {group.title}
                    </h4>
                    <p className="mt-1 text-[12px] text-ink-subtle">{group.subtitle}</p>
                    <ul className="mt-5 space-y-2 border-t border-hairline pt-4">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-[13.5px] font-medium text-ink"
                        >
                          <span aria-hidden="true" className="h-[2px] w-2.5 shrink-0 bg-rosso/80" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Tilt3DCard>
              </PerspectiveReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
