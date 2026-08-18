"use client";

import { motion } from "framer-motion";
import { CONNECT_LINKS } from "@/constants/site";
import { EASE_OUT } from "@/animations/variants";

/**
 * Hero "Connect" block - a small uppercase label above a row of circular
 * glass icon buttons. Part of the hero, not a floating social widget:
 * quiet by default, accent-lit on hover, with a fade/slide tooltip.
 */
export function Connect() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.25, duration: 0.7, ease: EASE_OUT }}
      className="mt-14 flex flex-col gap-3.5"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground/60">
        Connect
      </span>

      <div className="flex items-center gap-[15px]">
        {CONNECT_LINKS.map((link) => {
          const Icon = link.icon;
          const isEmail = link.href.startsWith("mailto:");

          return (
            <div key={link.label} className="group relative">
              {/* Tooltip */}
              <span className="pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg border border-border bg-card/90 px-2.5 py-1 text-[11px] font-medium text-foreground opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                {link.label}
                <span className="absolute left-1/2 top-full size-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-b border-r border-border bg-card/90" />
              </span>

              {/* Button */}
              <a
                href={link.href}
                aria-label={link.label}
                {...(isEmail
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="grid size-12 cursor-pointer place-items-center rounded-full border border-border bg-card/40 text-foreground/70 shadow-[0_4px_16px_-8px_rgba(0,0,0,0.7)] backdrop-blur-md transition-all duration-[250ms] ease-out hover:-translate-y-[3px] hover:border-accent-blue/60 hover:text-foreground hover:shadow-[0_10px_28px_-10px_rgba(96,165,250,0.55)]"
              >
                <Icon className="size-[18px]" />
              </a>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
