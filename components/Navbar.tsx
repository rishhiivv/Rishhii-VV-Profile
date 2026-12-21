"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";
import { FERRARI_EASE, TelemetryScrollBar } from "./MotionPrimitives";

interface NavbarProps {
  onOpenContact?: () => void;
}

export function Navbar({ onOpenContact }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const resolveHref = (href: string) => (isHome ? href : `/${href}`);

  const handleContactClick = () => {
    setMobileOpen(false);
    if (onOpenContact) {
      onOpenContact();
    } else {
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? "ferrari-nav-blur border-b border-hairline"
          : "bg-[#080809]/90 backdrop-blur-md border-b border-white/10"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Minimal Scuderia-style shield monogram + wordmark */}
        <Link
          href="/"
          className={`group flex items-center gap-3 transition-opacity hover:opacity-85 ${
            scrolled ? "text-ink" : "text-white"
          }`}
        >
          <span
            aria-hidden="true"
            className="relative flex h-8 w-7 items-center justify-center border border-[#F5C518]/80 bg-[#0B0B0C] text-[10px] font-bold tracking-tight text-white [clip-path:polygon(0_0,100%_0,100%_74%,50%_100%,0_74%)]"
          >
            <span className="font-display text-[12px] font-bold tracking-[0.04em] -mt-0.5">
              RV
            </span>
          </span>
          <span className="font-display text-[19px] font-semibold uppercase tracking-[0.14em]">
            {profile.name}
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={resolveHref(item.href)}
                className={`text-[11.5px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  scrolled
                    ? "text-ink-muted hover:text-rosso"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className={`flex h-9 w-9 items-center justify-center border transition-colors ${
              scrolled
                ? "border-hairline text-ink-muted hover:border-hairline-strong hover:text-ink"
                : "border-white/20 text-white/80 hover:border-white/50 hover:text-white"
            }`}
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" strokeWidth={1.75} />
            ) : (
              <Moon className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
          </button>

          {onOpenContact ? (
            <button
              type="button"
              onClick={handleContactClick}
              className="hidden rounded-full bg-rosso px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_20px_rgba(220,0,0,0.35)] transition-all hover:bg-rosso-hover hover:shadow-[0_0_28px_rgba(239,26,45,0.55)] sm:inline-flex"
            >
              Inquire
            </button>
          ) : (
            <Link
              href="/#contact"
              className="hidden rounded-full bg-rosso px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_20px_rgba(220,0,0,0.35)] transition-all hover:bg-rosso-hover sm:inline-flex"
            >
              Inquire
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`flex h-9 w-9 items-center justify-center border lg:hidden ${
              scrolled
                ? "border-hairline text-ink"
                : "border-white/20 text-white"
            }`}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </nav>

      {/* Glowing Ferrari RPM tachometer scroll gauge */}
      <TelemetryScrollBar />

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: FERRARI_EASE }}
            className="overflow-hidden border-b border-white/10 bg-[#0B0B0C] text-white lg:hidden"
          >
            <div className="mx-auto flex max-w-[1360px] flex-col px-5 pb-6 pt-3 sm:px-8">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={resolveHref(item.href)}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/10 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-white/85 transition-colors hover:text-rosso-bright"
                >
                  {item.label}
                </a>
              ))}
              {onOpenContact ? (
                <button
                  type="button"
                  onClick={handleContactClick}
                  className="mt-5 w-full bg-rosso px-5 py-3 text-[11.5px] font-semibold uppercase tracking-[0.2em] text-white"
                >
                  Inquire
                </button>
              ) : (
                <Link
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-5 block w-full bg-rosso px-5 py-3 text-center text-[11.5px] font-semibold uppercase tracking-[0.2em] text-white"
                >
                  Inquire
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
