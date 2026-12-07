import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { List, ShieldCheck, Wifi, Server } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import CurvedSheetTransition from "@/components/showcase/CurvedSheetTransition";
import { MotionMedia } from "@/components/kit/Media";
import BeamsBackground from "@/components/backgrounds/BeamsBackground";
import SoundRing from "@/components/kit/SoundRing";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };

type Kpi = { label: string; value: string; delta?: string; trend?: number[] };

type HeroBoardFrameProps = {
  tag?: string;
  title: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  imageSrc: string;
  imageAlt?: string;
  kpis?: Kpi[];
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

type ArchedHeadlineProps = {
  text: string;
  tag?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
};

const ArchedHeadline = ({ text, tag: Tag = "h1", className, delay = 0 }: ArchedHeadlineProps) => {
  const reduce = useReducedMotion();
  const rawLines = text.split(/(?<=\.)\s+/).filter(Boolean);
  const lines = rawLines.length > 0 ? rawLines : [text];

  return (
    <Tag className={cn("relative font-[family-name:var(--font-heading)] font-serif text-white text-center leading-[1.25] tracking-[var(--heading-tracking)]", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="flex flex-col items-center gap-[0.25em] w-full">
        {lines.map((line, lineIdx) => {
          const words = line.split(" ").filter(Boolean);
          const totalLineChars = words.join("").length;
          const lineStartIndex = lines.slice(0, lineIdx).reduce((acc, l) => acc + l.split(" ").join("").length, 0);
          let charCounterInLine = 0;

          return (
            <span key={lineIdx} className="inline-flex flex-wrap justify-center gap-x-[0.28em] gap-y-[0.1em] max-w-full">
              {words.map((word, wordIdx) => {
                const chars = word.split("");
                return (
                  <span key={wordIdx} className="inline-flex whitespace-nowrap overflow-visible">
                    {chars.map((char) => {
                      const j = charCounterInLine++;
                      const globalIdx = lineStartIndex + j;
                      const norm = totalLineChars > 1 ? (j - (totalLineChars - 1) / 2) / ((totalLineChars - 1) / 2) : 0;
                      // Curved arch offset (highest in center)
                      const arcY = -(1 - norm * norm) * 14;
                      const arcRotate = norm * 7;

                      return (
                        <motion.span
                          key={globalIdx}
                          initial={reduce ? false : { opacity: 0, y: arcY + 40, rotate: arcRotate, scale: 0.8 }}
                          animate={{ opacity: 1, y: arcY, rotate: arcRotate, scale: 1 }}
                          transition={{
                            duration: 0.65,
                            ease: [0.22, 1, 0.36, 1],
                            delay: delay + globalIdx * 0.02,
                          }}
                          style={{ display: "inline-block", transformOrigin: "50% 100%" }}
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Tag>
  );
};

const spring = { type: "spring", bounce: 0.2, duration: 1 } as const;
const calm = { duration: 1.4, ease: [0.22, 1, 0.36, 1] } as const;
const BOARD_AT = 0.8;

const SLOTS = [
  { place: "left-[-1.5%] top-[10%]", depth: -140 },
  { place: "right-[-1.5%] top-[34%]", depth: -70 },
  { place: "left-[14%] bottom-[-5%] hidden sm:block", depth: -200 },
];

const Spark = ({ points }: { points: number[] }) => {
  const min = Math.min(...points);
  const span = Math.max(...points) - min || 1;
  const d = points.map((p, i) => `${i ? "L" : "M"}${((i / (points.length - 1)) * 100).toFixed(1)} ${(28 - ((p - min) / span) * 24).toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true" className="h-[1.75rem] w-full overflow-visible">
      <path d={`${d} L100 30 L0 30 Z`} className="fill-accent/40" />
      <path d={d} fill="none" strokeWidth={1.5} vectorEffect="non-scaling-stroke" className="stroke-white/80" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const KpiCard = ({ kpi, index, progress, delay }: { kpi: Kpi; index: number; progress: MotionValue<number>; delay: number }) => {
  const reduce = useReducedMotion();
  const slot = SLOTS[index];
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : slot.depth]);
  return (
    <motion.div style={{ y }} className={cn("absolute z-10 w-[clamp(8.5rem,17vw,13.5rem)]", slot.place)}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 32, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ ...spring, delay }}
        whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
        className="flex flex-col gap-[clamp(0.375rem,0.8vw,0.625rem)] rounded-[var(--radius-image)] bg-neutral-900/90 p-[clamp(0.75rem,1.2vw,1.125rem)] text-white shadow-2xl ring-1 ring-white/15 backdrop-blur-xl"
      >
        <p className="text-[length:var(--text-small)] leading-[1.3] text-zinc-400 [overflow-wrap:anywhere]">{kpi.label}</p>
        <div className="flex flex-wrap items-center gap-x-[0.5rem] gap-y-[0.25rem]">
          <p className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:clamp(1.25rem,2.4vw,2rem)] leading-[1.1] tracking-[var(--heading-tracking)] text-white">{kpi.value}</p>
          {kpi.delta && <p className="shrink-0 rounded-full bg-accent px-[0.5rem] py-[0.0625rem] text-[length:0.75rem] leading-[1.5] text-accent-foreground font-medium">{kpi.delta}</p>}
        </div>
        {kpi.trend && kpi.trend.length > 1 && <Spark points={kpi.trend} />}
      </motion.div>
    </motion.div>
  );
};

const HeroBoardFrame = ({
  tag,
  title,
  description,
  primaryButton,
  secondaryButton,
  imageSrc,
  imageAlt = "",
  kpis = [],
  introDelay = 0,
  ariaLabel,
  className,
}: HeroBoardFrameProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.6 });
  const imageY = useTransform(progress, [0, 1], ["0%", reduce ? "0%" : "5%"]);

  const appear = (y: number, delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { ...spring, delay: delay + introDelay } };

  return (
    <section
      ref={sectionRef}
      data-scene
      aria-label={ariaLabel ?? "Hero"}
      className={cn("relative isolate overflow-hidden bg-black pb-[var(--section-space)] pt-[clamp(5.5rem,8vw,7.5rem)] text-white", className)}
    >
      {/* Curved Sheet Loading Screen Reveal */}
      <CurvedSheetTransition />

      {/* Animated Beams Background */}
      <BeamsBackground lines={52} beams={48} className="opacity-40" />

      {/* Cyber Grid & Ambient Glow Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--accent)_15%,transparent)_0%,transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Decorative Network Floating Badges */}
      {!reduce && (
        <>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.85, scale: 1, y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            className="pointer-events-none absolute left-[5%] top-[18%] hidden rounded-2xl bg-neutral-900/80 p-3 shadow-xl backdrop-blur-md lg:flex items-center gap-2 ring-1 ring-white/15 text-xs font-medium text-white z-20"
          >
            <ShieldCheck className="size-4 text-accent" />
            <span>Network Configuration</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.85, scale: 1, y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 1 }}
            className="pointer-events-none absolute right-[5%] top-[15%] hidden rounded-2xl bg-neutral-900/80 p-3 shadow-xl backdrop-blur-md lg:flex items-center gap-2 ring-1 ring-white/15 text-xs font-medium text-white z-20"
          >
            <Wifi className="size-4 text-accent" />
            <span>Business Wi-Fi</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.85, scale: 1, y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.5 }}
            className="pointer-events-none absolute right-[4%] top-[48%] hidden rounded-2xl bg-neutral-900/80 p-3 shadow-xl backdrop-blur-md lg:flex items-center gap-2 ring-1 ring-white/15 text-xs font-medium text-white z-20"
          >
            <Server className="size-4 text-accent" />
            <span>Server Administration</span>
          </motion.div>
        </>
      )}

      {/* Main Headline Ring Stage */}
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center">
        <div className="relative isolate flex w-full flex-col items-center justify-center overflow-hidden rounded-[var(--radius-card)] bg-black py-[clamp(3.5rem,6vw,5.5rem)] px-4 sm:px-8 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
          {/* Glowing Ring of Light with Fine Moving Rays */}
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] sm:w-[680px] md:w-[780px] aspect-square">
            <SoundRing className="size-full" />
          </div>

          <div className="relative z-10 flex flex-col items-center max-w-[42rem]">
            {tag && (
              <motion.div {...appear(24, 0)} className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-white/10 px-[0.875rem] py-[0.375rem] text-white ring-1 ring-white/20 shadow-sm backdrop-blur-md">
                <List aria-hidden="true" className="size-4 shrink-0 text-accent opacity-90" strokeWidth={1.5} />
                <p className="truncate text-[length:var(--text-label)] leading-[1.5] font-medium text-white">{tag}</p>
              </motion.div>
            )}

            <ArchedHeadline
              tag="h1"
              text={title}
              delay={introDelay + 0.15}
              className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[16em] text-[length:var(--text-display)] text-white"
            />

            {description && (
              <motion.p {...appear(48, 0.45)} className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[30rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-zinc-300">
                {description}
              </motion.p>
            )}

            {(primaryButton || secondaryButton) && (
              <motion.div {...appear(48, 0.6)} className="mt-[clamp(1.75rem,3.4vw,3rem)] flex flex-wrap items-center justify-center gap-x-[1rem] gap-y-[1.25rem]">
                {primaryButton && (
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    href={primaryButton.href}
                    className="btn-primary btn-lg"
                  >
                    {primaryButton.text}
                  </motion.a>
                )}
                {secondaryButton && (
                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    href={secondaryButton.href}
                    className="btn-secondary btn-lg bg-white/10 text-white hover:bg-white/20 border border-white/20 backdrop-blur-md"
                  >
                    {secondaryButton.text}
                  </motion.a>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-[clamp(3rem,6vw,5.5rem)] w-[var(--container)]">
        <motion.div
          data-hero-board
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: introDelay + BOARD_AT }}
          className="rounded-[var(--radius-card)] bg-neutral-900/80 p-[clamp(0.375rem,1vw,0.75rem)] shadow-2xl ring-1 ring-white/15 backdrop-blur-xl"
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, clipPath: "inset(6% 6% 6% 6% round 16px)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)" }}
            transition={{ ...calm, delay: introDelay + BOARD_AT }}
            className="aspect-[4/3] overflow-hidden rounded-[var(--radius-image)] sm:aspect-[16/10] lg:aspect-[16/9] relative group"
          >
            <MotionMedia
              src={imageSrc}
              alt={imageAlt}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              style={{ y: imageY, scale: 1.12 }}
              className="size-full object-cover transition-transform duration-700 group-hover:scale-115"
            />
            {/* Animated overlay glow line */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
          </motion.div>
        </motion.div>
        {kpis.slice(0, 3).map((kpi, i) => (
          <KpiCard key={`${i}-${kpi.label}`} kpi={kpi} index={i} progress={progress} delay={introDelay + BOARD_AT + 0.4 + i * 0.12} />
        ))}
      </div>
    </section>
  );
};

export default HeroBoardFrame;
