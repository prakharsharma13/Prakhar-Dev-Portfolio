"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { SITE } from "@/constants/site";

/**
 * Monochrome professional portrait. Reads /public/portrait.jpg and falls
 * back to a tasteful monogram until a real photo is dropped in - so the
 * layout never shows a broken image.
 */
export function Portrait({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "grid place-items-center bg-gradient-to-br from-white/[0.08] to-white/[0.02] font-semibold text-foreground/80",
          className
        )}
      >
        {SITE.initials}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/portrait.jpg"
      alt={SITE.name}
      onError={() => setFailed(true)}
      className={cn("object-cover grayscale", className)}
    />
  );
}
