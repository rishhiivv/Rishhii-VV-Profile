"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

interface FooterProps {
  onOpenContact?: () => void;
}

export function Footer({ onOpenContact }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement("input");
      input.value = profile.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer
      id="contact"
      className="w-full border-t-2 border-t-rosso bg-[#080809] pt-20 pb-12 text-white sm:pt-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col gap-10 border-b border-white/12 pb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[680px]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-rosso" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-rosso-bright">
                Contact
              </p>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold uppercase leading-[0.92] tracking-[0.02em] text-white">
              Let&apos;s build something meaningful.
            </h2>
            <p className="mt-5 max-w-[500px] text-[15px] leading-relaxed text-white/65">
              Open to competitions, collaborative projects, business &amp; tech discussions, and student initiatives.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-col lg:items-stretch xl:flex-row">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-rosso px-6 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_24px_rgba(220,0,0,0.38)] transition-all hover:bg-rosso-hover hover:shadow-[0_0_32px_rgba(239,26,45,0.58)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2} />
                  <span>Copied {profile.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Copy {profile.email}</span>
                </>
              )}
            </button>

            {onOpenContact ? (
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-giallo hover:bg-white/10"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Send a Message</span>
              </button>
            ) : (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-giallo hover:bg-white/10"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Email Directly</span>
              </a>
            )}
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 text-[11.5px] font-medium uppercase tracking-[0.16em] text-white/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-white/80 transition-colors hover:text-rosso-bright"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3.5 w-3.5"
              >
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 10.17H5.67V18.33H8.34V10.17ZM7 5.67A1.56 1.56 0 1 0 7 8.79A1.56 1.56 0 1 0 7 5.67ZM18.33 13.54C18.33 10.97 16.96 9.78 15.13 9.78C13.66 9.78 13 10.59 12.63 11.16V10.17H9.97C10 10.92 9.97 18.33 9.97 18.33H12.63V13.77C12.63 13.52 12.65 13.28 12.72 13.1C12.92 12.6 13.38 12.09 14.14 12.09C15.14 12.09 15.67 12.85 15.67 13.97V18.33H18.33V13.54Z" />
              </svg>
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-white"
            >
              Email
            </a>
            <a href="#top" className="transition-colors hover:text-white">
              Back to Top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
