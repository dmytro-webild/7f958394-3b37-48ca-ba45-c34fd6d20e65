import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const FAQS = [
  {
    title: "Do you provide on-site support in Ajman and other Emirates?",
    description: "Yes, we provide physical on-site hardware installation, cabling, server rack assembly, and hands-on troubleshooting in Ajman, Dubai, and Sharjah, as well as remote support across all UAE Emirates.",
  },
  {
    title: "Can you work with existing infrastructure?",
    description: "Yes, we audit, clean up, and optimize existing network hardware, switches, Active Directory environments, and server setups wherever possible without forcing unnecessary hardware replacements.",
  },
  {
    title: "Do you handle emergency downtime?",
    description: "Yes, ad-hoc emergency support is available for critical server failures, network outages, or firewall lockouts with rapid dispatch in Ajman and surrounding areas.",
  },
  {
    title: "How do we start?",
    description: "You can reach out directly via WhatsApp (+971 54 540 6402) or email (mohsen.keyhan1990@gmail.com) to discuss your requirements and schedule an initial on-site or remote assessment.",
  },
];

const EASE = [0.19, 1, 0.22, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

export default function FaqKeyhanSection() {
  const uid = useId();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-label="Frequently Asked Questions" className="relative bg-deep py-[var(--section-space)] text-deep-foreground overflow-hidden border-t border-border/20">
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(2rem,5vw,3rem)] lg:grid-cols-12">
        {/* Left Side Header & Contact Card */}
        <div className="flex min-w-0 flex-col lg:sticky lg:top-[8rem] lg:col-span-5 lg:self-start">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent mb-2">
            06 / Answers &amp; Clarity
          </p>
          <h2 className="text-[length:var(--text-h1)] font-heading leading-[0.9] tracking-[0.01em] uppercase text-deep-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="max-w-[36rem] text-[length:var(--text-body)] font-body leading-[1.5] text-deep-foreground/75">
            Clear information about our IT support, coverage area, and service engagement.
          </p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="relative mt-[clamp(2rem,4vw,3rem)] kit-card p-6 border border-border"
          >
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
              Have a specific question?
            </p>
            <p className="mt-2 text-sm font-body text-deep-foreground/75 leading-relaxed">
              Ask directly via WhatsApp or email for an instant consultation.
            </p>
            <a
              href="https://wa.me/971545406402"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-4 w-full text-center justify-center min-h-[2.75rem]"
            >
              <span className="btn-label">Chat on WhatsApp</span>
            </a>
          </motion.div>
        </div>

        {/* Right Side Accordion List */}
        <ul className="min-w-0 lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7 border-b border-border/20">
          {FAQS.map((item, index) => {
            const isOpen = open === index;
            const panelId = `${uid}-a${index}`;
            const questionId = `${uid}-q${index}`;

            return (
              <motion.li
                key={index}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EASE, delay: index * 0.06 }}
                className="border-t border-border/20"
              >
                <h3>
                  <button
                    type="button"
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="grid w-full cursor-pointer grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-[clamp(1.25rem,2.2vw,1.75rem)] text-left outline-none group"
                  >
                    <span aria-hidden="true" className="font-mono text-xs text-deep-foreground/40 tabular-nums">
                      {pad(index + 1)}
                    </span>
                    <span className="text-[length:var(--text-body-lg)] font-heading uppercase tracking-wide text-deep-foreground group-hover:text-accent transition-colors">
                      {item.title}
                    </span>
                    <div
                      aria-hidden="true"
                      className={cn(
                        "relative size-5 shrink-0 text-accent transition-transform duration-300 self-center",
                        isOpen && "rotate-45",
                      )}
                    >
                      <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
                    </div>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={questionId}
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-[clamp(1.25rem,2vw,1.75rem)] pl-[2.5rem] pr-6 text-sm font-body leading-relaxed text-deep-foreground/75">
                        {item.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
