"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Progressive scroll-triggered reveal.
 * Renders visibly by default (no JS / reduced motion / above-the-fold),
 * and animates smoothly only when scrolling elements enter the viewport.
 */
export function Reveal({ children, className = "", delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "pending" | "visible">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = el.getBoundingClientRect();
    // Already visible or passed above viewport — keep visible immediately
    if (rect.top < window.innerHeight * 0.96) {
      return;
    }

    const rafId = window.requestAnimationFrame(() => {
      setState("pending");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState("visible");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);

    // Safety fallback so content can never get stuck hidden
    const fallbackTimer = window.setTimeout(() => {
      setState("visible");
    }, 3200);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const stateClass =
    state === "pending"
      ? "reveal-pending"
      : state === "visible"
      ? "reveal-visible"
      : "";

  return (
    <div
      ref={ref}
      style={delayMs > 0 && state !== "idle" ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-item ${stateClass} ${className}`}
    >
      {children}
    </div>
  );
}
