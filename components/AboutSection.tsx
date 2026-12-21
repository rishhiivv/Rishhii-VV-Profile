"use client";

import { languages, profile } from "@/data/portfolio";
import { PerspectiveReveal, Reveal, Tilt3DCard } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="relative w-full overflow-hidden border-t border-hairline bg-surface-alt py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Interactive 3D Scuderia Identity Crest (no portrait photo) */}
          <PerspectiveReveal className="lg:col-span-5">
            <div className="relative">
              <div className="flex items-center justify-between border-b border-hairline pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
                <span>Chassis · 01</span>
                <span className="text-rosso">Erode · India</span>
              </div>

              <Tilt3DCard maxTilt={11} glareOpacity={0.32} className="mt-4">
                <div className="preserve-3d relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#14141C] via-[#09090D] to-[#23060B] p-8 text-white shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
                  {/* Ambient radial showroom glows */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 right-0 h-56 w-56 rounded-full bg-rosso/35 blur-[80px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-16 left-0 h-56 w-56 rounded-full bg-giallo/20 blur-[80px]"
                  />
                  <div
                    aria-hidden="true"
                    className="carbon-weave pointer-events-none absolute inset-0 opacity-60"
                  />

                  {/* Orbiting 3D CSS gyroscope rings */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-[250px] w-[250px] rounded-full border border-giallo/45 shadow-[0_0_24px_rgba(245,197,24,0.2)] [transform:rotateX(62deg)_rotateZ(24deg)] sm:h-[290px] sm:w-[290px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-rosso-bright/50 shadow-[0_0_28px_rgba(239,26,45,0.25)] [transform:rotateY(58deg)_rotateX(-18deg)] sm:h-[325px] sm:w-[325px]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-[200px] w-[200px] rounded-full border border-dashed border-white/25 [transform:translateZ(18px)] sm:h-[230px] sm:w-[230px]"
                  />

                  {/* Floating 3D top metadata chip */}
                  <div className="absolute left-6 right-6 top-6 flex items-center justify-between [transform:translateZ(34px)]">
                    <span className="rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-giallo backdrop-blur-sm">
                      CS Academy
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/75 backdrop-blur-sm">
                      IN / 2026
                    </span>
                  </div>

                  {/* Center floating 3D Scuderia Shield */}
                  <div className="relative z-10 flex h-40 w-36 flex-col items-center justify-center rounded-t-xl border-2 border-giallo/85 bg-gradient-to-b from-[#171720] to-[#09090D] shadow-[0_22px_55px_rgba(239,26,45,0.38),inset_0_0_24px_rgba(245,197,24,0.12)] [clip-path:polygon(0_0,100%_0,100%_74%,50%_100%,0_74%)] [transform:translateZ(56px)] sm:h-44 sm:w-40">
                    <div
                      aria-hidden="true"
                      className="mb-1 h-[3px] w-14 rounded-full bg-gradient-to-r from-rosso via-giallo to-rosso"
                    />
                    <span className="font-display text-[4.1rem] font-bold leading-none tracking-[0.04em] text-white drop-shadow-[0_4px_14px_rgba(239,26,45,0.5)]">
                      RV
                    </span>
                    <span className="mt-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.26em] text-giallo">
                      Erode · TN
                    </span>
                  </div>

                  {/* Bottom floating identity bar */}
                  <div className="absolute inset-x-6 bottom-6 border-t border-white/12 pt-4 text-center [transform:translateZ(30px)]">
                    <p className="font-display text-[22px] font-bold uppercase tracking-[0.08em] text-white">
                      {profile.name}
                    </p>
                    <p className="mt-0.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-rosso-bright">
                      Science · Business · Tech · Diplomacy
                    </p>
                  </div>
                </div>
              </Tilt3DCard>

              {/* Network stats straight from LinkedIn — 3D hover cubes */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                {profile.networkStats.map((stat) => (
                  <Tilt3DCard key={stat.label} maxTilt={8} glareOpacity={0.22}>
                    <div className="rounded-2xl border border-hairline bg-surface p-4 transition-colors hover:border-rosso">
                      <p className="font-display text-[30px] font-bold leading-none text-ink tabular-nums">
                        {stat.value}
                      </p>
                      <p className="mt-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                        {stat.label}
                      </p>
                    </div>
                  </Tilt3DCard>
                ))}
              </div>
            </div>
          </PerspectiveReveal>

          {/* Editorial narrative */}
          <Reveal delay={0.08} className="flex flex-col justify-center lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-rosso" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-subtle">
                About
              </p>
            </div>

            <h2
              id="profile-heading"
              className="mt-4 font-display text-[clamp(2.4rem,5vw,3.75rem)] font-bold uppercase leading-[0.95] tracking-[0.02em] text-ink"
            >
              Science. Business. Technology. Diplomacy.
            </h2>

            <div className="mt-7 space-y-4 text-[15.5px] leading-[1.75] text-ink-muted sm:text-[16.5px]">
              {profile.bioParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            {/* Focus domains */}
            <div className="mt-9 border-t border-hairline pt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
                Core Disciplines
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-hairline bg-surface px-4 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-rosso hover:text-rosso"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div className="mt-8 border-t border-hairline pt-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
                  Languages
                </p>
                <span className="text-[12px] text-ink-subtle">
                  Plus 2 additional languages listed on LinkedIn
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between rounded-xl border border-hairline bg-surface px-4 py-3.5 transition-colors hover:border-rosso"
                  >
                    <span className="font-display text-[17px] font-bold uppercase tracking-[0.06em] text-ink">
                      {lang.name}
                    </span>
                    <span className="text-[12px] text-ink-muted">
                      {lang.proficiency}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
