import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck, Wifi, Server, MapPin } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import HeroNetworkSculpture from "./HeroNetworkSculpture";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type HeroBoardFrameProps = {
  tag?: string;
  locationLine?: string;
  title: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;
const CUBIC = [0.215, 0.61, 0.355, 1] as const;

export default function HeroBoardFrame({
  locationLine = "Based in Ajman, UAE • Support by arrangement",
  title,
  description,
  primaryButton,
  secondaryButton,
  introDelay = 0.2,
  ariaLabel,
  className,
}: HeroBoardFrameProps) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Split title for character reveal
  const words = title.trim().split(/\s+/);

  return (
    <section
      ref={sectionRef}
      data-scene
      aria-label={ariaLabel ?? "Hero"}
      className={cn(
        "relative z-[2] bg-background pt-[clamp(6.5rem,10vw,8.5rem)] pb-[var(--section-space)] text-foreground overflow-hidden",
        className,
      )}
    >
      {/* Background SVG Dial & Crosshair Accents */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 1.2 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: CUBIC, delay: 0.1 }}
        className="pointer-events-none absolute left-1/2 top-[42%] z-0 size-[min(85vw,48rem)] -translate-x-1/2 -translate-y-1/2 text-border/40"
      >
        <svg viewBox="0 0 700 700" fill="none" className="size-full overflow-visible">
          <circle cx="350" cy="350" r="345" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
          <circle cx="350" cy="350" r="240" stroke="currentColor" strokeWidth="1" strokeDasharray="4 8" strokeOpacity="0.15" />
          <path d="M350 5 L350 695" stroke="currentColor" strokeWidth="1" strokeOpacity="0.15" />
          <path d="M5 350 L695 350" stroke="currentColor" strokeWidth="1" strokeOpacity="0.15" />
          <path d="M106 106 L594 594" stroke="currentColor" strokeWidth="1" strokeOpacity="0.08" />
          <path d="M594 106 L106 594" stroke="currentColor" strokeWidth="1" strokeOpacity="0.08" />
        </svg>
      </motion.div>

      {/* Floating Infrastructure Badges */}
      {!reduce && (
        <>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 0.9, y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.8 }}
            className="pointer-events-none absolute left-[4%] top-[24%] hidden rounded-full bg-card/90 px-4 py-2 border border-border shadow-xl backdrop-blur-md xl:flex items-center gap-2.5 font-mono text-xs text-foreground/80 z-20"
          >
            <ShieldCheck className="size-4 text-accent shrink-0" />
            <span>Enterprise Firewall &amp; Security</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 0.9, y: [0, 6, 0] }}
            transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 1.1 }}
            className="pointer-events-none absolute right-[4%] top-[22%] hidden rounded-full bg-card/90 px-4 py-2 border border-border shadow-xl backdrop-blur-md xl:flex items-center gap-2.5 font-mono text-xs text-foreground/80 z-20"
          >
            <Wifi className="size-4 text-accent shrink-0" />
            <span>High-Density Wi-Fi &amp; VLANs</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 0.9, y: [0, -8, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.9 }}
            className="pointer-events-none absolute right-[5%] top-[56%] hidden rounded-full bg-card/90 px-4 py-2 border border-border shadow-xl backdrop-blur-md xl:flex items-center gap-2.5 font-mono text-xs text-foreground/80 z-20"
          >
            <Server className="size-4 text-accent shrink-0" />
            <span>VMware &amp; Active Directory</span>
          </motion.div>
        </>
      )}

      {/* Main Content Stage */}
      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {/* K Logo Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EXPO_OUT, delay: introDelay - 0.1 }}
          className="mb-5 flex items-center justify-center p-2.5 rounded-xl bg-card/80 border border-border shadow-[0_0_20px_rgba(0,240,255,0.15)] backdrop-blur-xl"
        >
          <img
            src="https://storage.googleapis.com/webild/users/user_3N8RdR5YwzRMW7WPphcKiDpWETi/uploaded-1796637210380-3vmder7i.png"
            alt="Keyhan IT K Logo"
            className="h-10 sm:h-12 w-auto object-contain drop-shadow-[0_0_10px_rgba(0,240,255,0.5)]"
          />
        </motion.div>

        {locationLine && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EXPO_OUT, delay: introDelay }}
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-card/60 px-4 py-1.5 border border-border text-accent shadow-sm backdrop-blur-md"
          >
            <MapPin aria-hidden="true" className="size-3.5 text-accent shrink-0" strokeWidth={1.75} />
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">{locationLine}</span>
          </motion.div>
        )}

        {/* Hero Title with Word / Char reveal */}
        <h1 className="max-w-[15em] text-[length:var(--text-display)] font-heading leading-[0.85] tracking-[0.01em] uppercase text-foreground">
          <span className="sr-only">{title}</span>
          <span aria-hidden="true" className="flex flex-wrap items-center justify-center gap-x-[0.35em]">
            {words.map((word, w) => (
              <span key={w} className="-my-[0.15em] inline-block overflow-hidden py-[0.15em]">
                <motion.span
                  initial={reduce ? false : { y: "150%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, ease: EXPO_OUT, delay: introDelay + 0.15 + w * 0.08 }}
                  className={cn(
                    "inline-block whitespace-pre",
                    w === words.length - 1 && "bg-linear-to-r from-accent via-foreground to-foreground bg-clip-text text-transparent",
                  )}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay + 0.4 }}
            className="mt-6 max-w-[36rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.5] text-foreground/75 font-body"
          >
            {description}
          </motion.p>
        )}

        {(primaryButton || secondaryButton) && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay + 0.55 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary min-h-[3rem] px-6">
                <span className="btn-label">{primaryButton.text}</span>
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary min-h-[3rem] px-6">
                <span className="btn-label">{secondaryButton.text}</span>
              </a>
            )}
          </motion.div>
        )}
      </div>

      {/* 3D Network Sculpture Container */}
      <div className="relative mx-auto mt-12 w-[var(--container)] z-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EXPO_OUT, delay: introDelay + 0.7 }}
          className="kit-card border border-border p-4 sm:p-6 backdrop-blur-xl overflow-hidden"
        >
          <div className="flex items-center justify-between pb-3 border-b border-border/20 mb-3">
            <div className="flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-medium">
                Interactive Server &amp; Network Core 3D
              </span>
            </div>
            <span className="font-mono text-[length:var(--text-label)] text-foreground/40 hidden sm:inline-block uppercase tracking-[var(--label-tracking)]">
              Dubai • UAE Node
            </span>
          </div>

          <HeroNetworkSculpture />
        </motion.div>
      </div>
    </section>
  );
}
