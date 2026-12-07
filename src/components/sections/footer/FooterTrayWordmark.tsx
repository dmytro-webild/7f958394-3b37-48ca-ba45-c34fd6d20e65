import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

type FooterTrayWordmarkProps = {
  brand: string;
  logoSrc?: string;
  wordmark?: string;
  columns?: FooterColumn[];
  copyright?: string;
  topText?: string;
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function FooterTrayWordmark({
  brand,
  logoSrc,
  wordmark,
  columns = [],
  copyright,
  topText = "Back to top",
  ariaLabel,
  className,
}: FooterTrayWordmarkProps) {
  const reduce = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLParagraphElement>(null);
  const [scale, setScale] = useState(1);
  const mark = wordmark ?? brand;

  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = measureRef.current;
    if (!box || !text) return;
    const fit = () => {
      const width = text.scrollWidth;
      if (width > 0) setScale(box.clientWidth / width);
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [mark]);

  return (
    <footer aria-label={ariaLabel ?? `${brand} footer`} className={cn("relative z-[2] bg-deep text-deep-foreground border-t border-border/20 pt-12 pb-8", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid gap-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-12">
          <div className="flex min-w-0 flex-col items-start gap-4 lg:col-span-4">
            <a href="#" className="block max-w-full">
              {logoSrc ? (
                <img src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-[2.2rem] w-auto max-w-[14rem] object-contain" />
              ) : (
                <p className="text-[length:var(--text-h3)] font-heading uppercase tracking-wide text-deep-foreground">{brand}</p>
              )}
            </a>
            <p className="max-w-[20rem] text-xs font-body text-deep-foreground/60 leading-relaxed">
              Specialist-led IT infrastructure, server virtualization, Veeam disaster recovery, and enterprise networking in Ajman, UAE.
            </p>
          </div>

          {columns.length > 0 && (
            <div className="grid min-w-0 grid-cols-2 gap-x-[var(--gap)] gap-y-[clamp(1.5rem,3vw,2.5rem)] sm:grid-cols-3 lg:col-span-8 lg:col-start-5">
              {columns.map((column, i) => (
                <nav key={`${i}-${column.title}`} aria-label={column.title} className="min-w-0">
                  <p className="font-mono text-xs font-semibold uppercase leading-none tracking-[var(--label-tracking)] text-accent">
                    {column.title}
                  </p>
                  <ul className="mt-4 flex flex-col gap-2">
                    {column.links.map((link, j) => (
                      <li key={`${j}-${link.text}`}>
                        <a
                          href={link.href}
                          className="text-xs font-body text-deep-foreground/75 hover:text-accent transition-colors duration-200"
                        >
                          {link.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          )}
        </div>

        <div className="mt-[clamp(2.5rem,5vw,4rem)] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-border/15 pt-6">
          {copyright && <p className="text-xs font-body text-deep-foreground/50">{copyright}</p>}
          <a href="#" className="group flex items-center gap-2 text-xs font-mono text-deep-foreground/70 hover:text-accent transition-colors">
            <span>{topText}</span>
            <div className="flex size-6 items-center justify-center rounded-none bg-card border border-border group-hover:border-accent">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20V4M5 11l7-7 7 7" />
              </svg>
            </div>
          </a>
        </div>

        {/* Large Scale Wordmark */}
        <div ref={boxRef} aria-hidden="true" className="relative mx-auto mt-[clamp(2rem,4vw,3.5rem)] w-full min-w-0">
          <p ref={measureRef} className="invisible absolute left-0 top-0 w-max whitespace-pre font-heading text-[length:var(--text-display)] font-light uppercase leading-none tracking-[0.01em]">
            {mark}
          </p>
          <div style={{ fontSize: `calc(var(--text-display) * ${scale})` }} className="h-[0.78em] overflow-hidden">
            <motion.p
              initial={reduce ? false : { y: "0.3em" }}
              whileInView={{ y: "0em" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: EXPO_OUT }}
              className="whitespace-pre bg-linear-to-b from-deep-foreground to-deep-foreground/20 bg-clip-text font-heading font-light uppercase leading-none tracking-[0.01em] text-transparent"
            >
              {mark}
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  );
}
