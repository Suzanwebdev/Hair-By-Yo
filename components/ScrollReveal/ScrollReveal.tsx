"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import styles from "./ScrollReveal.module.css";

export type RevealVariant =
  | "fadeUp"
  | "fadeLeft"
  | "fadeRight"
  | "scale"
  | "blur";

type ScrollRevealProps = {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
};

export function ScrollReveal({
  children,
  variant = "fadeUp",
  delayMs = 0,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealedByScroll, setRevealedByScroll] = useState(false);
  const reducedMotion = useReducedMotion();
  const visible = reducedMotion || revealedByScroll;

  useEffect(() => {
    if (reducedMotion) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealedByScroll(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const style: CSSProperties | undefined = reducedMotion
    ? undefined
    : { transitionDelay: `${delayMs}ms` };

  const variantClass = styles[variant] ?? styles.fadeUp;

  return (
    <div
      ref={ref}
      className={`${styles.root} ${variantClass} ${visible ? styles.visible : ""} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}
