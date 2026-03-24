"use client";

import { useEffect, useRef, useState } from "react";
import { useCountUp } from "@/hooks/useCountUp";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./AboutStats.module.css";

const stats = [
  { label: "Years in chair", value: 9, suffix: "+" },
  { label: "Custom units completed", value: 1200, suffix: "+" },
  { label: "Average session window", value: 3, suffix: " hrs" },
];

export function AboutStats() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [intersected, setIntersected] = useState(false);
  const active = reducedMotion || intersected;

  useEffect(() => {
    if (reducedMotion) return;

    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIntersected(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion]);

  const v0 = useCountUp(stats[0].value, active, 2000);
  const v1 = useCountUp(stats[1].value, active, 2000);
  const v2 = useCountUp(stats[2].value, active, 2000);
  const values = [v0, v1, v2];

  return (
    <section ref={sectionRef} className={styles.section} aria-label="Studio facts">
      <div className={`container ${styles.grid}`}>
        {stats.map((s, i) => (
          <ScrollReveal key={s.label} variant="fadeUp" delayMs={i * 110}>
            <div className={styles.card}>
              <p className={styles.value}>
                {values[i]}
                {s.suffix}
              </p>
              <p className={styles.label}>{s.label}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
