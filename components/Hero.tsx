"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, Flame, Gauge, MapPin, Zap } from "lucide-react";
import { profile } from "@/data/portfolio";
import type { SceneMode } from "./Ferrari3DScene";
import { HeroEntrance } from "./MotionPrimitives";

const Ferrari3DScene = dynamic(
  () => import("./Ferrari3DScene").then((mod) => mod.Ferrari3DScene),
  { ssr: false }
);

interface HeroProps {
  onOpenContact: () => void;
}

const MODE_OPTIONS: {
  id: SceneMode;
  label: string;
  icon: typeof Gauge;
}[] = [
  { id: "cruise", label: "Cruise", icon: Gauge },
  { id: "aero", label: "Aero", icon: Zap },
  { id: "overdrive", label: "Overdrive", icon: Flame },
];

export function Hero({ onOpenContact }: HeroProps) {
  const [sceneMode, setSceneMode] = useState<SceneMode>("aero");

  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden bg-[#06060A] text-white"
    >
      {/* Full-bleed interactive Three.js Ferrari wind-tunnel centerpiece */}
      <Ferrari3DScene mode={sceneMode} />

      {/* Subtle directional vignette so left typography pops over open 3D stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_22%_48%,rgba(6,6,10,0.82)_0%,rgba(6,6,10,0.28)_52%,rgba(6,6,10,0.58)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-[-10%] z-[1] h-[500px] w-[500px] rounded-full bg-rosso/[0.16] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-14 right-[4%] z-[1] h-[380px] w-[380px] rounded-full bg-giallo/[0.1] blur-[130px]"
      />

      {/* Open asymmetric hero layout — right half showcases unobstructed 3D sculpture */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] flex-1 items-center gap-10 px-5 pb-12 pt-14 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-16">
        {/* Left bold editorial typography column */}
        <div className="lg:col-span-7">
          <HeroEntrance delay={0.02}>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/45 px-4 py-1.5 backdrop-blur-md">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-giallo shadow-[0_0_12px_#f5c518]"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
                {profile.availabilityNote}
              </span>
            </div>
          </HeroEntrance>

          <HeroEntrance delay={0.06}>
            <h1 className="mt-6 font-display text-[clamp(4.4rem,12vw,9.2rem)] font-bold uppercase leading-[0.83] tracking-[0.01em] text-white drop-shadow-[0_18px_48px_rgba(0,0,0,0.75)]">
              <span className="block">{profile.name.split(" ")[0]}</span>
              <span className="bg-gradient-to-r from-giallo via-rosso-bright to-rosso bg-clip-text text-transparent">
                {profile.name.split(" ").slice(1).join(" ")}
              </span>
            </h1>
          </HeroEntrance>

          <HeroEntrance delay={0.1}>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold uppercase tracking-[0.12em] text-white/90">
              <span>{profile.headline}</span>
              <span aria-hidden="true" className="text-giallo">
                /
              </span>
              <span className="inline-flex items-center gap-1.5 text-white/75">
                <MapPin className="h-4 w-4 text-rosso-bright" strokeWidth={2} />
                {profile.location}
              </span>
            </p>
          </HeroEntrance>

          <HeroEntrance delay={0.14}>
            <p className="mt-6 max-w-[520px] text-[15.5px] leading-[1.72] text-white/78 sm:text-[16.5px]">
              {profile.bioShort}
            </p>
          </HeroEntrance>

          <HeroEntrance delay={0.18}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#experience"
                className="group inline-flex items-center gap-3 rounded-full bg-rosso px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_32px_rgba(239,26,45,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-rosso-hover hover:shadow-[0_0_46px_rgba(255,47,66,0.8)]"
              >
                <span>Explore Dossier</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </a>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center rounded-full border border-white/35 bg-black/40 px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-giallo hover:text-giallo"
              >
                Get in Touch
              </button>
            </div>
          </HeroEntrance>

          {/* Interactive Ferrari Manettino-inspired 3D Drive Mode Selector */}
          <HeroEntrance delay={0.22}>
            <div className="mt-10 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-black/50 p-1.5 backdrop-blur-xl">
              <span className="px-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
                3D Mode
              </span>
              {MODE_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = sceneMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSceneMode(opt.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] transition-all duration-200 ${
                      active
                        ? "bg-gradient-to-r from-rosso to-[#ff3b4d] text-white shadow-[0_0_18px_rgba(239,26,45,0.6)]"
                        : "text-white/65 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className="h-3 w-3" strokeWidth={2.2} />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </HeroEntrance>
        </div>

        {/* Right open spacer on desktop so the 3D sculpture breathes unobstructed */}
        <div className="hidden lg:col-span-5 lg:flex lg:min-h-[380px] lg:items-end lg:justify-end">
          <div className="rounded-2xl border border-white/15 bg-black/45 px-4 py-3 backdrop-blur-md">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-giallo">
              Move cursor · Switch 3D Mode
            </p>
            <p className="mt-0.5 text-[11.5px] text-white/65">
              Interactive WebGL Wind-Tunnel Stage
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Ferrari telemetry bar — 100% real profile figures */}
      <div className="relative z-10 border-t border-white/15 bg-[#06060A]/82 backdrop-blur-xl">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 divide-y divide-white/10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {profile.telemetryHighlights.map((item) => (
            <div
              key={item.label}
              className="group relative px-5 py-5 transition-colors duration-200 hover:bg-white/[0.04] sm:px-6 lg:px-8 lg:py-6"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] w-0 bg-gradient-to-r from-rosso via-giallo to-rosso transition-all duration-300 group-hover:w-full"
              />
              <p className="font-display text-[clamp(2rem,3.4vw,2.85rem)] font-bold leading-none tracking-[0.02em] text-white tabular-nums">
                {item.value}
              </p>
              <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-rosso-bright">
                {item.label}
              </p>
              <p className="mt-1 text-[12px] leading-snug text-white/60">
                {item.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
