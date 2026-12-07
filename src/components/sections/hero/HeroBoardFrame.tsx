import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { List, ShieldCheck, Wifi, Server } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MakroTitle from "@/components/kit/MakroTitle";
import { MotionMedia } from "@/components/kit/Media";
import BeamsBackground from "@/components/backgrounds/BeamsBackground";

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
      <path d={d} fill="none" strokeWidth={1.5} vectorEffect="non-scaling-stroke" className="stroke-foreground" strokeLinecap="round" strokeLinejoin="round" />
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
        className="flex flex-col gap-[clamp(0.375rem,0.8vw,0.625rem)] rounded-[var(--radius-image)] bg-card/85 p-[clamp(0.75rem,1.2vw,1.125rem)] text-card-foreground shadow-[0_1.5rem_3rem_-1.25rem_color-mix(in_srgb,var(--deep)_40%,transparent)] ring-1 ring-accent/30 backdrop-blur-xl"
      >
        <p className="text-[length:var(--text-small)] leading-[1.3] text-muted-foreground [overflow-wrap:anywhere]">{kpi.label}</p>
        <div className="flex flex-wrap items-center gap-x-[0.5rem] gap-y-[0.25rem]">
          <p className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:clamp(1.25rem,2.4vw,2rem)] leading-[1.1] tracking-[var(--heading-tracking)]">{kpi.value}</p>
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
      className={cn("relative isolate overflow-hidden bg-background pb-[var(--section-space)] pt-[clamp(6.5rem,9vw,8.5rem)] text-foreground", className)}
    >
      {/* Animated Beams Background */}
      <BeamsBackground lines={52} beams={48} className="opacity-70" />

      {/* Cyber Grid & Ambient Glow Orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--accent)_20%,transparent)_0%,transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(143,208,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(143,208,255,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Decorative Network Floating Badges */}
      {!reduce && (
        <>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.85, scale: 1, y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            className="pointer-events-none absolute left-[6%] top-[18%] hidden rounded-2xl bg-card/70 p-3 shadow-lg backdrop-blur-md lg:flex items-center gap-2 ring-1 ring-accent/30 text-xs font-medium text-foreground"
          >
            <ShieldCheck className="size-4 text-accent" />
            <span>Active Firewall Protection</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.85, scale: 1, y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 1 }}
            className="pointer-events-none absolute right-[8%] top-[15%] hidden rounded-2xl bg-card/70 p-3 shadow-lg backdrop-blur-md lg:flex items-center gap-2 ring-1 ring-accent/30 text-xs font-medium text-foreground"
          >
            <Wifi className="size-4 text-accent" />
            <span>Gigabit Business Wi-Fi</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.85, scale: 1, y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut", delay: 0.5 }}
            className="pointer-events-none absolute right-[5%] top-[48%] hidden rounded-2xl bg-card/70 p-3 shadow-lg backdrop-blur-md lg:flex items-center gap-2 ring-1 ring-accent/30 text-xs font-medium text-foreground"
          >
            <Server className="size-4 text-accent" />
            <span>99.99% Server Uptime</span>
          </motion.div>
        </>
      )}

      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {tag && (
          <motion.div {...appear(24, 0)} className="flex max-w-full items-center gap-[0.5rem] rounded-full bg-card/90 px-[0.875rem] py-[0.375rem] text-card-foreground ring-1 ring-accent/30 shadow-sm backdrop-blur-md">
            <List aria-hidden="true" className="size-4 shrink-0 text-accent opacity-90" strokeWidth={1.5} />
            <p className="truncate text-[length:var(--text-label)] leading-[1.5] font-medium">{tag}</p>
          </motion.div>
        )}

        <MakroTitle
          tag="h1"
          text={title}
          immediate
          byLine
          delay={introDelay + 0.12}
          className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[12em] text-[length:var(--text-display)] leading-[1.25] tracking-[var(--heading-tracking)]"
        />

        {description && (
          <motion.p {...appear(48, 0.45)} className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[30rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground">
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
                className="btn-primary btn-lg shadow-lg shadow-primary/20"
              >
                {primaryButton.text}
              </motion.a>
            )}
            {secondaryButton && (
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href={secondaryButton.href}
                className="btn-secondary btn-lg bg-card/80 backdrop-blur-md"
              >
                {secondaryButton.text}
              </motion.a>
            )}
          </motion.div>
        )}
      </div>

      <div className="relative mx-auto mt-[clamp(3rem,6vw,5.5rem)] w-[var(--container)]">
        <motion.div
          data-hero-board
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: introDelay + BOARD_AT }}
          className="rounded-[var(--radius-card)] bg-card/90 p-[clamp(0.375rem,1vw,0.75rem)] shadow-2xl ring-1 ring-accent/30 backdrop-blur-xl"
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
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent opacity-60" />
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
