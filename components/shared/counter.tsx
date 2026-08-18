"use client";

import { useInView } from "react-intersection-observer";
import { useCountUp } from "@/hooks/use-count-up";
import type { Stat } from "@/types";

/** Animated metric tile - counts up when scrolled into view. */
export function Counter({ stat }: { stat: Stat }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const value = useCountUp(stat.value, inView);

  return (
    <div
      ref={ref}
      className="surface rounded-2xl p-5 sm:p-6"
    >
      <div className="flex items-baseline gap-0.5 text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
        {stat.prefix}
        {value}
        <span className="text-gradient">{stat.suffix}</span>
      </div>
      <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
    </div>
  );
}
