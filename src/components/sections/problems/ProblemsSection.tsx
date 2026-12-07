import { motion, useReducedMotion } from "motion/react";
import { AlertCircle, CheckCircle2, WifiOff, Cable, Key, ShieldAlert, ArrowUpRight } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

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

export default function ProblemsSection() {
  const reduce = useReducedMotion();

  return (
    <section id="problems" className="relative py-[var(--section-space)] bg-deep text-deep-foreground overflow-hidden">
      <div className="w-[var(--container)] mx-auto relative z-10">
        {/* Header */}
        <div className="max-w-[50rem] mx-auto text-center mb-[clamp(3rem,6vw,5rem)]">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-sky-400 mb-3">
            Infrastructure Remediation
          </p>
          <TerminalTitleSweep
            text="Problems We Solve"
            className="max-w-[16em] mx-auto text-[length:var(--text-h1)] font-heading leading-[1] tracking-[-0.04em] text-slate-50"
          />
          <p className="mt-4 text-[length:var(--text-body-lg)] text-slate-300">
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
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: idx * 0.08 }}
                className="min-w-0"
              >
                <article className="kit-card group h-full flex flex-col justify-between p-[clamp(1.5rem,2.8vw,2.25rem)] bg-[#0d1526]/80 border border-sky-500/15 hover:border-sky-500/40 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="size-10 rounded-lg bg-red-950/40 border border-red-500/20 flex items-center justify-center text-red-400">
                        <Icon className="size-5" />
                      </div>
                      <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-slate-400">
                        {pad(idx + 1)}
                      </span>
                    </div>

                    <div className="flex items-start gap-2 mb-3">
                      <AlertCircle className="size-4 text-amber-400 mt-1 shrink-0" />
                      <h3 className="text-[length:var(--text-body-lg)] font-heading font-medium text-slate-100 group-hover:text-sky-300 transition-colors">
                        {item.problem}
                      </h3>
                    </div>

                    <div className="mt-4 pt-4 border-t border-sky-500/10 flex items-start gap-2.5">
                      <CheckCircle2 className="size-4 text-sky-400 mt-0.5 shrink-0" />
                      <p className="text-sm text-slate-300 leading-relaxed">
                        <strong className="text-sky-400 font-medium">Solution: </strong>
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
