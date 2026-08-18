"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Download, Menu, X, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, SITE } from "@/constants/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/shared/magnetic";

const SECTION_IDS = NAV_ITEMS.map((n) => n.href.replace("#", ""));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-3 sm:pt-4"
    >
      <nav
        className={cn(
          "flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5",
          scrolled
            ? "glass shadow-[0_10px_40px_-24px_rgba(15,23,42,0.18)] dark:shadow-[0_8px_40px_-20px_rgba(0,0,0,0.6)]"
            : "border border-transparent bg-transparent"
        )}
      >
        {/* Logo */}
        <Link
          href="#hero"
          className="group flex items-center gap-2 rounded-full pl-1 pr-3"
          aria-label={`${SITE.name} - home`}
        >
          <span className="edge-light grid size-8 place-items-center rounded-lg border border-border bg-foreground/[0.04] text-sm font-semibold text-foreground dark:bg-white/[0.06]">
            {SITE.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-tight sm:block">
            {SITE.shortName}
            <span className="text-gradient">.</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = active === id;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-sm transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full border border-border bg-foreground/[0.05] dark:bg-card/60"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("open-command-palette"))
            }
            aria-label="Open command palette"
            className="hidden items-center gap-1.5 rounded-full border border-border bg-card/50 py-1.5 pl-2.5 pr-2 text-xs text-muted-foreground transition-colors hover:text-foreground sm:flex"
          >
            <Search className="size-3.5" />
            <kbd className="rounded border border-border bg-foreground/[0.05] px-1.5 py-0.5 font-mono text-[10px] dark:bg-white/[0.04]">
              ⌘K
            </kbd>
          </button>
          <ThemeToggle />
          <Magnetic className="hidden sm:block">
            <Button asChild size="sm" variant="outline">
              <a href={SITE.resumeUrl} download="Prakhar_Sharma_Resume.pdf" target="_blank" rel="noopener noreferrer">
                <Download />
                Resume
              </a>
            </Button>
          </Magnetic>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid size-10 place-items-center rounded-full border border-border bg-card/50 md:hidden"
          >
            {open ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="glass absolute inset-x-4 top-[4.5rem] rounded-2xl p-3 md:hidden"
          >
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="mt-1 border-t border-border pt-2">
                <a
                  href={SITE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-foreground"
                >
                  <Download className="size-4" /> Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
