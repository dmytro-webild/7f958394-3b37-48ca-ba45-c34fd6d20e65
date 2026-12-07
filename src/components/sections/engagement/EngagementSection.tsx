import { motion, useReducedMotion } from "motion/react";
import { Layers, CalendarCheck, Zap } from "lucide-react";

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
const EASE = [0.19, 1, 0.22, 1] as const;

export default function EngagementSection() {
  const reduce = useReducedMotion();

  return (
    <section id="engagement" className="relative py-[var(--section-space)] bg-deep text-deep-foreground overflow-hidden border-t border-border/20">
      <div className="w-[var(--container)] mx-auto relative z-10">
        {/* Header */}
        <div className="max-w-[48rem] mx-auto text-center mb-[clamp(3rem,6vw,5rem)]">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent mb-2">
            04 / Flexible Agreements
          </p>
          <h2 className="text-[length:var(--text-h1)] font-heading leading-[0.9] tracking-[0.01em] uppercase text-deep-foreground mb-4">
            Engagement Models
          </h2>
          <p className="text-[length:var(--text-body-lg)] text-deep-foreground/75 font-body leading-relaxed">
            Tailored partnership structures aligned with your operational needs and IT budget.
          </p>
        </div>

        {/* Column Grid */}
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
          {MODELS.map((tier, index) => {
            const Icon = tier.icon;
            return (
              <motion.li
                key={tier.title}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.7, ease: EASE, delay: index * 0.1 }}
                className="min-w-0"
              >
                <article
                  className={`kit-card relative flex h-full flex-col justify-between p-[clamp(1.5rem,2.5vw,2.25rem)] ${
                    tier.popular
                      ? "bg-card border-2 border-accent shadow-[0_0_30px_rgba(0,240,255,0.15)]"
                      : "bg-card border border-border"
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-0.5 shadow-md">
                      Recommended
                    </span>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/20">
                      <div className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent flex items-center gap-2">
                        <span>{pad(index + 1)} / {pad(MODELS.length)}</span>
                        <span>•</span>
                        <span>{tier.label}</span>
                      </div>
                      <div className="size-8 bg-deep border border-border flex items-center justify-center text-accent">
                        <Icon className="size-4" />
                      </div>
                    </div>

                    <h3 className="mt-2 text-[length:var(--text-h3)] font-heading uppercase tracking-wide text-deep-foreground">
                      {tier.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed font-body text-deep-foreground/75">
                      {tier.description}
                    </p>

                    <ul className="mt-6 flex flex-col gap-3 pt-6 border-t border-border/15">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-baseline gap-3">
                          <div aria-hidden="true" className="size-1.5 shrink-0 translate-y-[-0.1em] bg-accent" />
                          <p className="min-w-0 text-xs font-body text-deep-foreground/80">{feature}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border/15">
                    <a
                      href={tier.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-primary w-full text-center justify-center ${
                        tier.popular ? "" : "btn-secondary"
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
