import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { experiences, profile } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ExperienceSpecsView } from "@/components/ExperienceSpecsView";

export function generateStaticParams() {
  return experiences.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = experiences.find((entry) => entry.slug === slug);

  if (!item) {
    return { title: "Role not found" };
  }

  return {
    title: `${item.role} — ${item.organization}`,
    description: item.summary,
    openGraph: {
      title: `${item.role} at ${item.organization} | ${profile.name}`,
      description: item.summary,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${item.role} at ${item.organization} | ${profile.name}`,
      description: item.summary,
    },
  };
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = experiences.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  const others = experiences.filter((entry) => entry.slug !== item.slug);

  return (
    <div id="top" className="flex min-h-screen flex-col bg-surface text-ink">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-[960px] px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
          <Link
            href="/#experience"
            className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-rosso transition-colors hover:text-rosso-hover"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
            <span>Back to Experience</span>
          </Link>

          <div className="mt-8 border-t-2 border-t-rosso pt-8">
            <ExperienceSpecsView item={item} mode="page" />
          </div>

          <section
            aria-label="More roles"
            className="mt-16 border-t border-hairline pt-12"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-subtle">
              Other Roles
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  href={`/experience/${other.slug}`}
                  className="group border border-hairline bg-surface-alt p-5 transition-colors hover:border-rosso"
                >
                  <p className="font-mono text-[11px] font-semibold text-rosso tabular-nums">
                    {other.index} · {other.period}
                  </p>
                  <p className="mt-2 font-display text-[21px] font-bold uppercase tracking-[0.025em] text-ink group-hover:text-rosso">
                    {other.role}
                  </p>
                  <p className="mt-0.5 text-[12.5px] font-medium text-ink-muted">
                    {other.organization}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
