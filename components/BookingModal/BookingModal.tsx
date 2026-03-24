"use client";

import Image from "next/image";
import {
  type FormEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { useBooking } from "@/contexts/BookingContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./BookingModal.module.css";

type FieldErrors = Partial<
  Record<"name" | "email" | "phone" | "service" | "date", string>
>;

export function BookingModal() {
  const { isOpen, close } = useBooking();
  const reducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descId = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      document.body.classList.remove("modal-open");
      return;
    }

    document.body.classList.add("modal-open");
    previouslyFocused.current = document.activeElement as HTMLElement;

    const t = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>("input,button,select")?.focus();
    }, 40);

    return () => window.clearTimeout(t);
  }, [isOpen]);

  const resetAndClose = useCallback(() => {
    close();
    setSubmitted(false);
    previouslyFocused.current?.focus();
  }, [close]);

  const requestClose = useCallback(() => {
    if (!isOpen) return;

    if (reducedMotion) {
      resetAndClose();
      return;
    }

    setExiting(true);
    window.setTimeout(() => {
      resetAndClose();
      setExiting(false);
    }, 320);
  }, [isOpen, reducedMotion, resetAndClose]);

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        requestClose();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, requestClose]);

  function validate(): boolean {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!/^[\d\s+().-]{7,}$/.test(phone.trim())) {
      next.phone = "Enter a reachable phone number.";
    }
    if (!service.trim()) next.service = "Select a service focus.";
    if (!date.trim()) next.date = "Choose a preferred date.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  }

  if (!isOpen && !exiting) {
    return null;
  }

  const overlayClass = `${styles.overlay} ${!exiting ? styles.overlayIn : styles.overlayOut}`;
  const panelClass = `${styles.panel} ${!exiting ? styles.panelIn : styles.panelOut}`;

  return (
    <div
      className={overlayClass}
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div
        ref={panelRef}
        className={panelClass}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
      >
        <div className={styles.panelHeader}>
          <div>
            <p className={styles.kicker} id={descId}>
              Private booking
            </p>
            <h2 className={styles.title} id={titleId}>
              Reserve your appointment
            </h2>
          </div>
          <button
            type="button"
            className={styles.close}
            onClick={requestClose}
            aria-label="Close booking form"
          >
            <span aria-hidden>×</span>
          </button>
        </div>

        <div className={styles.media}>
          <Image
            src="/images/booking-modal.png"
            alt="Professional portrait showcasing long sleek hair and soft-glam styling against a mauve studio backdrop."
            width={736}
            height={736}
            sizes="(max-width: 768px) 100vw, 420px"
            className={styles.mediaImage}
            priority={isOpen}
          />
        </div>

        {submitted ? (
          <div className={styles.success}>
            <p className={styles.successTitle}>Request received</p>
            <p className={styles.successCopy}>
              We will confirm by phone or email within one business day.
            </p>
            <button type="button" className={styles.primary} onClick={requestClose}>
              Close
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={onSubmit} noValidate>
            <label className={styles.label}>
              <span>Full name</span>
              <input
                className={styles.input}
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "err-name" : undefined}
              />
              {errors.name ? (
                <span className={styles.error} id="err-name" role="alert">
                  {errors.name}
                </span>
              ) : null}
            </label>

            <label className={styles.label}>
              <span>Email</span>
              <input
                className={styles.input}
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "err-email" : undefined}
              />
              {errors.email ? (
                <span className={styles.error} id="err-email" role="alert">
                  {errors.email}
                </span>
              ) : null}
            </label>

            <label className={styles.label}>
              <span>Phone</span>
              <input
                className={styles.input}
                name="phone"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "err-phone" : undefined}
              />
              {errors.phone ? (
                <span className={styles.error} id="err-phone" role="alert">
                  {errors.phone}
                </span>
              ) : null}
            </label>

            <label className={styles.label}>
              <span>Primary service</span>
              <select
                className={styles.input}
                name="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "err-service" : undefined}
              >
                <option value="">Select an option</option>
                <option value="wig">Custom wig construction</option>
                <option value="frontal">Frontal installation</option>
                <option value="closure">Closure installation</option>
                <option value="sew-in">Sew-in and styling</option>
                <option value="color">Color or revamp</option>
              </select>
              {errors.service ? (
                <span className={styles.error} id="err-service" role="alert">
                  {errors.service}
                </span>
              ) : null}
            </label>

            <label className={styles.label}>
              <span>Preferred date</span>
              <input
                className={styles.input}
                name="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? "err-date" : undefined}
              />
              {errors.date ? (
                <span className={styles.error} id="err-date" role="alert">
                  {errors.date}
                </span>
              ) : null}
            </label>

            <label className={styles.label}>
              <span>Notes (optional)</span>
              <textarea
                className={styles.textarea}
                name="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
              />
            </label>

            <div className={styles.actions}>
              <button type="submit" className={styles.primary}>
                Submit request
              </button>
              <button
                type="button"
                className={styles.secondary}
                onClick={requestClose}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
