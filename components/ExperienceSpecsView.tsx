import type { ExperienceItem } from "@/data/portfolio";

interface ExperienceSpecsViewProps {
  item: ExperienceItem;
  mode: "modal" | "page";
}

export function ExperienceSpecsView({ item, mode }: ExperienceSpecsViewProps) {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="border-b border-hairline pb-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[12px] font-semibold text-rosso tabular-nums">
            {item.index}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">
            {item.category} · {item.employmentType}
          </span>
          {item.isCurrent && (
            <span className="border border-rosso/50 bg-rosso/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-rosso">
              Active
            </span>
          )}
        </div>

        {mode === "page" ? (
          <h1 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold uppercase leading-[0.94] tracking-[0.02em] text-ink">
            {item.role}
          </h1>
        ) : (
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-bold uppercase leading-[0.96] tracking-[0.02em] text-ink">
            {item.role}
          </h2>
        )}

        <p className="mt-2 font-display text-[20px] font-medium uppercase tracking-[0.08em] text-ink-muted">
          {item.organization}
        </p>

        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-rosso">
          Overview
        </p>
        <p className="mt-2 max-w-[65ch] text-[15.5px] leading-[1.72] text-ink-muted">
          {item.summary}
        </p>
      </div>

      {/* Telemetry / Metadata Sheet */}
      <div className="border-b border-hairline py-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
          Telemetry Sheet
        </p>
        <dl className="mt-4 grid grid-cols-1 border border-hairline bg-surface-alt sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-b border-hairline p-4 sm:border-r lg:border-b-0">
            <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
              Period
            </dt>
            <dd className="mt-1.5 font-mono text-[13px] font-semibold text-ink tabular-nums">
              {item.period}
            </dd>
          </div>
          <div className="border-b border-hairline p-4 lg:border-b-0 lg:border-r">
            <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
              Duration
            </dt>
            <dd className="mt-1.5 font-mono text-[13px] font-semibold text-ink tabular-nums">
              {item.duration}
            </dd>
          </div>
          <div className="border-b border-hairline p-4 sm:border-b-0 sm:border-r">
            <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
              Location
            </dt>
            <dd className="mt-1.5 text-[13.5px] font-semibold text-ink">
              {item.location}
            </dd>
          </div>
          <div className="p-4">
            <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
              Format
            </dt>
            <dd className="mt-1.5 text-[13.5px] font-semibold text-ink">
              {item.mode}
            </dd>
          </div>
        </dl>
      </div>

      {/* Key Highlights */}
      <div className="grid gap-4 border-b border-hairline py-8 sm:grid-cols-12 sm:gap-8">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-subtle sm:col-span-4">
          Key Highlights
        </h3>
        <ul className="space-y-3 sm:col-span-8">
          {item.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-3 text-[15px] leading-[1.68] text-ink-muted"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 h-[2px] w-4 shrink-0 bg-rosso"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Skills */}
      <div className="grid gap-4 py-8 sm:grid-cols-12 sm:gap-8">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-subtle sm:col-span-4">
          Applied Skills
        </h3>
        <div className="sm:col-span-8">
          <ul className="flex flex-wrap gap-2">
            {item.skills.map((skill) => (
              <li
                key={skill}
                className="border border-hairline bg-surface-alt px-3.5 py-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-ink"
              >
                {skill}
              </li>
            ))}
          </ul>
          {item.note && (
            <p className="mt-5 border-l-2 border-rosso pl-4 text-[13.5px] leading-relaxed text-ink-subtle">
              {item.note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
