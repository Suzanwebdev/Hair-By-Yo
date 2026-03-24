"use client";

import { startTransition, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function easeOutCubic(t: number): number {
  return 1 - (1 - t) ** 3;
}

export function useCountUp(
  target: number,
  active: boolean,
  durationMs = 2000,
): number {
  const [value, setValue] = useState(0);
  const reducedMotion = useReducedMotion();
  const raf = useRef<number | null>(null);

  useEffect(() => {
    if (!active) {
      startTransition(() => setValue(0));
      return;
    }

    if (reducedMotion) {
      return;
    }

    const start = performance.now();
    const from = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = easeOutCubic(t);
      const next = Math.round(from + (target - from) * eased);
      setValue(next);
      if (t < 1) {
        raf.current = requestAnimationFrame(tick);
      }
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [active, durationMs, reducedMotion, target]);

  if (reducedMotion && active) {
    return target;
  }

  return value;
}
