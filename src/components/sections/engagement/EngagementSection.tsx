import { motion, useReducedMotion } from "motion/react";
import { Layers, CalendarCheck, Zap } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const MODELS = [
  {
    label: "Turnkey Deployments",
    title: "Project-Based",
    description: "Defined scope, fixed outcome, and structured step-by-step delivery for new installations, migrations, or server upgrades.",
    features: ["Fixed project scope & budget", "Clear milestone deliverables", "Zero-downtime cutover plan", "Full documentation handover"],
    cta: { text: "Schedule Consultation", href: "https://wa.me/971545406402" },
    icon: Layers,
    popular: false,
  },
  {
    label: "Proactive Partnership",
    title: "Monthly Support Retainer",
    description: "Ongoing infrastructure management, regular server maintenance, Active Directory administration, and priority response.",
    features: ["Dedicated monthly allocation", "Proactive monitoring & backups", "Priority emergency response", "On-site & remote coverage"],
    cta: { text: "Discuss Retainer Plan", href: "https://wa.me/971545406402" },
    icon: CalendarCheck,
    popular: true,
  },
  {
    label: "Rapid Incident Response",
    title: "Emergency / Ad-hoc",
    description: "On-demand technical assistance for sudden server failures, network dropouts, firewall lockouts, or critical outages.",
    features: ["Rapid dispatch in Ajman & UAE", "Immediate remote diagnosis", "Hardware recovery & isolation", "Pay-as-you-go incident fee"],
    cta: { text: "Request Support", href: "https://wa.me/971545406402" },
    icon: Zap,
    popular: false,
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function EngagementSection() {
  const reduce = useReducedMotion();

  return (
    <section id="engagement" className="relative py-[var(--section-space)] bg-deep text-deep-foreground overflow-hidden">
      <div className="w-[var(--container)] mx-auto relative z-10">
        {/* Header */}
        <div className="max-w-[50rem] mx-auto text-center mb-[clamp(3rem,6vw,5rem)]">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-sky-400 mb-3">
            Flexible Agreements
          </p>
          <TerminalTitleSweep
            text="Engagement Models"
            className="max-w-[16em] mx-auto text-[length:var(--text-h1)] font-heading leading-[1] tracking-[-0.04em] text-slate-50"
          />
          <p className="mt-4 text-[length:var(--text-body-lg)] text-slate-300">
            Tailored partnership structures aligned with your operational needs and IT budget.
          </p>
        </div>

        {/* Cards Grid */}
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
          {MODELS.map((tier, index) => {
            const Icon = tier.icon;
            return (
              <motion.li
                key={tier.title}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
                className="min-w-0"
              >
                <article
                  className={`kit-card relative flex h-full flex-col p-[clamp(1.5rem,2.8vw,2.5rem)] ${
                    tier.popular
                      ? "bg-[#0d1c33] border-2 border-sky-400 shadow-[0_0_35px_rgba(56,189,248,0.18)]"
                      : "bg-[#0d1526]/80 border border-sky-500/15"
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-sky-400 text-slate-950 font-mono text-[11px] uppercase font-bold tracking-widest px-3 py-0.5 rounded-full shadow-md">
                      Recommended
                    </span>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <div className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-sky-400 flex items-center gap-2">
                      <span>{pad(index + 1)}</span>
                      <span>/</span>
                      <span>{tier.label}</span>
                    </div>
                    <div className="size-9 rounded-lg bg-sky-950/80 border border-sky-500/30 flex items-center justify-center text-sky-400">
                      <Icon className="size-4.5" />
                    </div>
                  </div>

                  <h3 className="mt-2 text-[length:var(--text-h3)] font-heading font-medium text-slate-100">
                    {tier.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {tier.description}
                  </p>

                  <ul className="mt-6 flex flex-col gap-3 pt-6 border-t border-sky-500/15">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-baseline gap-3">
                        <div aria-hidden="true" className="size-[0.45rem] shrink-0 translate-y-[-0.1em] rounded-full bg-sky-400" />
                        <p className="min-w-0 text-xs text-slate-200">{feature}</p>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    <a
                      href={tier.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-primary w-full text-center justify-center ${
                        tier.popular ? "bg-sky-400 text-slate-950 hover:bg-sky-300" : ""
                      }`}
                    >
                      <span className="btn-label">{tier.cta.text}</span>
                    </a>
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
