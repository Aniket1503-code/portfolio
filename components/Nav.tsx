"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { asset, navItems, profile } from "@/lib/content";

export default function Nav() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-line bg-ink-950/75 backdrop-blur-xl" : ""}`}>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-2.5" aria-label="Aniket Dabade, back to top">
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-ink-800 font-display text-sm font-bold text-white transition group-hover:border-electric/60">
            AD
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-white sm:block">Aniket Dabade</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className={`relative rounded-md px-3 py-1.5 text-[13px] transition ${active === n.id ? "text-white" : "text-muted hover:text-white"}`}
              >
                {active === n.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-md bg-white/[0.06]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={asset(profile.resumePdf)}
            download
            className="hidden items-center gap-1.5 rounded-lg border border-line bg-white/[0.04] px-3 py-1.5 text-[13px] text-white transition hover:border-electric/60 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden /> Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-white lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-line bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="mx-auto grid max-w-7xl gap-1 px-5 py-4">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-base text-mist hover:bg-white/5 hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={asset(profile.resumePdf)} download className="mt-2 flex items-center gap-2 rounded-lg border border-line px-3 py-3 text-white">
                  <Download className="h-4 w-4" aria-hidden /> Download resume (PDF)
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
