"use client";

import { useEffect, useState } from "react";
import { testimonials } from "@/lib/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./Testimonials.module.css";

export function Testimonials() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const count = testimonials.length;

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setIndex((v) => (v + 1) % count);
    }, 5200);
    return () => window.clearInterval(id);
  }, [count, reducedMotion]);

  return (
    <section className={styles.section} aria-labelledby="testimonials-heading">
      <div className={`container ${styles.layout}`}>
        <div className={styles.intro}>
          <ScrollReveal variant="fadeUp">
            <p className={styles.eyebrow}>Client voices</p>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delayMs={80}>
            <h2 id="testimonials-heading" className={styles.title}>
              Trusted by women who live in the spotlight
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delayMs={140}>
            <p className={styles.lede}>
              Feedback is edited for clarity — never for drama.
            </p>
          </ScrollReveal>
        </div>

        <div className={styles.carousel} aria-live="polite">
          <div className={styles.viewport}>
            <div
              className={styles.track}
              style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
            >
              {testimonials.map((t) => (
                <figure key={t.name} className={styles.slide}>
                  <blockquote className={styles.quote}>{t.quote}</blockquote>
                  <figcaption className={styles.cite}>
                    <span className={styles.name}>{t.name}</span>
                    <span className={styles.role}>{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Previous testimonial"
              onClick={() => setIndex((v) => (v - 1 + count) % count)}
            >
              <span aria-hidden>‹</span>
            </button>
            <div className={styles.dots} role="tablist" aria-label="Testimonials">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
                  aria-label={`Show testimonial ${i + 1}`}
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Next testimonial"
              onClick={() => setIndex((v) => (v + 1) % count)}
            >
              <span aria-hidden>›</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
