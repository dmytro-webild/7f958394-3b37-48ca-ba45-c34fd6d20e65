import { motion, useReducedMotion } from "motion/react";
import { UserCheck, MapPin, Shield, CheckCircle } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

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

export default function AboutKeyhanSection() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="relative py-[var(--section-space)] bg-background text-foreground overflow-hidden">
      <div className="w-[var(--container)] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--gap)] gap-y-12 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-sky-400 mb-3">
              Engineering Leadership
            </p>

            <TerminalTitleSweep
              text="About Keyhan IT"
              className="max-w-[16em] text-[length:var(--text-h1)] font-heading leading-[1] tracking-[-0.04em] text-slate-50 mb-6"
            />

            <p className="text-[length:var(--text-body-lg)] text-slate-300 leading-relaxed mb-4">
              Keyhan IT provides specialist-led IT consulting and infrastructure engineering based in Ajman, UAE. We specialize in designing, deploying, and maintaining reliable server environments, high-performance networking, and secure backup systems for small and medium-sized businesses.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Rather than working through layers of account managers, every project and support contract receives direct, personal oversight by <strong className="text-slate-200 font-medium">Mohsen Keyhan</strong>. We emphasize clarity, technical rigor, and long-term stability—ensuring your infrastructure operates quietly and securely in the background.
            </p>

            {/* Key Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-sky-500/15">
              {POINTS.map((pt, i) => {
                const Icon = pt.icon;
                return (
                  <motion.div
                    key={pt.title}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className="size-8 rounded-lg bg-sky-950/60 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 mt-0.5">
                      <Icon className="size-4" />
                    </div>
                    <div>
                      <h4 className="font-heading text-sm font-medium text-slate-200">{pt.title}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">{pt.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column Profile Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
              className="kit-card rounded-[var(--radius-card)] bg-[#0d1526] p-8 border border-sky-500/20 shadow-2xl relative overflow-hidden"
            >
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-sky-500/15">
                <div className="size-14 rounded-xl bg-sky-950 border border-sky-500/30 flex items-center justify-center text-sky-400 font-mono font-bold text-xl">
                  MK
                </div>
                <div>
                  <h3 className="text-lg font-heading font-medium text-slate-100">Mohsen Keyhan</h3>
                  <p className="font-mono text-xs text-sky-400 uppercase tracking-wider mt-0.5">Lead Infrastructure Consultant</p>
                  <p className="text-xs text-slate-400 mt-0.5">Ajman, United Arab Emirates</p>
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between py-1.5 border-b border-sky-500/10">
                  <span className="text-slate-400">Core Specialty</span>
                  <span className="text-sky-300 font-medium">Networking &amp; Servers</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-sky-500/10">
                  <span className="text-slate-400">Primary Brands</span>
                  <span className="text-slate-200">UniFi • MikroTik • VMware • Veeam</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-sky-500/10">
                  <span className="text-slate-400">Base Location</span>
                  <span className="text-slate-200">Ajman, UAE</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-400">Service Model</span>
                  <span className="text-sky-400 font-medium">Remote &amp; On-Site</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-sky-500/15">
                <a
                  href="https://wa.me/971545406402"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center justify-center"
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
