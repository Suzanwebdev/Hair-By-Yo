import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AboutStats } from "@/components/AboutStats/AboutStats";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import { siteName } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Hair By Yo — an Accra-Pokuase studio for custom wigs, lace installs, and editorial finishing.",
  openGraph: {
    title: `About | ${siteName}`,
    description:
      "Precision lace work, warm hospitality, and finishes built for real life and camera.",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className={styles.hero} aria-label="About introduction">
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <p className={styles.kicker}>Our philosophy</p>
            <h1 className={styles.title}>Hair as architecture</h1>
            <p className={styles.lede}>
              We build installs with the same rigor as tailoring: structure first, shine
              second, never the other way around.
            </p>
          </div>
          <div className={styles.heroFigure}>
            <Image
              src="https://picsum.photos/seed/abouttop/1200/900"
              alt="Stylist mapping a lace hairline with a fine comb at a minimal studio station."
              width={1200}
              height={900}
              sizes="(max-width: 900px) 100vw, 44vw"
              className={styles.heroImage}
              priority
            />
          </div>
        </div>
      </section>

      <AboutStats />

      <section className={styles.section} aria-labelledby="story-heading">
        <div className={`container ${styles.split}`}>
          <ScrollReveal variant="fadeLeft">
            <div className={styles.sticky}>
              <p className={styles.eyebrow}>The story</p>
              <h2 id="story-heading" className={styles.h2}>
                Built for women who move fast and look slow
              </h2>
              <p className={styles.p}>
                Integer posuere erat a ante venenatis dapibus posuere velit aliquet. The
                studio began as a one-chair practice focused on lace chemistry
                and honest timelines — no rushed melts, no mystery products.
              </p>
              <p className={styles.p}>
                Today we still cap daily appointments to protect quality. If your
                install needs an extra hour, we book it — because tension shows
                up in photos before it shows up in the mirror.
              </p>
              <Link className={styles.link} href="/services">
                Browse services
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fadeRight">
            <div className={styles.figure}>
              <Image
                src="https://picsum.photos/seed/aboutside/1100/1300"
                alt="Row of curated hair wefts and tools arranged on a stone countertop."
                width={1100}
                height={1300}
                sizes="(max-width: 900px) 100vw, 46vw"
                className={styles.image}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.sectionMuted} aria-labelledby="values-heading">
        <div className="container">
          <ScrollReveal variant="fadeUp">
            <h2 id="values-heading" className={styles.valuesTitle}>
              What we optimize for
            </h2>
          </ScrollReveal>
          <div className={styles.values}>
            {[
              {
                name: "Tension literacy",
                copy:
                  "Tracks, braids, and adhesive choices mapped to your scalp — not a template.",
              },
              {
                name: "Light behavior",
                copy:
                  "Color placement and lace tinting calibrated for daylight, flash, and candlelight.",
              },
              {
                name: "Aftercare clarity",
                copy:
                  "You leave with a plan: products, sleep setup, and realistic refresh windows.",
              },
            ].map((item, index) => (
              <ScrollReveal key={item.name} variant="fadeUp" delayMs={index * 120}>
                <article className={styles.valueCard}>
                  <h3 className={styles.valueName}>{item.name}</h3>
                  <p className={styles.valueCopy}>{item.copy}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
