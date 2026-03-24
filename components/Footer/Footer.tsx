import Link from "next/link";
import { siteName, socialHandles } from "@/lib/site";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.col}>
          <p className={styles.brand}>{siteName}</p>
          <p className={styles.lede}>
            Private appointments, meticulous installs, and finishes that read refined on
            camera and in person.
          </p>
        </div>

        <div className={styles.col}>
          <p className={styles.heading}>Visit</p>
          <address className={styles.address}>
            Ak-Charmed Spa
            <br />
            Accra-Pokuase
          </address>
          <p className={styles.meta}>
            <a href="tel:+233504129582">0504129582</a>
          </p>
        </div>

        <div className={styles.col}>
          <p className={styles.heading}>Explore</p>
          <ul className={styles.list}>
            <li>
              <Link className={styles.link} href="/about">
                About
              </Link>
            </li>
            <li>
              <Link className={styles.link} href="/services">
                Services
              </Link>
            </li>
            <li>
              <Link className={styles.link} href="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <p className={styles.heading}>Social</p>
          <ul className={styles.socialList}>
            <li>
              <a
                className={styles.social}
                href={socialHandles.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Hair By Yo on Instagram"
              >
                <span className={styles.socialIcon} aria-hidden>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                    <path
                      d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3.2"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <circle cx="17" cy="7" r="1.1" fill="currentColor" />
                  </svg>
                </span>
                <span>@hair_by_yo</span>
              </a>
            </li>
            <li>
              <a
                className={styles.social}
                href={socialHandles.tiktok}
                target="_blank"
                rel="noreferrer"
                aria-label="Hair By Yo on TikTok"
              >
                <span className={styles.socialIcon} aria-hidden>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                    <path
                      d="M14.5 5.5v9.2a4.2 4.2 0 1 1-3.1-4v3.1a1.4 1.4 0 1 0 1 1.3V5.5h2.1Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>@hair_by_yo</span>
              </a>
            </li>
            <li>
              <a
                className={styles.social}
                href={socialHandles.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="Message Hair By Yo on WhatsApp"
              >
                <span className={styles.socialIcon} aria-hidden>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                    <path
                      d="M12 3a8.2 8.2 0 0 0-7 12.4L4 21l5.8-1.5A8.2 8.2 0 1 0 12 3Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.2 10.2c.2 1.1 1.6 3.4 3.4 4.5 0 0 1.4.9 1.9.4.5-.5 1.1-1.6 1.1-1.9 0-.2-1.1-.9-1.6-1.1-.4-.2-.7-.3-.9-.1-.3.3-.8.9-1 .7-.2-.2-1.5-2.2-1.6-2.6-.1-.4.2-.6.4-.8.2-.2.4-.5.5-.7.2-.2.2-.4 0-.6-.2-.2-1.6-1.5-2.2-1.7Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span>WhatsApp</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.rule} />

      <div className={`container ${styles.bottom}`}>
        <p className={styles.copy}>
          © {year} {siteName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
