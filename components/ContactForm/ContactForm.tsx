"use client";

import { type FormEvent, useId, useState } from "react";
import styles from "./ContactForm.module.css";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function ContactForm() {
  const baseId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function validate(): boolean {
    const next: Errors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 8) {
      next.message = "Add a short message (at least 8 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
  }

  if (sent) {
    return (
      <div className={styles.success} role="status">
        <p className={styles.successTitle}>Message queued</p>
        <p className={styles.successBody}>
          We typically reply within one business day.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <label className={styles.label} htmlFor={`${baseId}-name`}>
        <span>Name</span>
        <input
          id={`${baseId}-name`}
          className={styles.input}
          name="name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${baseId}-err-name` : undefined}
        />
        {errors.name ? (
          <span className={styles.error} id={`${baseId}-err-name`} role="alert">
            {errors.name}
          </span>
        ) : null}
      </label>

      <label className={styles.label} htmlFor={`${baseId}-email`}>
        <span>Email</span>
        <input
          id={`${baseId}-email`}
          className={styles.input}
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${baseId}-err-email` : undefined}
        />
        {errors.email ? (
          <span className={styles.error} id={`${baseId}-err-email`} role="alert">
            {errors.email}
          </span>
        ) : null}
      </label>

      <label className={styles.label} htmlFor={`${baseId}-phone`}>
        <span>Phone (optional)</span>
        <input
          id={`${baseId}-phone`}
          className={styles.input}
          name="phone"
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </label>

      <label className={styles.label} htmlFor={`${baseId}-message`}>
        <span>Message</span>
        <textarea
          id={`${baseId}-message`}
          className={styles.textarea}
          name="message"
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${baseId}-err-message` : undefined}
        />
        {errors.message ? (
          <span
            className={styles.error}
            id={`${baseId}-err-message`}
            role="alert"
          >
            {errors.message}
          </span>
        ) : null}
      </label>

      <button type="submit" className={styles.submit}>
        Send message
      </button>
    </form>
  );
}
