import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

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

export default function FaqKeyhanSection() {
  const uid = useId();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-label="Frequently Asked Questions" className="relative bg-deep py-[var(--section-space)] text-deep-foreground overflow-hidden">
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(2rem,5vw,3rem)] lg:grid-cols-12">
        {/* Left Side Header & Contact Card */}
        <div className="flex min-w-0 flex-col lg:sticky lg:top-[9.5rem] lg:col-span-5 lg:self-start">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-sky-400 mb-3">
            Answers &amp; Clarity
          </p>
          <TerminalTitleSweep
            text="Frequently Asked Questions"
            className="max-w-[16em] text-balance text-[length:var(--text-h1)] font-heading leading-[1] tracking-[-0.04em] text-slate-50"
          />
          <p className="mt-4 max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.45] text-slate-300">
            Clear information about our IT support, coverage area, and service engagement.
          </p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
            className="relative mt-[clamp(2.5rem,5vw,4rem)] max-w-[26rem] kit-card rounded-[calc(var(--radius-card)*0.7)] bg-[#0d1526] p-[clamp(1.25rem,2.4vw,1.75rem)] text-slate-100 border border-sky-500/20"
          >
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-sky-400">
              Have a specific question?
            </p>
            <p className="mt-2 text-balance text-sm text-slate-300">
              Ask directly via WhatsApp or email for an instant consultation.
            </p>
            <a
              href="https://wa.me/971545406402"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-4 min-h-[2.75rem] w-full text-center justify-center"
            >
              <span className="btn-label">Chat on WhatsApp</span>
            </a>
          </motion.div>
        </div>

        {/* Right Side Accordion List */}
        <ul className="min-w-0 lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
          {FAQS.map((item, index) => {
            const isOpen = open === index;
            return (
              <motion.li
                key={index}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: Math.min(index, 6) * 0.05 }}
                className="relative"
              >
                <h3>
                  <button
                    type="button"
                    id={`${uid}-q${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-a${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-[clamp(1rem,3vw,2.5rem)] py-[clamp(1.25rem,2.4vw,2rem)] text-left text-[length:var(--text-body-lg)] font-heading leading-[1.4] text-slate-100 outline-none hover:text-sky-300 transition-colors"
                  >
                    {item.title}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "relative size-6 shrink-0 text-sky-400 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)]",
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
                      id={`${uid}-a${index}`}
                      role="region"
                      aria-labelledby={`${uid}-q${index}`}
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[40em] pb-[clamp(1.25rem,2.4vw,2rem)] pr-[clamp(1.5rem,4vw,3rem)] text-pretty text-sm leading-[1.6] text-slate-300">
                        {item.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="mx-0 h-px bg-[linear-gradient(90deg,transparent,rgba(56,189,248,0.25),transparent)]"
                />
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
