import { motion, useReducedMotion } from "motion/react";
import { UserCheck, MapPin, Shield, CheckCircle } from "lucide-react";

const POINTS = [
  {
    icon: UserCheck,
    title: "Specialist-Led Oversight",
    desc: "Direct communication with lead infrastructure engineer.",
  },
  {
    icon: MapPin,
    title: "Ajman & UAE Coverage",
    desc: "On-site support in Ajman, Dubai, Sharjah & remote UAE-wide.",
  },
  {
    icon: Shield,
    title: "Uncompromising Stability",
    desc: "Built around zero-downtime & data loss prevention.",
  },
  {
    icon: CheckCircle,
    title: "Transparent Pricing",
    desc: "Clear scope, honest hardware recommendations, no bloat.",
  },
];

const EASE = [0.19, 1, 0.22, 1] as const;

export default function AboutKeyhanSection() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="relative py-[var(--section-space)] bg-background text-foreground overflow-hidden border-t border-border/20">
      <div className="w-[var(--container)] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--gap)] gap-y-12 items-start">
          {/* Left Column Text */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent mb-2">
              05 / Engineering Leadership
            </p>

            <h2 className="text-[length:var(--text-h1)] font-heading leading-[0.9] tracking-[0.01em] uppercase text-foreground mb-6">
              About Keyhan IT
            </h2>

            <p className="text-[length:var(--text-body-lg)] text-foreground/85 font-body leading-relaxed mb-4">
              Keyhan IT provides specialist-led IT consulting and infrastructure engineering based in Ajman, UAE. We specialize in designing, deploying, and maintaining reliable server environments, high-performance networking, and secure backup systems for small and medium-sized businesses.
            </p>

            <p className="text-foreground/65 text-sm font-body leading-relaxed mb-8">
              Rather than working through layers of account managers, every project and support contract receives direct, personal oversight by <strong className="text-foreground font-medium">Mohsen Keyhan</strong>. We emphasize clarity, technical rigor, and long-term stability—ensuring your infrastructure operates quietly and securely in the background.
            </p>

            {/* Key Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-border/20">
              {POINTS.map((pt, i) => {
                const Icon = pt.icon;
                return (
                  <motion.div
                    key={pt.title}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: EASE, delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className="size-8 rounded-none bg-card border border-border flex items-center justify-center text-accent shrink-0 mt-0.5">
                      <Icon className="size-4" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm uppercase tracking-wider text-foreground">{pt.title}</h4>
                      <p className="text-xs font-body text-foreground/60 mt-0.5">{pt.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column Profile Card / Hairline Ledger */}
          <div className="lg:col-span-5">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="kit-card p-6 sm:p-8 border border-border relative overflow-hidden"
            >
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border/20">
                <div className="size-14 bg-deep border border-border flex items-center justify-center text-accent font-mono font-semibold text-xl">
                  MK
                </div>
                <div>
                  <h3 className="text-lg font-heading uppercase tracking-wide text-foreground">Mohsen Keyhan</h3>
                  <p className="font-mono text-xs text-accent uppercase tracking-wider mt-0.5">Lead Infrastructure Consultant</p>
                  <p className="text-xs text-foreground/50 mt-0.5">Ajman, United Arab Emirates</p>
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between py-2 border-b border-border/15">
                  <span className="text-foreground/50 uppercase tracking-wider">Core Specialty</span>
                  <span className="text-accent font-medium uppercase">Networking &amp; Servers</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/15">
                  <span className="text-foreground/50 uppercase tracking-wider">Primary Brands</span>
                  <span className="text-foreground uppercase">UniFi • MikroTik • VMware • Veeam</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/15">
                  <span className="text-foreground/50 uppercase tracking-wider">Base Location</span>
                  <span className="text-foreground uppercase">Ajman, UAE</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-foreground/50 uppercase tracking-wider">Service Model</span>
                  <span className="text-accent font-medium uppercase">Remote &amp; On-Site</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border/20">
                <a
                  href="https://wa.me/971545406402"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center justify-center min-h-[3rem]"
                >
                  <span className="btn-label">Discuss Infrastructure Needs</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
