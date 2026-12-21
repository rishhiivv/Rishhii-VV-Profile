"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export const FERRARI_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 22,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.58, delay, ease: FERRARI_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface PerspectiveRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Scroll-linked 3D perspective settle-in for bold Ferrari showroom tiles.
 */
export function PerspectiveReveal({
  children,
  className,
  delay = 0,
}: PerspectiveRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`perspective-stage ${className ?? ""}`}>
      <motion.div
        className="h-full"
        initial={{ opacity: 0, y: 28, rotateX: 9, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, delay, ease: FERRARI_EASE }}
        style={{ transformOrigin: "50% 100%" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface HeroEntranceProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function HeroEntrance({
  children,
  className,
  delay = 0,
  y = 18,
}: HeroEntranceProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.52, delay, ease: FERRARI_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Ferrari tachometer-inspired scroll progress strip (White -> Giallo -> Rosso redline).
 */
export function TelemetryScrollBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <div className="relative h-[3px] w-full overflow-hidden bg-white/5">
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="rpm-gradient h-full w-full shadow-[0_0_12px_rgba(239,26,45,0.65)]"
      />
    </div>
  );
}

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glareOpacity?: number;
}

/**
 * Pointer-reactive 3D showroom card with spring physics and glossy clearcoat sheen.
 */
export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 7,
  glareOpacity = 0.22,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const smoothRotateX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 260, damping: 24 });
  const glareBackground = useMotionTemplate`radial-gradient(460px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, ${glareOpacity}), rgba(245, 197, 24, 0.12) 28%, rgba(239, 26, 45, 0.14) 48%, transparent 76%)`;

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateY.set((px - 0.5) * maxTilt * 2);
    rotateX.set((0.5 - py) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleMouseEnter = () => setHovered(true);

  const handleMouseLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="perspective-stage h-full"
    >
      <motion.div
        style={{
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        {/* Dynamic iridescent Rosso-Giallo-White clearcoat sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: glareBackground }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
        />
      </motion.div>
    </div>
  );
}

interface HeroParallaxPortraitProps {
  children: ReactNode;
  className?: string;
}

export function HeroParallaxPortrait({
  children,
  className,
}: HeroParallaxPortraitProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 32]);

  if (prefersReduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

interface KineticMarqueeProps {
  items: string[];
  accent?: "rosso" | "carbon";
  tilt?: boolean;
}

/**
 * High-energy skewed Ferrari pit-lane marquee ribbon dividing major bands.
 */
export function KineticMarquee({
  items,
  accent = "rosso",
  tilt = true,
}: KineticMarqueeProps) {
  const prefersReduced = useReducedMotion();
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-hidden="true"
      className={`relative z-20 w-full overflow-hidden border-y py-4 ${
        accent === "rosso"
          ? "border-giallo/40 bg-gradient-to-r from-[#b8000f] via-rosso to-[#b8000f] text-white shadow-[0_10px_40px_rgba(239,26,45,0.28)]"
          : "border-white/15 bg-[#0D0D12] text-white/90"
      } ${tilt ? "-my-2 -skew-y-1" : ""}`}
    >
      <div
        className={`marquee-track items-center gap-8 ${
          prefersReduced ? "overflow-x-auto" : ""
        }`}
      >
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex shrink-0 items-center gap-8 font-display text-[17px] font-bold uppercase tracking-[0.2em] sm:text-[19px]"
          >
            <span>{item}</span>
            <span
              className={`h-2 w-2 rotate-45 ${
                accent === "rosso" ? "bg-giallo" : "bg-rosso-bright"
              }`}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
