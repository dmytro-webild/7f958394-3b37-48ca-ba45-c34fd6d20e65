"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

interface NavbarFloatingPillProps {
  brand: string;
  logoSrc?: string;
  navItems: NavItem[];
  cta?: Button;
  menuText?: string;
  closeText?: string;
  introDelay?: number;
}

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function NavbarFloatingPill({
  brand,
  logoSrc,
  navItems,
  cta,
  menuText = "Menu",
  closeText = "Close",
  introDelay = 0.2,
}: NavbarFloatingPillProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  return (
    <>
      <motion.nav
        aria-label="Main Navigation"
        initial={reduce ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EXPO_OUT, delay: introDelay }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center bg-[#050609]/85 backdrop-blur-md border-b border-[rgba(0,240,255,0.18)]"
      >
        <div className="mx-auto flex h-[4.5rem] w-[var(--container)] items-center justify-between gap-[clamp(1rem,2vw,2rem)] lg:h-[5.25rem]">
          <a href="#" aria-label={brand} className="flex min-w-0 shrink items-center gap-3">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-[2rem] w-auto max-w-[10rem] object-contain" />
            ) : (
              <p className="truncate font-heading text-[length:var(--text-body-lg)] font-light uppercase leading-none tracking-[0.05em] text-foreground">
                {brand}
              </p>
            )}
          </a>

          {navItems.length > 0 && (
            <ul className="hidden min-w-0 items-center gap-[clamp(1rem,2vw,2rem)] lg:flex">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`}>
                  <a
                    href={item.href}
                    className="font-body text-[length:var(--text-small)] font-normal uppercase tracking-[0.08em] text-foreground/70 transition-colors duration-300 hover:text-accent"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="flex shrink-0 items-center gap-4">
            {cta && (
              <a href={cta.href} className="btn-primary hidden min-h-[2.5rem] px-5 sm:inline-flex">
                <span className="btn-label">{cta.text}</span>
              </a>
            )}
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((value) => !value)}
              className="flex size-[2.5rem] flex-col items-center justify-center gap-[0.35rem] rounded-[var(--radius-button)] bg-card text-foreground border border-border lg:hidden cursor-pointer"
            >
              <div aria-hidden="true" className={`h-px w-[1.1rem] bg-current transition-transform duration-300 ${open ? "translate-y-[calc(0.175rem+0.5px)] rotate-45" : ""}`} />
              <div aria-hidden="true" className={`h-px w-[1.1rem] bg-current transition-transform duration-300 ${open ? "-translate-y-[calc(0.175rem+0.5px)] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm lg:hidden"
          />
        )}
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: "0%" }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.8, ease: EXPO_OUT }}
            className="fixed inset-y-0 right-0 z-[70] flex w-[min(100%,22rem)] flex-col bg-[#050609] p-[var(--gutter)] pt-[1.5rem] text-foreground border-l border-border shadow-2xl lg:hidden"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={closeText}
                className="flex size-[2.5rem] items-center justify-center rounded-[var(--radius-button)] bg-card text-foreground border border-border cursor-pointer"
              >
                <div aria-hidden="true" className="relative size-[1.1rem]">
                  <div className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                  <div className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                </div>
              </button>
            </div>
            <ul className="mt-[clamp(2rem,6vh,3.5rem)] flex flex-col gap-5 border-t border-border/20 pt-6">
              {navItems.map((item, i) => (
                <motion.li
                  key={`${i}-${item.href}`}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EXPO_OUT, delay: 0.1 + i * 0.04 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block font-heading text-[length:var(--text-h3)] uppercase tracking-wider text-foreground hover:text-accent transition-colors"
                  >
                    {item.name}
                  </a>
                </motion.li>
              ))}
            </ul>
            {cta && (
              <div className="mt-auto pt-8 border-t border-border/20">
                <a href={cta.href} onClick={() => setOpen(false)} className="btn-primary w-full text-center justify-center min-h-[3rem]">
                  <span className="btn-label">{cta.text}</span>
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
