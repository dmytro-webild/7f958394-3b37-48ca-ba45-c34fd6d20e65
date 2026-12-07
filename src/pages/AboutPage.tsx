import { motion } from "motion/react";
import { Shield, Server, Wifi, Wrench, CheckCircle2, UserCheck, Mail, Phone, MapPin, Cpu, HardDrive, Layers, ArrowRight } from "lucide-react";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import StrandField from "@/components/kit/StrandField";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import SkewMarqueeCta from "@/components/sections/cta/SkewMarqueeCta";
import Reveal from "@/components/kit/Reveal";

export default function AboutPage() {
  const stats = [
    { value: "10+ Yrs", label: "Technical Experience" },
    { value: "100%", label: "Direct Support Commitment" },
    { value: "UniFi & MikroTik", label: "Certified Hardware Standards" },
    { value: "Ajman & Dubai", label: "UAE On-Site & Remote Coverage" },
  ];

  const corePrinciples = [
    {
      icon: UserCheck,
      title: "Direct Technical Ownership",
      description: "Work directly with Mohsen Keyhan from system audit to deployment. No call centers, middle management, or outsourced sub-contractors.",
    },
    {
      icon: Shield,
      title: "Preventative Maintenance (AMC)",
      description: "Proactive monthly checks, automated backup verifications, and firmware updates designed to prevent downtime before it occurs.",
    },
    {
      icon: Layers,
      title: "Transparent Documentation",
      description: "Complete network topology maps, IP assignment matrices, active directory documentation, and credentials handed directly to you.",
    },
    {
      icon: Wrench,
      title: "Tailored Tool Selection",
      description: "Unbiased software and hardware guidance based strictly on your operational workload, scalability needs, and budget requirements.",
    },
  ];

  const skillCategories = [
    {
      title: "Networking & Wi-Fi",
      icon: Wifi,
      description: "High-performance office networking, VLAN traffic segregation, and seamless wireless mesh infrastructure.",
      tools: ["Ubiquiti UniFi", "MikroTik RouterOS", "HP / Aruba Switches", "VLANs & Subnetting", "VPN / IPsec Tunnels", "Bandwidth Management"],
    },
    {
      title: "Servers & Virtualization",
      icon: Server,
      description: "Centralized identity management, group security policies, and high-availability virtual machines.",
      tools: ["Windows Server 2016–2025", "Active Directory (AD DS)", "Group Policy (GPO)", "DNS & DHCP Services", "VMware ESXi / vSphere", "User Access Control"],
    },
    {
      title: "Backup & Data Protection",
      icon: HardDrive,
      description: "Automated, off-site disaster recovery strategies and rapid restore testing for business continuity.",
      tools: ["Veeam Backup & Replication", "Automated Restore Testing", "Cloud Offsite Repositories", "NAS & SAN Storage", "Ransomware Safeguards", "System Image Snapshots"],
    },
    {
      title: "Workplace & Hardware Support",
      icon: Cpu,
      description: "Comprehensive end-user support, device deployment, and routine workplace system optimization.",
      tools: ["Desktop & Laptop Setup", "Print Server Integration", "Software Compatibility", "Remote Support & AMC", "Hardware Upgrades", "Peripheral Configuration"],
    },
  ];

  const careerSteps = [
    {
      period: "Focus Area 01",
      title: "Network Infrastructure & Wireless Security",
      description: "Designing and configuring enterprise-grade networking using MikroTik routers, UniFi access points, and HP managed switches. Implementing strict firewall policies and secure guest network isolation.",
    },
    {
      period: "Focus Area 02",
      title: "Windows Server & VMware Administration",
      description: "Building resilient Active Directory domain structures, implementing automated Group Policy configurations, managing VMware virtualization clusters, and standardizing user permissions across organizations.",
    },
    {
      period: "Focus Area 03",
      title: "Veeam Backup & Disaster Recovery",
      description: "Establishing bulletproof data preservation routines. Deploying Veeam Backup & Replication solutions with automated snapshot verification to ensure reliable recovery during system failures.",
    },
    {
      period: "Focus Area 04",
      title: "Keyhan IT Support & AMC Services in UAE",
      description: "Providing tailored, project-based delivery and Annual Maintenance Contracts (AMC) for businesses across Ajman, Dubai, and the Northern Emirates with rapid response times and clear handovers.",
    },
  ];

  return (
    <>
      <ScrollToneBackdrop />
      <StrandField />

      {/* Hero Section */}
      <section id="about-hero" className="relative pt-[calc(var(--section-space)*0.75)] pb-[var(--section-space)]" data-webild-section="AboutHero" data-section="about-hero">
        <div className="w-[var(--container)] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column Text */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border text-xs font-medium tracking-wide text-muted-foreground shadow-sm">
                <span className="size-2 rounded-full bg-accent animate-pulse" />
                About Mohsen Keyhan
              </div>

              <h1 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[1.15] text-foreground tracking-[var(--heading-tracking)]">
                Direct IT Infrastructure & Network Engineering in UAE
              </h1>

              <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
                I am <strong className="text-foreground font-semibold">Mohsen Keyhan</strong>, an IT Infrastructure & Network Security specialist based in Ajman, UAE. I help businesses eliminate recurring computer issues, build reliable UniFi and MikroTik networks, and protect critical corporate data with Veeam backups and Windows Server virtualization.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="https://wa.me/971545406402"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Discuss Your Project
                </a>
                <a
                  href="#about-contact"
                  className="btn-secondary"
                >
                  Send Message
                </a>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-border/80">
                {stats.map((stat, i) => (
                  <div key={i} className="space-y-1">
                    <div className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column Image & Profile Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-[var(--radius-card)] overflow-hidden bg-card border border-border shadow-xl p-3">
                <div className="relative aspect-[4/3] rounded-[var(--radius-image)] overflow-hidden bg-muted mb-4">
                  <img
                    src="https://img.b2bpic.net/free-photo/data-center-engineer-coding-notebook-adjusting-power-settings_482257-120677.jpg"
                    alt="Data center engineer coding on notebook adjusting power settings"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-xs font-semibold tracking-wider uppercase text-accent">Keyhan Network Security</p>
                    <p className="text-sm font-medium">Mohsen Keyhan — Technical Director & Lead Engineer</p>
                  </div>
                </div>

                <div className="px-2 pb-2 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="size-4 text-accent shrink-0" />
                    <span>Based in Ajman, UAE — On-site & remote IT support</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Mail className="size-4 text-accent shrink-0" />
                    <a href="mailto:mohsen.keyhan1990@gmail.com" className="hover:text-foreground transition-colors">
                      mohsen.keyhan1990@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Phone className="size-4 text-accent shrink-0" />
                    <a href="https://wa.me/971545406402" className="hover:text-foreground transition-colors">
                      +971 54 540 6402 (WhatsApp)
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section id="about-philosophy" className="py-[var(--section-space)] bg-muted/40 border-y border-border/60" data-webild-section="AboutPhilosophy" data-section="about-philosophy">
        <div className="w-[var(--container)] mx-auto px-4 sm:px-6">
          <Reveal variant="up" className="max-w-2xl mb-12 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Engineering Standard</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-foreground">
              How I Work with Your Team
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body)]">
              IT infrastructure should enable your business to focus on growth without constant technology headaches or unexpected downtime.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {corePrinciples.map((principle, idx) => {
              const IconComp = principle.icon;
              return (
                <Reveal key={idx} variant="up" delay={idx * 0.1}>
                  <div className="bg-card text-card-foreground p-6 sm:p-8 rounded-[var(--radius-card)] border border-border shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow h-full">
                    <div className="space-y-4">
                      <div className="size-12 rounded-xl bg-accent/20 text-foreground flex items-center justify-center">
                        <IconComp className="size-6 text-foreground" />
                      </div>
                      <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground">
                        {principle.title}
                      </h3>
                      <p className="text-muted-foreground text-[length:var(--text-body)] leading-relaxed">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Skills & Expertise */}
      <section id="about-skills" className="py-[var(--section-space)]" data-webild-section="AboutSkills" data-section="about-skills">
        <div className="w-[var(--container)] mx-auto px-4 sm:px-6">
          <Reveal variant="up" className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Technical Scope</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-foreground">
              Core Systems & Technical Expertise
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body)]">
              Extensive hands-on configuration experience across leading networking hardware, server operating systems, and data protection platforms.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {skillCategories.map((cat, i) => {
              const IconComp = cat.icon;
              return (
                <Reveal key={i} variant="up" delay={i * 0.1}>
                  <div className="bg-card p-6 sm:p-8 rounded-[var(--radius-card)] border border-border shadow-sm space-y-6 h-full flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="size-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <IconComp className="size-5" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-foreground">
                            {cat.title}
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {cat.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border/80">
                      <p className="text-xs font-semibold uppercase text-muted-foreground mb-3">Key Technologies & Capabilities</p>
                      <div className="flex flex-wrap gap-2">
                        {cat.tools.map((t, tidx) => (
                          <span
                            key={tidx}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-muted text-foreground text-xs font-medium border border-border/50"
                          >
                            <CheckCircle2 className="size-3 text-accent shrink-0" />
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Focus Areas & Project Delivery */}
      <section id="about-milestones" className="py-[var(--section-space)] bg-deep text-deep-foreground" data-webild-section="AboutMilestones" data-section="about-milestones" data-tone="deep">
        <div className="w-[var(--container)] mx-auto px-4 sm:px-6">
          <Reveal variant="up" className="max-w-2xl mb-14 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent">Structured Delivery</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-white">
              End-to-End Infrastructure Implementation
            </h2>
            <p className="text-muted-foreground text-[length:var(--text-body)]">
              From fresh office setups to legacy network revamps and annual maintenance contracts (AMC).
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerSteps.map((step, idx) => (
              <Reveal key={idx} variant="up" delay={idx * 0.1}>
                <div className="bg-card/10 backdrop-blur-sm border border-white/10 rounded-[var(--radius-card)] p-6 flex flex-col justify-between space-y-4 h-full">
                  <div className="space-y-3">
                    <span className="inline-block text-xs font-mono font-bold uppercase text-accent tracking-wider">
                      {step.period}
                    </span>
                    <h3 className="font-[family-name:var(--font-heading)] text-lg text-white font-medium leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  <div className="pt-2">
                    <div className="flex items-center gap-1 text-xs text-accent font-medium">
                      <span>Quality Assured</span>
                      <ArrowRight className="size-3.5" />
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <div id="about-contact" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-About" data-section="about-contact">
        <ContactDarkFormCard
          title="Connect with Mohsen Keyhan"
          formTitle="Discuss Your Business IT Needs"
          fields={{
            name: "Full Name",
            email: "Work Email",
            company: "Company / Location",
            message: "Project Scope or Support Requirement"
          }}
          placeholders={{
            name: "Your name",
            email: "mohsen.keyhan1990@gmail.com",
            company: "Company or location in UAE",
            message: "Tell Mohsen about your networking, server, or AMC IT support requirements."
          }}
          submitText="Submit Inquiry"
          sendingText="Sending inquiry..."
          successText="Thank you. Mohsen will reach out to you directly."
          errorText="Unable to send. Please contact via WhatsApp +971 54 540 6402 or email mohsen.keyhan1990@gmail.com."
          imageSrc="https://img.b2bpic.net/free-photo/male-electrician-uniform-working-switchboard-electricity_169016-67788.jpg"
          imageAlt="Male electrician in uniform working in a switchboard Electricity"
          ariaLabel="Contact Mohsen Keyhan IT technical support"
        />
      </div>

      <div id="cta-skew-marquee" data-webild-section="SkewMarqueeCta" data-webild-section-id="SkewMarqueeCta-About" data-section="cta-skew-marquee">
        <SkewMarqueeCta
          text="MOHSEN KEYHAN • KEYHAN NETWORK SECURITY • RELIABLE UAE IT INFRASTRUCTURE"
          secondText="NETWORKS & WI-FI • WINDOWS SERVER & VMWARE • VEEAM BACKUPS • DIRECT IT SUPPORT"
        />
      </div>
    </>
  );
}
