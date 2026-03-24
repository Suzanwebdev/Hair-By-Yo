import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm/ContactForm";
import { socialHandles, siteName } from "@/lib/site";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Hair By Yo on Instagram, TikTok, and WhatsApp — or send a message through the studio form.",
  openGraph: {
    title: `Contact | ${siteName}`,
    description:
      "Book-oriented contact paths with clear social handles and a front-desk message form.",
  },
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-label="Contact introduction">
        <div className="container">
          <ScrollReveal variant="fadeUp">
            <p className={styles.kicker}>Concierge desk</p>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delayMs={90}>
            <h1 className={styles.title}>Talk with the studio</h1>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delayMs={150}>
            <p className={styles.lede}>
              For the fastest replies on day-of questions, message{" "}
              <span className={styles.mono}>@hair_by_yo</span> on Instagram or
              TikTok — WhatsApp is best for appointment logistics.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="social-heading">
        <div className="container">
          <ScrollReveal variant="fadeUp">
            <h2 id="social-heading" className={styles.h2}>
              Social handles
            </h2>
          </ScrollReveal>

          <div className={styles.socialGrid}>
            <ScrollReveal variant="scale" delayMs={0}>
              <a
                className={styles.socialCard}
                href={socialHandles.instagram}
                target="_blank"
                rel="noreferrer"
              >
                <p className={styles.cardEyebrow}>Instagram</p>
                <p className={styles.cardTitle}>@hair_by_yo</p>
                <p className={styles.cardBody}>
                  Portfolio updates, booking windows, and quick questions.
                </p>
              </a>
            </ScrollReveal>

            <ScrollReveal variant="scale" delayMs={120}>
              <a
                className={styles.socialCard}
                href={socialHandles.tiktok}
                target="_blank"
                rel="noreferrer"
              >
                <p className={styles.cardEyebrow}>TikTok</p>
                <p className={styles.cardTitle}>@hair_by_yo</p>
                <p className={styles.cardBody}>
                  Short tutorials, realistic timing, and install previews.
                </p>
              </a>
            </ScrollReveal>

            <ScrollReveal variant="scale" delayMs={240}>
              <a
                className={styles.socialCard}
                href={socialHandles.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                <p className={styles.cardEyebrow}>WhatsApp</p>
                <p className={styles.cardTitle}>Studio line</p>
                <p className={styles.cardBody}>
                  Best for confirming appointments and sharing reference photos.
                </p>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className={styles.sectionMuted} aria-labelledby="form-heading">
        <div className={`container ${styles.formGrid}`}>
          <div>
            <ScrollReveal variant="fadeUp">
              <h2 id="form-heading" className={styles.h2}>
                Send a message
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="fadeUp" delayMs={90}>
              <p className={styles.formCopy}>
                This form is front-end only in this demo — wire it to your inbox when
                you deploy.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="fadeUp" delayMs={120}>
            <div className={styles.formCard}>
              <ContactForm />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
