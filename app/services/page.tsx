import type { Metadata } from "next";
import { fullServiceCatalog } from "@/lib/content";
import { siteName } from "@/lib/site";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Wig construction, frontal and closure installs, sew-ins, styling, color, and revamp services at Hair By Yo.",
  openGraph: {
    title: `Services | ${siteName}`,
    description:
      "Four focused categories, twenty detailed offerings — built for clarity and confident booking.",
  },
};

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-label="Services introduction">
        <div className="container">
          <ScrollReveal variant="fadeUp">
            <p className={styles.kicker}>Service matrix</p>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delayMs={90}>
            <h1 className={styles.title}>Everything we build in-house</h1>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delayMs={150}>
            <p className={styles.lede}>
              Pricing is confirmed at consultation — this page is your map, not a receipt.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {fullServiceCatalog.map((cat, catIndex) => (
        <section
          key={cat.id}
          className={styles.category}
          aria-labelledby={`cat-${cat.id}`}
        >
          <div className="container">
            <div className={styles.categoryHead}>
              <ScrollReveal variant="fadeUp" delayMs={catIndex === 0 ? 0 : 40}>
                <p className={styles.catEyebrow}>{cat.eyebrow}</p>
              </ScrollReveal>
              <ScrollReveal variant="fadeUp" delayMs={60}>
                <h2 id={`cat-${cat.id}`} className={styles.catTitle}>
                  {cat.title}
                </h2>
              </ScrollReveal>
            </div>

            <div className={styles.items}>
              {cat.items.map((item, index) => (
                <ScrollReveal
                  key={item.name}
                  variant="fadeUp"
                  delayMs={index * 90}
                >
                  <article className={styles.item}>
                    <div className={styles.itemTop}>
                      <h3 className={styles.itemTitle}>{item.name}</h3>
                      <span className={styles.itemMark} aria-hidden />
                    </div>
                    <p className={styles.itemBody}>{item.description}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
