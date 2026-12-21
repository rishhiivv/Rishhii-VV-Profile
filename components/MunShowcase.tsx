"use client";

import { munConferences } from "@/data/portfolio";
import { PerspectiveReveal, Reveal, Tilt3DCard } from "./MotionPrimitives";

export function MunShowcase() {
  return (
    <section
      id="mun"
      aria-labelledby="mun-heading"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#070709] py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="carbon-weave pointer-events-none absolute inset-0 opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-rosso/[0.1] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-rosso" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-giallo">
                Diplomacy Circuit · 04 Conferences
              </p>
            </div>
            <h2
              id="mun-heading"
              className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.25rem)] font-bold uppercase leading-[0.94] tracking-[0.02em] text-white"
            >
              Model United Nations
            </h2>
          </div>
          <p className="max-w-[360px] text-[13.5px] leading-relaxed text-white/65">
            Four conferences building rhetoric, research discipline, negotiation, and collaborative resolution drafting.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {munConferences.map((conf, idx) => (
            <PerspectiveReveal key={conf.shortName} delay={idx * 0.06}>
              <Tilt3DCard maxTilt={8} glareOpacity={0.24}>
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-[#131319] to-[#0B0B0F] p-6 transition-colors duration-200 hover:border-rosso sm:p-7">
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] ${
                      conf.hasFullDetails
                        ? "bg-gradient-to-r from-rosso via-giallo to-rosso"
                        : "bg-white/20"
                    }`}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11.5px] font-bold text-giallo tabular-nums">
                        ROUND {conf.index}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/55 tabular-nums">
                        {conf.year}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-[26px] font-bold uppercase leading-[1.02] tracking-[0.025em] text-white">
                      {conf.shortName}
                    </h3>

                    {conf.committee && (
                      <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-rosso-bright">
                        Committee · {conf.committee}
                      </p>
                    )}

                    {conf.topic && (
                      <p className="mt-1.5 text-[13px] font-medium text-white/90">
                        {conf.topic}
                      </p>
                    )}

                    <p className="mt-4 text-[13.5px] leading-[1.68] text-white/68">
                      {conf.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
                    <span>{conf.role}</span>
                    <span>{conf.location}</span>
                  </div>
                </article>
              </Tilt3DCard>
            </PerspectiveReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
