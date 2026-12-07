import { motion, useReducedMotion } from "motion/react";
import { AlertCircle, CheckCircle2, WifiOff, Cable, Key, ShieldAlert, ArrowUpRight } from "lucide-react";

const PROBLEMS = [
  {
    icon: WifiOff,
    problem: "Slow Wi-Fi & Office Network Dropouts",
    solution: "Channel optimization, VLAN segmentation, and enterprise UniFi/MikroTik access point upgrades.",
  },
  {
    icon: Cable,
    problem: "Unorganized Server Racks & Messy Cabling",
    solution: "Structured rack re-assembly, patch panel labeling, cable tracing, and clean airflow optimization.",
  },
  {
    icon: Key,
    problem: "File Access, Active Directory & Permission Issues",
    solution: "Centralized Active Directory domain controller configuration, GPO enforcement, and structured file permissions.",
  },
  {
    icon: ShieldAlert,
    problem: "Lack of Reliable Backups & Disaster Recovery",
    solution: "Automated Veeam backup routines with periodic restore verification and offsite copy policies.",
  },
  {
    icon: ArrowUpRight,
    problem: "Complex Server Migration & Virtualization Upgrades",
    solution: "Zero-downtime VMware migration planning, virtual machine optimization, and legacy hardware replacement.",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");
const EASE = [0.19, 1, 0.22, 1] as const;

export default function ProblemsSection() {
  const reduce = useReducedMotion();

  return (
    <section id="problems" className="relative py-[var(--section-space)] bg-deep text-deep-foreground overflow-hidden border-t border-border/20">
      <div className="w-[var(--container)] mx-auto relative z-10">
        {/* Header */}
        <div className="max-w-[48rem] mx-auto text-center mb-[clamp(3rem,6vw,5rem)]">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent mb-2">
            02 / Infrastructure Remediation
          </p>
          <h2 className="text-[length:var(--text-h1)] font-heading leading-[0.9] tracking-[0.01em] uppercase text-deep-foreground mb-4">
            Problems We Solve
          </h2>
          <p className="text-[length:var(--text-body-lg)] text-deep-foreground/75 font-body leading-relaxed">
            Eliminating IT friction, downtime, and security vulnerabilities before they impact your daily business operations.
          </p>
        </div>

        {/* Problems Grid */}
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)]">
          {PROBLEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.problem}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.7, ease: EASE, delay: idx * 0.08 }}
                className="min-w-0"
              >
                <article className="kit-card group h-full flex flex-col justify-between p-[clamp(1.5rem,2.5vw,2rem)] bg-card border border-border transition-colors duration-300 hover:border-accent/50">
                  <div>
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/20">
                      <div className="size-10 rounded-none bg-deep border border-border flex items-center justify-center text-destructive">
                        <Icon className="size-5" />
                      </div>
                      <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-deep-foreground/40">
                        {pad(idx + 1)} / {pad(PROBLEMS.length)}
                      </span>
                    </div>

                    <div className="flex items-start gap-2.5 mb-4">
                      <AlertCircle className="size-4 text-amber-400 mt-1 shrink-0" />
                      <h3 className="text-[length:var(--text-body-lg)] font-heading uppercase tracking-wide text-deep-foreground group-hover:text-accent transition-colors">
                        {item.problem}
                      </h3>
                    </div>

                    <div className="mt-4 pt-4 border-t border-border/15 flex items-start gap-2.5">
                      <CheckCircle2 className="size-4 text-accent mt-0.5 shrink-0" />
                      <p className="text-sm font-body text-deep-foreground/75 leading-relaxed">
                        <strong className="text-accent font-medium uppercase text-xs tracking-wider block mb-0.5">Solution:</strong>
                        {item.solution}
                      </p>
                    </div>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
