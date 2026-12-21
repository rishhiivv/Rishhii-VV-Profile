"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { ExperienceItem } from "@/data/portfolio";
import { FERRARI_EASE } from "./MotionPrimitives";
import { ExperienceSpecsView } from "./ExperienceSpecsView";

interface ExperienceModalProps {
  item: ExperienceItem | null;
  onClose: () => void;
}

export function ExperienceModal({ item, onClose }: ExperienceModalProps) {
  const prefersReduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${item.role} dossier`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={
              prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.99 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }
            }
            transition={{ duration: prefersReduced ? 0 : 0.3, ease: FERRARI_EASE }}
            className="relative z-10 flex h-full w-full max-w-[920px] flex-col overflow-hidden border-t-2 border-t-rosso bg-surface shadow-2xl sm:max-h-[90vh] sm:border sm:border-hairline sm:border-t-2 sm:border-t-rosso"
          >
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4 sm:px-8">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-subtle">
                Role Dossier · {item.index}
              </span>
              <div className="flex items-center gap-4">
                <Link
                  href={`/experience/${item.slug}`}
                  className="hidden items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-rosso hover:text-rosso-hover sm:inline-flex"
                >
                  <span>Dedicated Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close role dossier"
                  className="flex h-8 w-8 items-center justify-center border border-hairline bg-surface-alt text-ink transition-colors hover:border-rosso hover:text-rosso"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-8 sm:px-10 sm:py-10">
              <ExperienceSpecsView item={item} mode="modal" />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
