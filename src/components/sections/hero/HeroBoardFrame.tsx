import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck, Wifi, Server, MapPin } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalNotch from "@/components/kit/TerminalNotch";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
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

  return (
    <section
      ref={sectionRef}
      data-scene
      aria-label={ariaLabel ?? "Hero"}
      className={cn("relative z-[2] bg-background pt-[clamp(6rem,9vw,8rem)] pb-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <TerminalNotch bottom={{ from: -1, to: 1, size: 0.55 }} depth={30} className="bg-deep pb-8">
        {/* Subtle Ambient Radial Grid Glow */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.12)_0%,transparent_70%)]" />

        {/* Floating Infrastructure Badges */}
        {!reduce && (
          <>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 0.95, scale: 1, y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
              className="pointer-events-none absolute left-[4%] top-[22%] hidden rounded-xl bg-[#0d1526]/90 p-3 shadow-xl backdrop-blur-md xl:flex items-center gap-2.5 border border-sky-500/20 font-mono text-xs text-slate-200 z-20"
            >
              <ShieldCheck className="size-4 text-sky-400" />
              <span>Enterprise Firewall &amp; Security</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 0.95, scale: 1, y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 1 }}
              className="pointer-events-none absolute right-[4%] top-[20%] hidden rounded-xl bg-[#0d1526]/90 p-3 shadow-xl backdrop-blur-md xl:flex items-center gap-2.5 border border-sky-500/20 font-mono text-xs text-slate-200 z-20"
            >
              <Wifi className="size-4 text-sky-400" />
              <span>High-Density Wi-Fi &amp; VLANs</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 0.95, scale: 1, y: [0, -8, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.5 }}
              className="pointer-events-none absolute right-[5%] top-[56%] hidden rounded-xl bg-[#0d1526]/90 p-3 shadow-xl backdrop-blur-md xl:flex items-center gap-2.5 border border-sky-500/20 font-mono text-xs text-slate-200 z-20"
            >
              <Server className="size-4 text-sky-400" />
              <span>VMware &amp; Active Directory</span>
            </motion.div>
          </>
        )}

        {/* Main Content Stage */}
        <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center pt-4">
          {locationLine && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EXPO_OUT, delay: introDelay }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-sky-950/60 px-4 py-1.5 border border-sky-500/30 text-sky-300 shadow-sm backdrop-blur-md"
            >
              <MapPin aria-hidden="true" className="size-4 text-sky-400 shrink-0" strokeWidth={1.75} />
              <span className="font-mono text-xs uppercase tracking-wider text-sky-300">{locationLine}</span>
            </motion.div>
          )}

          <TerminalTitleSweep
            tag="h1"
            text={title}
            delay={introDelay + 0.15}
            className="max-w-[15em] text-[length:var(--text-display)] font-heading leading-[1] tracking-[-0.04em] text-slate-50 font-medium"
          />

          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay + 0.35 }}
              className="mt-6 max-w-[34rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.5] text-slate-300"
            >
              {description}
            </motion.p>
          )}

          {(primaryButton || secondaryButton) && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EXPO_OUT, delay: introDelay + 0.5 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4"
            >
              {primaryButton && (
                <a href={primaryButton.href} className="btn-primary min-h-[3.25rem] px-8 tracking-wider">
                  <span className="btn-label">{primaryButton.text}</span>
                </a>
              )}
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary min-h-[3.25rem] px-8 bg-sky-950/40 text-slate-200 border border-sky-500/30 backdrop-blur-md">
                  <span className="btn-label">{secondaryButton.text}</span>
                </a>
              )}
            </motion.div>
          )}
        </div>

        {/* 3D Network Sculpture Container */}
        <div className="relative mx-auto mt-12 w-[var(--container)]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EXPO_OUT, delay: introDelay + 0.65 }}
            className="kit-card rounded-[var(--radius-card)] bg-[#0d1526]/90 p-4 sm:p-6 shadow-2xl border border-sky-500/20 backdrop-blur-xl overflow-hidden"
          >
            <div className="flex items-center justify-between pb-3 border-b border-sky-500/15 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="size-2 rounded-full bg-sky-400 animate-pulse" />
                <span className="font-mono text-xs font-semibold tracking-widest text-sky-400 uppercase">
                  Interactive Server &amp; Network Core 3D
                </span>
              </div>
              <span className="font-mono text-xs text-slate-400 hidden sm:inline-block">Dubai • UAE Node</span>
            </div>

            <HeroNetworkSculpture />
          </motion.div>
        </div>
      </TerminalNotch>
    </section>
  );
}
