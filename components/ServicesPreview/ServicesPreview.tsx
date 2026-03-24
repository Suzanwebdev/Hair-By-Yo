import Link from "next/link";
import { previewServices } from "@/lib/content";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ServicesPreview.module.css";

export function ServicesPreview() {
  return (
    <section className={styles.section} aria-labelledby="services-heading">
      <div className={`container ${styles.head}`}>
        <ScrollReveal variant="fadeUp">
          <h2 id="services-heading" className={styles.title}>
            Signature menu
          </h2>
        </ScrollReveal>
        <ScrollReveal variant="fadeUp" delayMs={80}>
          <p className={styles.subtitle}>Crafted installs, fluid movement</p>
        </ScrollReveal>
      </div>

      <div className={`container ${styles.grid}`}>
        {previewServices.map((item, index) => (
          <ScrollReveal
            key={item.name}
            variant="scale"
            delayMs={index * 120}
          >
            <article className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.index}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.rule} aria-hidden />
              </div>
              <h3 className={styles.cardTitle}>{item.name}</h3>
              <p className={styles.cardBody}>{item.description}</p>
            </article>
          </ScrollReveal>
        ))}
      </div>

      <div className={`container ${styles.more}`}>
        <ScrollReveal variant="fadeUp">
          <Link className={styles.link} href="/services">
            Explore the full service matrix
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
