import Link from "next/link";
import type { Metadata } from "next";
import { siteName } from "@/lib/site";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
  openGraph: {
    title: `Not found | ${siteName}`,
    description: "The page you are looking for does not exist.",
  },
};

export default function NotFound() {
  return (
    <section className={styles.section} aria-label="Not found">
      <div className={`container ${styles.inner}`}>
        <p className={styles.kicker}>404</p>
        <h1 className={styles.title}>This page is not in rotation</h1>
        <p className={styles.body}>
          The link may be outdated, or the page may have moved during a site refresh.
        </p>
        <div className={styles.actions}>
          <Link className={styles.primary} href="/">
            Return home
          </Link>
          <Link className={styles.secondary} href="/contact">
            Contact the studio
          </Link>
        </div>
      </div>
    </section>
  );
}
