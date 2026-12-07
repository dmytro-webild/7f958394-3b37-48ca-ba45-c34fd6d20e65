import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Search, Compass, ShieldCheck, Headset } from "lucide-react";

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
const EASE = [0.19, 1, 0.22, 1] as const;

export default function ProcessSection() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  return (
    <section id="process" data-scene aria-label="How We Work" className="relative py-[var(--section-space)] bg-background text-foreground border-t border-border/20">
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="mx-auto mb-[clamp(3rem,6vw,5rem)] flex max-w-[48rem] flex-col items-center text-center">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent mb-2">
            03 / Methodology
          </p>
          <h2 className="text-[length:var(--text-h1)] font-heading leading-[0.9] tracking-[0.01em] uppercase text-foreground mb-4">
            How We Work
          </h2>
          <p className="max-w-[36rem] text-[length:var(--text-body-lg)] text-foreground/75 font-body leading-relaxed">
            A structured, transparent methodology ensuring reliable outcomes for every deployment.
          </p>
        </div>

        {/* Step Ledger Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--gap)] gap-y-8 items-start">
          {/* Step Rows List */}
          <div className="lg:col-span-7 flex flex-col border-t border-border/20">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const isActive = active === index;
              return (
                <motion.div
                  key={step.step}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: EASE, delay: index * 0.08 }}
                  onClick={() => setActive(index)}
                  className={`group cursor-pointer border-b border-border/20 py-[clamp(1.25rem,2.5vw,2rem)] px-4 transition-colors duration-300 ${
                    isActive ? "bg-card/80 border-l-2 border-l-accent" : "hover:bg-card/40"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <div className="size-7 bg-card border border-border flex items-center justify-center text-accent shrink-0">
                        <Icon className="size-3.5" />
                      </div>
                      <span className={`font-mono text-xs uppercase tracking-widest px-2 py-0.5 border ${
                        isActive ? "bg-accent text-accent-foreground border-accent font-semibold" : "text-foreground/40 border-border/20"
                      }`}>
                        STEP {step.step}
                      </span>
                      <h3 className="text-[length:var(--text-h3)] font-heading uppercase tracking-wide text-foreground group-hover:text-accent transition-colors">
                        {step.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-foreground/30">
                      {pad(index + 1)} / {pad(STEPS.length)}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-foreground/75 font-body leading-relaxed max-w-xl pl-[4.5rem]">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Active Phase Focus Stage */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="kit-card p-8 border border-border flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[22rem]">
              <div aria-hidden="true" className="absolute -right-8 -top-8 size-36 rounded-full bg-accent/5 blur-2xl pointer-events-none" />
              
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                const isActive = active === index;
                if (!isActive) return null;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center"
                  >
                    <div className="size-16 rounded-none bg-background border border-border flex items-center justify-center text-accent mb-6 shadow-lg">
                      <Icon className="size-8" strokeWidth={1.5} />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-widest text-accent mb-2">
                      PHASE {step.step} / {pad(STEPS.length)}
                    </span>
                    <h4 className="text-2xl font-heading uppercase tracking-wide text-foreground mb-4">
                      {step.title}
                    </h4>
                    <p className="text-foreground/75 text-sm font-body leading-relaxed max-w-sm">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
