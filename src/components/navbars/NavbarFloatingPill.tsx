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
        aria-label="Main"
        initial={reduce ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EXPO_OUT, delay: introDelay }}
        className="fixed inset-x-0 top-[1.25rem] z-50 flex justify-center px-[var(--gutter)] lg:top-[2.25rem]"
      >
        <div className="flex w-full max-w-[62rem] items-center justify-between gap-[clamp(0.75rem,1.6vw,1.5rem)] rounded-[var(--radius)] bg-[#0d1526]/80 p-[0.5rem] pl-[1rem] text-slate-100 border border-[rgba(56,189,248,0.2)] backdrop-blur-[24px] lg:p-[0.875rem] lg:pl-[1.25rem]">
          <a href="#" aria-label={brand} className="flex min-w-0 shrink-0 items-center gap-[0.5rem]">
            {logoSrc ? (
              <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-[1.75rem] w-auto max-w-[10rem] object-contain" />
            ) : (
              <p className="truncate text-[length:var(--text-body-lg)] font-medium leading-none tracking-[-0.03em] pb-[0.2em] -mb-[0.2em]">{brand}</p>
            )}
          </a>

          {navItems.length > 0 && (
            <ul className="hidden min-w-0 items-center gap-[clamp(0.875rem,1.4vw,1.375rem)] min-[90rem]:flex">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`}>
                  <a href={item.href} className="whitespace-nowrap font-mono text-[length:var(--text-small)] font-medium leading-none text-slate-300 transition-colors duration-300 hover:text-sky-400">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="flex shrink-0 items-center gap-[0.5rem]">
            {cta && (
              <a href={cta.href} className="btn-primary hidden min-h-[2.5rem] px-[1.125rem] sm:inline-flex">
                <span className="btn-label">{cta.text}</span>
              </a>
            )}
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((value) => !value)}
              className="flex size-[2.625rem] flex-col items-center justify-center gap-[0.3rem] rounded-[var(--radius)] bg-sky-950/40 text-slate-200 border border-sky-500/20 min-[90rem]:hidden"
            >
              <div aria-hidden="true" className={`h-px w-[1.1rem] bg-current transition-transform duration-300 ${open ? "translate-y-[calc(0.15rem+0.5px)] rotate-45" : ""}`} />
              <div aria-hidden="true" className={`h-px w-[1.1rem] bg-current transition-transform duration-300 ${open ? "-translate-y-[calc(0.15rem+0.5px)] -rotate-45" : ""}`} />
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
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm min-[90rem]:hidden"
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
            className="fixed inset-y-0 right-0 z-[70] flex w-[min(100%,24rem)] flex-col bg-[#0d1526] p-[var(--gutter)] pt-[1.5625rem] text-slate-100 border-l border-sky-500/20 shadow-2xl min-[90rem]:hidden"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={closeText}
                className="flex size-[2.625rem] items-center justify-center rounded-[var(--radius)] bg-sky-950/50 text-slate-200 border border-sky-500/20"
              >
                <div aria-hidden="true" className="relative size-[1.1rem]">
                  <div className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                  <div className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                </div>
              </button>
            </div>
            <ul className="mt-[clamp(2rem,6vh,3.5rem)] flex flex-col gap-[1.25rem]">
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
                    className="block text-[length:var(--text-h3)] font-heading leading-[1.2] text-slate-200 hover:text-sky-400 transition-colors"
                  >
                    {item.name}
                  </a>
                </motion.li>
              ))}
            </ul>
            {cta && (
              <div className="mt-auto pt-[2rem]">
                <a href={cta.href} onClick={() => setOpen(false)} className="btn-primary min-h-[3.25rem] w-full text-center justify-center">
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
