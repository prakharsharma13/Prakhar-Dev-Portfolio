"use client";

import { useState } from "react";
import type { ThumbKind } from "@/types";
import { CodeVitalsPreview } from "./codevitals-preview";

/**
 * Project preview: a real screenshot when provided (with a safe fallback if
 * the file is missing), a bespoke SVG for special projects (CodeVitals), or
 * an abstract browser mock by kind otherwise.
 */
export function ProjectThumbnail({
  kind = "dashboard",
  label,
  src,
}: {
  kind?: ThumbKind;
  label: string;
  src?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  // A real screenshot wins when provided (and actually loads).
  if (src && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`${label} preview`}
          onError={() => setImgFailed(true)}
          className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Bespoke developer-tool preview for CodeVitals.
  if (kind === "codevitals") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        <CodeVitalsPreview />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-gradient-to-b from-white/[0.04] to-transparent transition-transform duration-500 ease-out group-hover:scale-[1.02]">
      {/* faint internal grid + light */}
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="bloom absolute -inset-6 opacity-50 blur-2xl" />

      {/* browser chrome */}
      <div className="relative flex items-center gap-1.5 border-b border-border/60 px-3 py-2">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="ml-2 truncate rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] text-muted-foreground/70">
          {label.toLowerCase().replace(/\s+/g, "")}.app
        </span>
      </div>

      {/* skeleton body */}
      <div className="relative p-3">
        <Skeleton kind={kind} />
      </div>
    </div>
  );
}

const bar = "rounded bg-white/[0.06]";
const accentBar = "rounded bg-accent-blue/25";

function Skeleton({ kind }: { kind: ThumbKind }) {
  switch (kind) {
    case "chat":
      return (
        <div className="flex flex-col gap-2">
          <div className={`${bar} h-4 w-1/2`} />
          <div className={`${accentBar} ml-auto h-4 w-2/3`} />
          <div className={`${bar} h-4 w-3/5`} />
          <div className={`${accentBar} ml-auto h-4 w-1/2`} />
          <div className="mt-2 flex items-center gap-2">
            <div className={`${bar} h-6 flex-1`} />
            <div className="size-6 rounded bg-accent-blue/30" />
          </div>
        </div>
      );
    case "music":
      return (
        <div>
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={`${bar} aspect-square`} />
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2">
            <div className="size-6 rounded-full bg-accent-blue/30" />
            <div className={`${bar} h-2 flex-1`} />
            <div className={`${bar} h-2 w-8`} />
          </div>
        </div>
      );
    case "gallery":
      return (
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={`${i === 1 ? accentBar : bar} aspect-square`}
            />
          ))}
        </div>
      );
    case "auth":
      return (
        <div className="mx-auto flex max-w-[62%] flex-col gap-2 py-2">
          <div className={`${bar} mx-auto mb-1 h-6 w-6 rounded-full`} />
          <div className={`${bar} h-5 w-full`} />
          <div className={`${bar} h-5 w-full`} />
          <div className={`${accentBar} h-6 w-full`} />
        </div>
      );
    case "editor":
      return (
        <div className="flex gap-2">
          <div className="w-1/4 space-y-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={`${bar} h-2`} />
            ))}
          </div>
          <div className="flex-1 space-y-1.5">
            <div className={`${bar} h-2 w-3/4`} />
            <div className={`${accentBar} h-2 w-1/2`} />
            <div className={`${bar} h-2 w-5/6`} />
            <div className={`${bar} h-2 w-2/3`} />
            <div className={`${accentBar} h-2 w-2/5`} />
            <div className={`${bar} h-2 w-3/4`} />
          </div>
        </div>
      );
    case "landing":
      return (
        <div className="space-y-2">
          <div className={`${accentBar} h-8 w-2/3`} />
          <div className={`${bar} h-2 w-1/2`} />
          <div className={`${bar} h-2 w-2/5`} />
          <div className="mt-1 flex gap-2">
            <div className="h-5 w-14 rounded bg-accent-blue/30" />
            <div className={`${bar} h-5 w-14`} />
          </div>
        </div>
      );
    case "estate":
      return (
        <div className="grid grid-cols-2 gap-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded border border-border">
              <div className={`${i === 0 ? accentBar : bar} h-10 w-full rounded-none`} />
              <div className="space-y-1 p-1.5">
                <div className={`${bar} h-2 w-3/4`} />
                <div className={`${bar} h-2 w-1/2`} />
              </div>
            </div>
          ))}
        </div>
      );
    default: // dashboard
      return (
        <div className="flex gap-2">
          <div className="w-1/4 space-y-1.5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={`${i === 0 ? accentBar : bar} h-3`} />
            ))}
          </div>
          <div className="flex-1 space-y-2">
            <div className="grid grid-cols-3 gap-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className={`${bar} h-8`} />
              ))}
            </div>
            <div className="flex items-end gap-1.5">
              {[40, 65, 45, 80, 55, 70].map((h, i) => (
                <div
                  key={i}
                  className={`${i === 3 ? accentBar : bar} flex-1`}
                  style={{ height: `${h * 0.4}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      );
  }
}
