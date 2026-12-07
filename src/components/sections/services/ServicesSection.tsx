import { motion, useReducedMotion } from "motion/react";
import { Wifi, Server, Cpu, Database, ShieldCheck, HardDrive } from "lucide-react";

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
const EASE = [0.19, 1, 0.22, 1] as const;

export default function ServicesSection() {
  const reduce = useReducedMotion();

  return (
    <section id="services" className="relative py-[var(--section-space)] bg-background text-foreground overflow-hidden border-t border-border/20">
      <div className="w-[var(--container)] mx-auto relative z-10">
        {/* Header */}
        <div className="max-w-[48rem] mx-auto text-center mb-[clamp(3rem,6vw,5rem)]">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent mb-2">
            01 / Core Capabilities
          </p>
          <h2 className="text-[length:var(--text-h1)] font-heading leading-[0.9] tracking-[0.01em] uppercase text-foreground mb-4">
            Services
          </h2>
          <p className="text-[length:var(--text-body-lg)] text-foreground/75 font-body leading-relaxed">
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
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.7, ease: EASE, delay: idx * 0.08 }}
                className="min-w-0"
              >
                <article className="kit-card group h-full flex flex-col justify-between p-[clamp(1.5rem,2.5vw,2rem)] transition-colors duration-300 hover:border-accent/50">
                  <div>
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/20">
                      <div className="size-10 rounded-none bg-card border border-border flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                        <Icon className="size-5" strokeWidth={1.75} />
                      </div>
                      <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/40">
                        {pad(idx + 1)} / {pad(SERVICES.length)}
                      </span>
                    </div>

                    <h3 className="text-[length:var(--text-h3)] font-heading uppercase tracking-wide text-foreground mb-3 group-hover:text-accent transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-foreground/75 text-sm leading-relaxed mb-6 font-body">
                      {svc.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/15">
                    {svc.tags.map((tag) => (
                      <span key={tag} className="font-mono text-[11px] text-foreground/60 bg-foreground/5 px-2 py-0.5 border border-border/10 uppercase tracking-wider">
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
