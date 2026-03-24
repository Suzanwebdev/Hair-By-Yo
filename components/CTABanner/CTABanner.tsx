"use client";

import { useBooking } from "@/contexts/BookingContext";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./CTABanner.module.css";

export function CTABanner() {
  const { open } = useBooking();

  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <div className="container">
        <ScrollReveal variant="fadeUp">
          <div className={styles.card}>
            <div className={styles.copy}>
              <p className={styles.eyebrow}>Appointments</p>
              <h2 id="cta-heading" className={styles.title}>
                Reserve your next install or color session
              </h2>
              <p className={styles.body}>
                Tell us your timeline — we respond with a clear plan, not a sales pitch.
              </p>
            </div>
            <div className={styles.actions}>
              <button type="button" className={styles.primary} onClick={() => open()}>
                Book a visit
              </button>
              <a className={styles.secondary} href="/contact">
                Message the studio
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
