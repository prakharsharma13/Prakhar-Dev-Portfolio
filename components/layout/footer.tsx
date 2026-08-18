"use client";

import { ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import { SITE, SOCIAL_LINKS, NAV_ITEMS } from "@/constants/site";
import { Magnetic } from "@/components/shared/magnetic";

export function Footer() {
  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-border px-6 py-14 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-10 sm:flex-row">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="edge-light grid size-9 place-items-center rounded-lg border border-border bg-white/[0.06] text-sm font-semibold">
                {SITE.initials}
              </span>
              <span className="text-sm font-semibold tracking-tight">
                {SITE.shortName}
                <span className="text-gradient">.</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {SITE.role} building AI platforms, developer tools, and the systems
              that ship them.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {SOCIAL_LINKS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-9 place-items-center rounded-full border border-border bg-white/[0.02] text-muted-foreground transition-colors hover:border-white/20 hover:text-foreground"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Nav */}
          <nav className="grid grid-cols-2 gap-x-12 gap-y-2.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-underline w-fit text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="font-mono text-xs text-muted-foreground/70">
            © {2026} {SITE.name}. Built with Next.js.
          </p>
          <Magnetic>
            <motion.button
              type="button"
              onClick={scrollTop}
              whileHover={{ y: -2 }}
              className="flex items-center gap-2 rounded-full border border-border bg-white/[0.02] px-4 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Back to top <ArrowUp className="size-3.5" />
            </motion.button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
