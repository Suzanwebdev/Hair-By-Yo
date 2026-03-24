"use client";

import Image from "next/image";
import { useBooking } from "@/contexts/BookingContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

export function Hero() {
  const { open } = useBooking();
  const reducedMotion = useReducedMotion();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const onScroll = () => {
      const y = window.scrollY;
      setOffset(y * 0.12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  return (
    <section className={styles.hero} aria-label="Introduction">
      <div
        className={styles.bg}
        style={
          reducedMotion
            ? undefined
            : { transform: `translate3d(0, ${offset}px, 0) scale(1.06)` }
        }
      >
        <Image
          src="/images/hero.png"
          alt="Professional portrait: long sleek black hair flowing across the frame, neutral grey studio background."
          fill
          priority
          sizes="100vw"
          className={styles.bgImage}
        />
        <div className={styles.scrim} />
      </div>

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.kicker}>Accra-Pokuase · By appointment</p>
          <h1 className={styles.title}>
            Hair that reads{" "}
            <span className={styles.titleAccent}>quiet luxury</span>
          </h1>
          <p className={styles.sub}>
            Custom wigs, flawless lace, and styling that stays composed from daylight to
            after-hours.
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.primary} onClick={() => open()}>
              Reserve a session
            </button>
            <a className={styles.secondary} href="/services">
              View services
            </a>
          </div>
        </div>

        <aside className={styles.panel} aria-label="Studio services and hours">
          <p className={styles.panelEyebrow}>Ak-Charmed Spa</p>
          <p className={styles.panelBody}>
            Private appointments in Accra-Pokuase. Custom wigs, lace installation, and
            finishing—executed with precision and a steady, professional hand.
          </p>
          <div className={styles.panelRule} />
          <dl className={styles.meta}>
            <div>
              <dt className={styles.metaLabel}>Specialties</dt>
              <dd className={styles.metaValue}>Wigs · Installs · Styling</dd>
            </div>
            <div>
              <dt className={styles.metaLabel}>Hours</dt>
              <dd className={styles.metaValue}>Tue–Sat · 10a–7p</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
