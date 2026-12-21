"use client";

import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { experiences, type ExperienceItem } from "@/data/portfolio";
import { PerspectiveReveal, Reveal, Tilt3DCard } from "./MotionPrimitives";

interface ExperienceShowcaseProps {
  onSelectExperience: (item: ExperienceItem) => void;
}

export function ExperienceShowcase({
  onSelectExperience,
}: ExperienceShowcaseProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="w-full border-t border-hairline bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-rosso" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-subtle">
                Track Record
              </p>
            </div>
            <h2
              id="experience-heading"
              className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-bold uppercase leading-[0.94] tracking-[0.02em] text-ink"
            >
              Experience &amp; Roles
            </h2>
          </div>
          <p className="max-w-[360px] text-[13.5px] leading-relaxed text-ink-muted">
            Active positions across media, business operations, and international Model United Nations delegations.
          </p>
        </Reveal>

        {/* Sharp Ferrari-style asymmetric editorial dossier grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {experiences.map((item, idx) => {
            const isHeroSpan = idx === 2;
            const spanClass = isHeroSpan
              ? "md:col-span-2 lg:col-span-12"
              : idx < 2
              ? "lg:col-span-6"
              : "lg:col-span-6";

            return (
              <PerspectiveReveal key={item.slug} delay={idx * 0.05} className={spanClass}>
                <Tilt3DCard maxTilt={isHeroSpan ? 3.5 : 6} glareOpacity={isHeroSpan ? 0.18 : 0.28}>
                <article
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-hairline p-6 transition-colors duration-200 hover:border-rosso sm:p-8 ${
                    isHeroSpan
                      ? "bg-gradient-to-br from-[#121218] via-[#0B0B0F] to-[#1D0709] text-white"
                      : "bg-surface-alt text-ink"
                  }`}
                >
                  {/* Sharp Rosso -> Giallo top hover accent */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[3px] w-0 bg-gradient-to-r from-rosso via-giallo to-rosso transition-all duration-300 group-hover:w-full"
                  />

                  {/* Subtle large background chassis number */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-5 right-4 select-none font-display text-[7rem] font-bold leading-none transition-transform duration-500 group-hover:-translate-y-2 ${
                      isHeroSpan ? "text-white/[0.04]" : "text-ink/[0.04]"
                    }`}
                  >
                    {item.index}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-[12px] font-semibold tabular-nums ${
                            isHeroSpan ? "text-rosso-bright" : "text-rosso"
                          }`}
                        >
                          {item.index}
                        </span>
                        <span
                          className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                            isHeroSpan ? "text-white/60" : "text-ink-subtle"
                          }`}
                        >
                          {item.category} · {item.employmentType}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {item.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 border border-rosso/50 bg-rosso/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-rosso-bright">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 bg-rosso-bright"
                            />
                            Active
                          </span>
                        )}
                        <span
                          className={`font-mono text-[11.5px] tabular-nums ${
                            isHeroSpan ? "text-white/65" : "text-ink-subtle"
                          }`}
                        >
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`mt-6 ${
                        isHeroSpan
                          ? "lg:grid lg:grid-cols-12 lg:items-end lg:gap-10"
                          : ""
                      }`}
                    >
                      <div className={isHeroSpan ? "lg:col-span-7" : ""}>
                        <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold uppercase leading-[0.98] tracking-[0.02em]">
                          {item.role}
                        </h3>
                        <p
                          className={`mt-2 font-display text-[17px] font-medium uppercase tracking-[0.08em] ${
                            isHeroSpan ? "text-white/75" : "text-ink-muted"
                          }`}
                        >
                          {item.organization}
                        </p>
                        <p
                          className={`mt-1.5 text-[12.5px] ${
                            isHeroSpan ? "text-white/55" : "text-ink-subtle"
                          }`}
                        >
                          {item.location} · {item.mode} · {item.duration}
                        </p>
                      </div>

                      <div className={isHeroSpan ? "mt-5 lg:col-span-5 lg:mt-0" : "mt-4"}>
                        <p
                          className={`text-[14.5px] leading-[1.68] ${
                            isHeroSpan ? "text-white/75" : "text-ink-muted"
                          }`}
                        >
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-5 border-t border-current/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <ul className="flex flex-wrap gap-1.5">
                      {item.skills.map((skill) => (
                        <li
                          key={skill}
                          className={`border px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] ${
                            isHeroSpan
                              ? "border-white/15 bg-white/5 text-white/80"
                              : "border-hairline bg-surface text-ink-muted"
                          }`}
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>

                    <div className="flex shrink-0 items-center gap-4">
                      <Link
                        href={`/experience/${item.slug}`}
                        className={`inline-flex items-center gap-1 text-[11.5px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                          isHeroSpan
                            ? "text-white/80 hover:text-rosso-bright"
                            : "text-ink hover:text-rosso"
                        }`}
                      >
                        <span>Full page</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => onSelectExperience(item)}
                        aria-label={`Open dossier for ${item.role} at ${item.organization}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-rosso px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-rosso-hover"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                        <span>Dossier</span>
                      </button>
                    </div>
                  </div>
                </article>
                </Tilt3DCard>
              </PerspectiveReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
