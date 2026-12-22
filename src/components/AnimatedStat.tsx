"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedStatProps {
  target: number;
  decimals?: number;
  suffix?: string;
  finalLabel: string;
  className?: string;
}

/**
 * Counts up ONLY verified numeric figures when scrolled into view.
 * SSR and reduced-motion users immediately receive the exact final label.
 */
export function AnimatedStat({
  target,
  decimals = 0,
  suffix = "",
  finalLabel,
  className = "",
}: AnimatedStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(finalLabel);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || hasAnimated.current) return;
        hasAnimated.current = true;
        observer.disconnect();

        const duration = 850;
        const startVal = target * 0.45;
        const startTime = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = startVal + (target - startVal) * eased;
          if (progress >= 1) {
            setDisplay(finalLabel);
          } else {
            const formatted =
              decimals > 0
                ? current.toFixed(decimals)
                : Math.round(current).toString();
            setDisplay(`${formatted}${suffix}`);
            window.requestAnimationFrame(tick);
          }
        };

        window.requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, decimals, suffix, finalLabel]);

  return (
    <span ref={ref} className={className} aria-label={finalLabel}>
      {display}
    </span>
  );
}
