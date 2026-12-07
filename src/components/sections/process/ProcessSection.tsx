import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalNotch from "@/components/kit/TerminalNotch";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import TerminalReveal from "@/components/kit/TerminalReveal";
import { Search, Compass, ShieldCheck, Headset } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const FROM = "color-mix(in srgb, var(--foreground) 40%, var(--background))";

const STEPS = [
  {
    step: "01",
    icon: Search,
    title: "Assessment",
    description: "Evaluate your existing network, server topology, hardware health, pain points, and operational requirements.",
  },
  {
    step: "02",
    icon: Compass,
    title: "Design & Plan",
    description: "Formulate hardware selection, network architecture, VLAN segmentation, and zero-downtime migration paths.",
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Implementation",
    description: "Execute structured deployment, rack wiring, Active Directory configuration, and rigorous testing validation.",
  },
  {
    step: "04",
    icon: Headset,
    title: "Support",
    description: "Provide ongoing maintenance, system health monitoring, rapid issue resolution, and responsive troubleshooting.",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

const NotchPanel = ({ progress, children }: { progress: MotionValue<number>; children: ReactNode }) => {
  const [position, setPosition] = useState(0.3);
  useMotionValueEvent(progress, "change", (v) => setPosition(Math.round((0.3 + 0.4 * Math.min(1, Math.max(0, v))) * 200) / 200));
  return (
    <TerminalNotch left={{ from: -1, to: -1, size: 0.4, position }} depth={30} cornerRadius={12} className="h-full overflow-hidden kit-card bg-[#0d1526] border border-sky-500/20">
      {children}
    </TerminalNotch>
  );
};

const StepBar = ({ progress, index, total, on }: { progress: MotionValue<number>; index: number; total: number; on: boolean }) => {
  const scaleX = useTransform(progress, (v) => Math.min(1, Math.max(0, v * total - index)));
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={cn("absolute inset-x-0 -bottom-px z-[1] h-px origin-left bg-sky-400 transition-opacity duration-500", on ? "opacity-100" : "opacity-0")}
    />
  );
};

export default function ProcessSection() {
  const stepsRef = useRef<HTMLDivElement>(null);
  const chars = useRef<(HTMLDivElement | null)[][]>([]);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const total = STEPS.length;
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(total - 1, Math.max(0, Math.floor(v * total)))));

  useEffect(() => {
    const list = (chars.current[active] ?? []).filter((el): el is HTMLDivElement => !!el);
    if (!list.length || reduce) return;
    const probe = list[0];
    const frames = [FROM, "var(--accent)", "var(--foreground)"].map((value) => {
      probe.style.color = value;
      return getComputedStyle(probe).color;
    });
    const animations = list.map((el, i) => {
      el.style.transition = "none";
      el.style.color = "var(--foreground)";
      return el.animate([{ color: frames[0] }, { color: frames[1], offset: 0.3 }, { color: frames[2] }], { duration: 500, delay: i * 18, fill: "backwards" });
    });
    return () => {
      animations.forEach((animation) => animation.cancel());
      list.forEach((el) => {
        el.style.transition = "color 0.4s";
        el.style.color = FROM;
      });
    };
  }, [active, reduce]);

  const renderChars = (text: string, step: number) => {
    let offset = 0;
    return text
      .split(/\s+/)
      .filter(Boolean)
      .map((word, w, all) => {
        const start = offset;
        offset += word.length;
        return (
          <div key={w} className="inline">
            <div className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, c) => (
                <div
                  key={c}
                  ref={(el) => {
                    (chars.current[step] ??= [])[start + c] = el;
                  }}
                  className="inline"
                  style={{ color: reduce ? undefined : FROM }}
                >
                  {char}
                </div>
              ))}
            </div>
            {w < all.length - 1 ? " " : null}
          </div>
        );
      });
  };

  return (
    <section id="process" data-scene aria-label="How We Work" className="relative py-[var(--section-space)] bg-background text-foreground">
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto mb-[clamp(3rem,6vw,5rem)] flex max-w-[50rem] flex-col items-center text-center">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-sky-400 mb-3">
            Methodology
          </p>
          <TerminalTitleSweep
            text="How We Work"
            className="max-w-[16em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[-0.04em] font-heading text-slate-50"
          />
          <p className="mt-4 max-w-[40rem] text-pretty text-[length:var(--text-body-lg)] text-slate-300">
            A structured, transparent methodology ensuring reliable outcomes for every deployment.
          </p>
        </div>

        {/* Mobile View */}
        <ol className="flex flex-col gap-[clamp(2rem,6vw,3rem)] lg:hidden">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={`${index}-${step.title}`} className="flex flex-col">
                <TerminalReveal className="w-full">
                  <article className="kit-card p-6 bg-[#0d1526] border border-sky-500/15">
                    <div className="flex items-center justify-between border-b border-sky-500/10 pb-4 mb-4">
                      <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-sky-400 font-semibold">
                        STEP {step.step} / {pad(total)}
                      </span>
                      <div className="size-10 rounded-lg bg-sky-950/80 border border-sky-500/30 flex items-center justify-center text-sky-400">
                        <Icon className="size-5" />
                      </div>
                    </div>
                    <h3 className="text-balance text-[length:var(--text-h3)] font-heading text-slate-100 mb-2">{step.title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">{step.description}</p>
                  </article>
                </TerminalReveal>
              </li>
            );
          })}
        </ol>

        {/* Desktop View */}
        <div ref={stepsRef} className="relative hidden lg:block" style={{ height: `${total * 75 + 15}svh` }}>
          <div className="sticky top-[2.1875rem] grid h-[calc(100svh-4.375rem)] grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-[clamp(2.5rem,5vw,5rem)]">
            <div className="flex flex-col justify-center">
              <div aria-hidden="true" className="flex items-center gap-[0.625rem] font-mono text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-sky-400 mb-4">
                <div className="size-[0.5rem] bg-sky-400" />
                <p>STAGE</p>
                <div className="flex text-slate-100 font-semibold">
                  <p>0</p>
                  <div className="h-[1em] overflow-hidden">
                    <motion.div animate={{ y: `${-(active + 1)}em` }} transition={{ duration: reduce ? 0 : 1, ease: [0.16, 1, 0.3, 1] }}>
                      {Array.from({ length: 10 }, (_, digit) => (
                        <p key={digit} className="h-[1em] leading-none">
                          {digit}
                        </p>
                      ))}
                    </motion.div>
                  </div>
                </div>
                <p aria-hidden="true">/ {pad(total)}</p>
              </div>

              <ol className="border-b border-sky-500/15">
                {STEPS.map((step, index) => {
                  const on = index === active;
                  return (
                    <li key={`${index}-${step.title}`} aria-current={on ? "step" : undefined} className="relative grid grid-cols-[3.5rem_minmax(0,1fr)] border-t border-sky-500/15 py-[clamp(1.25rem,2.6vh,1.75rem)]">
                      <p
                        aria-hidden="true"
                        className={cn(
                          "self-start justify-self-start rounded-[0.25rem] px-[0.4375rem] py-[0.3125rem] font-mono text-[length:var(--text-label)] font-semibold leading-none tracking-[0.08em] transition-colors duration-500",
                          on ? "bg-sky-400 text-slate-950" : "bg-transparent text-slate-400",
                        )}
                      >
                        {step.step}
                      </p>
                      <div>
                        <h3 aria-label={step.title} className="text-balance text-[length:var(--text-h3)] font-heading leading-[1.15] text-slate-100">
                          <div aria-hidden="true">{renderChars(step.title, index)}</div>
                        </h3>
                        <div className={cn("grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                          <div className="overflow-hidden">
                            <p className="max-w-[30rem] pt-[0.875rem] text-pretty text-sm leading-[1.5] text-slate-300">{step.description}</p>
                          </div>
                        </div>
                      </div>
                      <StepBar progress={scrollYProgress} index={index} total={total} on={on} />
                    </li>
                  );
                })}
              </ol>
            </div>

            <NotchPanel progress={scrollYProgress}>
              <div className="relative size-full flex flex-col items-center justify-center p-8 text-center bg-[#0d1526]/95">
                {STEPS.map((step, index) => {
                  const Icon = step.icon;
                  const on = index === active;
                  return (
                    <motion.div
                      key={step.step}
                      initial={false}
                      animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.95 }}
                      transition={{ duration: 0.5 }}
                      className={cn("absolute inset-0 flex flex-col items-center justify-center p-10", on ? "pointer-events-auto" : "pointer-events-none")}
                    >
                      <div className="size-20 rounded-2xl bg-sky-950/80 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-6 shadow-xl">
                        <Icon className="size-10" />
                      </div>
                      <span className="font-mono text-xs uppercase tracking-widest text-sky-400 mb-2">
                        PHASE {step.step}
                      </span>
                      <h4 className="text-2xl font-heading text-slate-50 font-medium mb-4">{step.title}</h4>
                      <p className="text-slate-300 text-base leading-relaxed max-w-md">{step.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </NotchPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
