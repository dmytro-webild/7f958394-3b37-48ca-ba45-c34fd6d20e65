import { motion, useReducedMotion } from "motion/react";
import { Wifi, Server, Cpu, Database, ShieldCheck, HardDrive } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const SERVICES = [
  {
    icon: Wifi,
    title: "Networking & Wi-Fi",
    description: "Design, installation, troubleshooting, VLANs, UniFi, MikroTik, and HP switches.",
    tags: ["UniFi", "MikroTik", "HP Switches", "VLANs"],
  },
  {
    icon: Server,
    title: "Windows Server & Active Directory",
    description: "User management, permission structures, Group Policy Objects (GPO), DNS, and DHCP configuration.",
    tags: ["Active Directory", "Group Policy", "DNS / DHCP", "Windows Server"],
  },
  {
    icon: Cpu,
    title: "VMware Virtualization",
    description: "Virtual machine deployment, cluster administration, resource optimization, and migration planning.",
    tags: ["VMware ESXi", "vCenter", "VM Deployment", "Migrations"],
  },
  {
    icon: Database,
    title: "Veeam Backup & Recovery",
    description: "Automated backup routines, disaster recovery architecture, and business continuity strategies.",
    tags: ["Veeam Backup", "Disaster Recovery", "Offsite Copy", "Uptime"],
  },
  {
    icon: ShieldCheck,
    title: "Firewall & Security",
    description: "Basic perimeter security, access control rules, traffic segmentation, and remote access VPNs.",
    tags: ["Perimeter Defense", "VPN Tunnels", "Access Control", "Isolation"],
  },
  {
    icon: HardDrive,
    title: "Hardware & Storage",
    description: "Rack assembly, cable management, NAS/SAN storage arrays, UPS power backups, and office workstations.",
    tags: ["Rack Assembly", "NAS / SAN", "UPS Power", "Workstations"],
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function ServicesSection() {
  const reduce = useReducedMotion();

  return (
    <section id="services" className="relative py-[var(--section-space)] bg-background text-foreground overflow-hidden">
      <div className="w-[var(--container)] mx-auto relative z-10">
        {/* Header */}
        <div className="max-w-[50rem] mx-auto text-center mb-[clamp(3rem,6vw,5rem)]">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-sky-400 mb-3">
            Core Capabilities
          </p>
          <TerminalTitleSweep
            text="Services"
            className="max-w-[16em] mx-auto text-[length:var(--text-h1)] font-heading leading-[1] tracking-[-0.04em] text-slate-50"
          />
          <p className="mt-4 text-[length:var(--text-body-lg)] text-slate-300">
            Planned, configured, and supported with clarity for small and medium-sized businesses.
          </p>
        </div>

        {/* Services Grid */}
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)]">
          {SERVICES.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.li
                key={svc.title}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: idx * 0.08 }}
                className="min-w-0"
              >
                <article className="kit-card group h-full flex flex-col justify-between p-[clamp(1.5rem,2.8vw,2.25rem)] bg-[#0d1526] border border-sky-500/15 hover:border-sky-500/40 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="size-11 rounded-lg bg-sky-950/80 border border-sky-500/30 flex items-center justify-center text-sky-400 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors">
                        <Icon className="size-5" strokeWidth={1.75} />
                      </div>
                      <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-slate-400">
                        {pad(idx + 1)}
                      </span>
                    </div>

                    <h3 className="text-[length:var(--text-h3)] font-heading font-medium text-slate-100 mb-3 group-hover:text-sky-300 transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-6">
                      {svc.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-sky-500/10">
                    {svc.tags.map((tag) => (
                      <span key={tag} className="font-mono text-[11px] text-slate-400 bg-sky-950/40 px-2 py-0.5 rounded border border-sky-500/10 uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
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
