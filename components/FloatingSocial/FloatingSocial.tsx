"use client";

import { socialHandles } from "@/lib/site";
import styles from "./FloatingSocial.module.css";

export function FloatingSocial() {
  return (
    <aside className={styles.wrap} aria-label="Quick social links">
      <a
        className={styles.item}
        href={socialHandles.instagram}
        target="_blank"
        rel="noreferrer"
        aria-label="Open Instagram profile for hair_by_yo"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
          <path
            d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle
            cx="12"
            cy="12"
            r="3.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="17" cy="7" r="1.1" fill="currentColor" />
        </svg>
      </a>
      <a
        className={styles.item}
        href={socialHandles.tiktok}
        target="_blank"
        rel="noreferrer"
        aria-label="Open TikTok profile for hair_by_yo"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
          <path
            d="M14.5 5.5v9.2a4.2 4.2 0 1 1-3.1-4v3.1a1.4 1.4 0 1 0 1 1.3V5.5h2.1Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </a>
      <a
        className={styles.item}
        href={socialHandles.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Open WhatsApp chat with Hair By Yo"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
          <path
            d="M12 3a8.2 8.2 0 0 0-7 12.4L4 21l5.8-1.5A8.2 8.2 0 1 0 12 3Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 10.2c.2 1.1 1.6 3.4 3.4 4.5 0 0 1.4.9 1.9.4.5-.5 1.1-1.6 1.1-1.9 0-.2-1.1-.9-1.6-1.1-.4-.2-.7-.3-.9-.1-.3.3-.8.9-1 .7-.2-.2-1.5-2.2-1.6-2.6-.1-.4.2-.6.4-.8.2-.2.4-.5.5-.7.2-.2.2-.4 0-.6-.2-.2-1.6-1.5-2.2-1.7Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </aside>
  );
}
