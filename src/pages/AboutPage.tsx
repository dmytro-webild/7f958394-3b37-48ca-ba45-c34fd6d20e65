import { motion, useReducedMotion } from "motion/react";
import { GraduationCap, Mail, Phone, MapPin, Building2, UserCheck, ShieldCheck } from "lucide-react";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import StrandField from "@/components/kit/StrandField";
import SkewMarqueeCta from "@/components/sections/cta/SkewMarqueeCta";
import Reveal from "@/components/kit/Reveal";
import MakroTitle from "@/components/kit/MakroTitle";
import { useSiteForm } from "@/components/kit/submitForm";

export default function AboutPage() {
  const form = useSiteForm();
  const reduce = useReducedMotion();

  const careerHistory = [
    {
      company: "Davinko Co.",
      role: "IT Manager",
      duration: "3 years",
      description: "Managed IT for a manufacturing business, including office-to-factory connectivity, server systems and backup implementation.",
    },
    {
      company: "Sapramin Holding",
      role: "IT Manager",
      duration: "4 years",
      description: "Managed IT across multiple branches, including user access, shared systems, storage, virtual desktops and business communications.",
    },
    {
      company: "Adak Khodro",
      role: "IT Manager",
      duration: "3 years",
      description: "Implemented networks connecting sales locations and centralised access to business applications.",
    },
  ];

  const highlights = [
    { value: "10 Years", label: "In-House IT & Management Experience" },
    { value: "70+ Projects", label: "Delivered Alongside Management Roles" },
    { value: "Keyhan IT", label: "Practical IT Support Across UAE" },
  ];

  return (
    <>
      <ScrollToneBackdrop />
      <StrandField />

      {/* HERO SECTION */}
      <section
        id="about-hero"
        className="relative pt-[clamp(3.5rem,6vw,5.5rem)] pb-[var(--section-space)] text-foreground"
        data-webild-section="AboutHero"
        data-section="about-hero"
      >
        <div className="w-[var(--container)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column Intro Text */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 flex flex-col gap-6"
            >
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-card border border-border text-xs font-medium text-muted-foreground shadow-sm">
                <span className="size-2 rounded-full bg-primary animate-pulse" />
                <span>IT Consultant & Implementation Specialist</span>
              </div>

              <div className="flex flex-col gap-3">
                <h1 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground">
                  Mohsen Keyhan
                </h1>
                <p className="text-[length:var(--text-h3)] font-medium text-foreground/90 leading-[1.3]">
                  Experience Inside Businesses. Practical Support for Yours.
                </p>
              </div>

              <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
                I bring 10 years of IT experience, including IT management roles and more than 70 projects delivered alongside my management responsibilities. Today, through Keyhan IT, I am bringing that experience to businesses across the UAE.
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
                  href="mailto:mohsen.keyhan1990@gmail.com"
                  className="btn-secondary"
                >
                  Email Mohsen
                </a>
              </div>

              {/* High-level Experience Stat Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border">
                {highlights.map((item, i) => (
                  <div key={i} className="p-4 rounded-[var(--radius-card)] bg-card border border-border shadow-sm">
                    <div className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-bold text-foreground">
                      {item.value}
                    </div>
                    <div className="text-[length:var(--text-small)] text-muted-foreground mt-1 leading-snug">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column Portrait Box / Frame */}
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-[var(--radius-card)] bg-card border border-border shadow-lg p-5 sm:p-6 flex flex-col gap-5">
                {/* Responsive Portrait Container */}
                <div className="relative aspect-[4/5] sm:aspect-[3/4] rounded-[var(--radius-image)] overflow-hidden bg-muted/60 border border-border flex flex-col items-center justify-center p-6 text-center group">
                  {/* Portrait Placeholder Illustration */}
                  <div className="relative z-10 flex flex-col items-center justify-center gap-4 max-w-xs">
                    <div className="size-20 rounded-full bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shadow-inner">
                      <UserCheck className="size-10" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-semibold text-foreground">
                        Mohsen Keyhan
                      </h3>
                      <p className="text-[length:var(--text-small)] text-muted-foreground font-medium">
                        IT Consultant & Project Delivery Partner
                      </p>
                    </div>
                    <div className="px-3.5 py-1.5 rounded-full bg-card/90 border border-border text-[11px] text-muted-foreground shadow-sm backdrop-blur-sm">
                      Portrait Placeholder — UAE On-Site Support
                    </div>
                  </div>

                  {/* Subtle background glow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-primary/5 opacity-80" />
                </div>

                <div className="pt-2 border-t border-border flex flex-col gap-2.5">
                  <div className="flex items-center gap-3 text-[length:var(--text-small)] text-muted-foreground">
                    <MapPin className="size-4 text-foreground shrink-0" />
                    <span>Ajman, UAE (Supporting businesses across the UAE)</span>
                  </div>
                  <div className="flex items-center gap-3 text-[length:var(--text-small)] text-muted-foreground">
                    <Mail className="size-4 text-foreground shrink-0" />
                    <a href="mailto:mohsen.keyhan1990@gmail.com" className="hover:text-foreground transition-colors">
                      mohsen.keyhan1990@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-[length:var(--text-small)] text-muted-foreground">
                    <Phone className="size-4 text-foreground shrink-0" />
                    <a href="https://wa.me/971545406402" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                      +971 54 540 6402 (WhatsApp & Call)
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* MY STORY */}
      <section
        id="my-story"
        className="py-[var(--section-space)] bg-muted/40 border-y border-border"
        data-webild-section="MyStory"
        data-section="my-story"
      >
        <div className="w-[var(--container)] mx-auto">
          <div className="max-w-3xl flex flex-col gap-8">
            <Reveal variant="up" className="flex flex-col gap-3">
              <span className="text-[length:var(--text-small)] font-semibold uppercase tracking-widest text-muted-foreground">My Story</span>
              <MakroTitle text="Understanding IT From Your Side of the Business" className="text-[length:var(--text-h2)] leading-[var(--heading-leading)]" />
            </Reveal>

            <div className="flex flex-col gap-5 text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
              <Reveal variant="up" delay={0.1}>
                <p className="bg-card p-6 sm:p-7 rounded-[var(--radius-card)] border border-border shadow-sm text-foreground">
                  Managing IT inside companies taught me how closely technology affects everyday work. When employees cannot access files, office connectivity becomes unreliable or systems do not support the way departments work, the impact reaches far beyond IT.
                </p>
              </Reveal>

              <Reveal variant="up" delay={0.2}>
                <p className="bg-card p-6 sm:p-7 rounded-[var(--radius-card)] border border-border shadow-sm">
                  My experience spans manufacturing, a multi-branch holding and automotive businesses. I have supported users, managed access to shared systems, connected offices and branches, and implemented backup and recovery solutions.
                </p>
              </Reveal>

              <Reveal variant="up" delay={0.3}>
                <p className="bg-card p-6 sm:p-7 rounded-[var(--radius-card)] border border-border shadow-sm">
                  Alongside those responsibilities, I delivered more than 70 IT projects. Working across these environments shaped my approach: <strong className="text-foreground font-semibold">understand the real problem, choose a suitable solution and make sure people can use it.</strong>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* WHY KEYHAN IT */}
      <section
        id="why-keyhan-it"
        className="py-[var(--section-space)]"
        data-webild-section="WhyKeyhanIT"
        data-section="why-keyhan-it"
      >
        <div className="w-[var(--container)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <Reveal variant="up" className="lg:col-span-5 flex flex-col gap-4">
              <span className="text-[length:var(--text-small)] font-semibold uppercase tracking-widest text-muted-foreground">Why Keyhan IT</span>
              <MakroTitle text="Putting That Experience to Work for More Businesses" className="text-[length:var(--text-h2)] leading-[var(--heading-leading)]" />
              <div className="size-16 rounded-2xl bg-card border border-border text-foreground flex items-center justify-center mt-4 shadow-sm">
                <ShieldCheck className="size-8" strokeWidth={1.5} />
              </div>
            </Reveal>

            <Reveal variant="up" delay={0.15} className="lg:col-span-7">
              <div className="bg-card p-6 sm:p-8 rounded-[var(--radius-card)] border border-border shadow-sm flex flex-col gap-4">
                <p className="text-[length:var(--text-body-lg)] text-foreground leading-relaxed">
                  I decided to make this experience available to multiple businesses across the UAE. Through Keyhan IT, I help companies solve daily IT problems, organise file access, improve office Wi-Fi and connectivity, and assess software options for finance, sales, administration and IT.
                </p>
                <div className="pt-4 border-t border-border">
                  <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
                    My focus is on practical improvements that suit your people, working environment and budget, with clear explanations, coordinated implementation and useful handover guidance.
                  </p>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* PROFESSIONAL EXPERIENCE & EDUCATION */}
      <section
        id="professional-experience"
        className="py-[var(--section-space)] bg-deep text-deep-foreground"
        data-webild-section="ProfessionalExperience"
        data-section="professional-experience"
        data-tone="deep"
      >
        <div className="w-[var(--container)] mx-auto">
          
          <Reveal variant="up" className="max-w-2xl mb-12 flex flex-col gap-3">
            <span className="text-[length:var(--text-small)] font-semibold uppercase tracking-widest text-accent">Career Background</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] text-white leading-[var(--heading-leading)]">
              Professional Experience
            </h2>
            <p className="text-zinc-300 text-[length:var(--text-body-lg)]">
              In-house IT management roles delivering infrastructure, user support, and network deployments.
            </p>
          </Reveal>

          {/* Former Employers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {careerHistory.map((item, idx) => (
              <Reveal key={idx} variant="up" delay={idx * 0.1}>
                <div className="bg-neutral-900/80 border border-white/15 rounded-[var(--radius-card)] p-6 flex flex-col justify-between h-full gap-4 hover:border-white/30 transition-colors shadow-lg">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between text-xs text-accent">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 border border-white/15">
                        <Building2 className="size-3.5" />
                        {item.role}
                      </span>
                      <span>{item.duration}</span>
                    </div>

                    <div>
                      <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-white font-semibold">
                        {item.company}
                      </h3>
                      <p className="text-[length:var(--text-small)] text-accent font-medium mt-0.5">
                        {item.role}
                      </p>
                    </div>

                    <p className="text-[length:var(--text-small)] text-zinc-300 leading-relaxed pt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Education Card */}
          <div id="education" data-webild-section="Education" data-section="education">
            <Reveal variant="up" delay={0.3}>
              <div className="bg-neutral-900/80 border border-white/15 rounded-[var(--radius-card)] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="size-12 rounded-xl bg-white/10 text-accent flex items-center justify-center shrink-0 border border-white/15">
                    <GraduationCap className="size-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[length:var(--text-small)] font-semibold uppercase tracking-widest text-accent">Education</span>
                    <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-white font-semibold">
                      Bachelor's degree in Computer Engineering / IT
                    </h3>
                    <p className="text-[length:var(--text-small)] text-zinc-300">
                      Islamic Azad University, Karaj Branch
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </section>

      {/* CLOSING / CONTACT SECTION */}
      <section
        id="about-contact"
        className="py-[var(--section-space)] text-foreground"
        data-webild-section="AboutContact"
        data-section="about-contact"
      >
        <div className="w-[var(--container)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Contact Details */}
            <Reveal variant="up" className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-[length:var(--text-small)] font-semibold uppercase tracking-widest text-muted-foreground">Get In Touch</span>
                <MakroTitle text="Let's Make IT Work Better for Your Business." className="text-[length:var(--text-h2)] leading-[var(--heading-leading)]" />
                <p className="text-[length:var(--text-body-lg)] text-muted-foreground">
                  Tell me what is slowing your team down or what you would like to improve.
                </p>
              </div>

              <div className="pt-2 flex flex-col gap-4">
                <a
                  href="https://wa.me/971545406402"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary self-start"
                >
                  Discuss Your Project
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-4 rounded-[var(--radius-card)] bg-card border border-border shadow-sm flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">WhatsApp</span>
                    <p className="text-sm font-medium text-foreground">
                      <a href="https://wa.me/971545406402" target="_blank" rel="noopener noreferrer" className="hover:underline transition-colors">
                        +971 54 540 6402
                      </a>
                    </p>
                  </div>

                  <div className="p-4 rounded-[var(--radius-card)] bg-card border border-border shadow-sm flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">Phone</span>
                    <p className="text-sm font-medium text-foreground">
                      <a href="tel:+971545406402" className="hover:underline transition-colors">
                        +971 54 540 6402
                      </a>
                    </p>
                  </div>

                  <div className="p-4 rounded-[var(--radius-card)] bg-card border border-border shadow-sm flex flex-col gap-1 sm:col-span-2">
                    <span className="text-xs text-muted-foreground">Email</span>
                    <p className="text-sm font-medium text-foreground">
                      <a href="mailto:mohsen.keyhan1990@gmail.com" className="hover:underline transition-colors">
                        mohsen.keyhan1990@gmail.com
                      </a>
                    </p>
                  </div>

                  <div className="p-4 rounded-[var(--radius-card)] bg-card border border-border shadow-sm flex flex-col gap-1 sm:col-span-2">
                    <span className="text-xs text-muted-foreground">Location</span>
                    <p className="text-sm font-medium text-foreground">
                      Ajman, UAE (Supporting businesses across the UAE)
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Interactive Form */}
            <Reveal variant="up" delay={0.15} className="lg:col-span-6">
              <div className="rounded-[var(--radius-card)] bg-deep p-2 text-deep-foreground shadow-xl">
                <div className="px-6 pt-6 pb-2">
                  <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-white">
                    Send Direct Message
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Reach Mohsen Keyhan directly to discuss IT improvements for your company.
                  </p>
                </div>

                <form onSubmit={form.onSubmit} className="flex flex-col gap-5 rounded-[calc(var(--radius-card)-0.5rem)] bg-card p-6 text-card-foreground">
                  {form.honeypot}
                  
                  <div className="flex flex-col gap-1">
                    <label htmlFor="about-form-name" className="text-xs text-muted-foreground">Full Name</label>
                    <input
                      id="about-form-name"
                      name="name"
                      required
                      placeholder="Your name"
                      disabled={form.sent}
                      className="w-full border-0 border-b border-border bg-transparent pb-2 text-sm text-foreground outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="about-form-email" className="text-xs text-muted-foreground">Email Address</label>
                    <input
                      id="about-form-email"
                      name="email"
                      type="email"
                      required
                      placeholder="mohsen.keyhan1990@gmail.com"
                      disabled={form.sent}
                      className="w-full border-0 border-b border-border bg-transparent pb-2 text-sm text-foreground outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="about-form-company" className="text-xs text-muted-foreground">Company / Location</label>
                    <input
                      id="about-form-company"
                      name="company"
                      placeholder="Company or location in UAE"
                      disabled={form.sent}
                      className="w-full border-0 border-b border-border bg-transparent pb-2 text-sm text-foreground outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="about-form-message" className="text-xs text-muted-foreground">How can I help your business?</label>
                    <textarea
                      id="about-form-message"
                      name="message"
                      required
                      rows={3}
                      placeholder="Tell Mohsen what is slowing your team down or what you would like to improve."
                      disabled={form.sent}
                      className="w-full resize-none border-0 border-b border-border bg-transparent pb-2 text-sm text-foreground outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground"
                    />
                  </div>

                  <div className="pt-2 flex flex-col gap-3">
                    <button
                      type="submit"
                      disabled={form.sent || form.sending}
                      className="btn-primary w-full disabled:opacity-60"
                    >
                      {form.sending ? "Sending..." : form.sent ? "Message Sent!" : "Discuss Your Project"}
                    </button>
                    <a
                      href="https://wa.me/971545406402"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary w-full"
                    >
                      Chat on WhatsApp (+971 54 540 6402)
                    </a>
                  </div>

                  {form.sent && (
                    <p className="text-xs text-muted-foreground text-center font-medium pt-1">
                      Thank you! Mohsen will respond to your message promptly.
                    </p>
                  )}
                </form>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* SKEW MARQUEE BANNER */}
      <div id="cta-skew-marquee" data-webild-section="SkewMarqueeCta" data-webild-section-id="SkewMarqueeCta-About" data-section="cta-skew-marquee">
        <SkewMarqueeCta
          text="MOHSEN KEYHAN • KEYHAN IT • IT CONSULTANT & IMPLEMENTATION SPECIALIST • UAE"
          secondText="10 YEARS EXPERIENCE • 70+ PROJECTS DELIVERED • PRACTICAL SUPPORT FOR YOUR BUSINESS"
        />
      </div>
    </>
  );
}
