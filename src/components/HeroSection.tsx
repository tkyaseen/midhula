"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BRAND_INFO } from "@/data/farmData";
import { ArrowRightIcon, MapPinIcon, WhatsAppIcon } from "./Icons";
import { WaterWaveDivider } from "./WaterWaveDivider";

const WATER_MOTES = [
  { left: "58%", top: "78%", size: 7, dur: "11s", delay: "0s", drift: "10px" },
  { left: "66%", top: "86%", size: 5, dur: "14s", delay: "-3s", drift: "-12px" },
  { left: "76%", top: "82%", size: 9, dur: "13s", delay: "-6s", drift: "14px" },
  { left: "84%", top: "74%", size: 6, dur: "10s", delay: "-1.5s", drift: "-8px" },
  { left: "91%", top: "88%", size: 5, dur: "15s", delay: "-4.5s", drift: "8px" },
  { left: "48%", top: "84%", size: 6, dur: "12.5s", delay: "-8s", drift: "-10px" },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Pause decorative underwater loops when hero scrolls off-screen
    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          setIsActive(entries.some((e) => e.isIntersecting));
        },
        { threshold: 0.02 }
      );
      observer.observe(section);
    }

    // Subtle GPU parallax on hero background while scrolling
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const onScroll = () => {
      if (prefersReduced || !bgRef.current) return;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (!bgRef.current) return;
        const y = Math.min(window.scrollY, 720);
        const shift = y * 0.1;
        bgRef.current.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
    };

    if (!prefersReduced) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      data-hero-active={isActive ? "true" : "false"}
      className="relative overflow-hidden bg-[var(--band-teal)] text-[#f4f1e8]"
    >
      {/* Background aquatic visual with subtle parallax & controlled readability scrim */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={bgRef}
          className="absolute -inset-y-6 inset-x-0 will-change-transform"
        >
          <Image
            src="/images/previews/hero-aquatic.jpg"
            alt="Vibrant ornamental fancy guppies swimming among lush aquatic plants in clear deep-teal water"
            fill
            preload
            sizes="100vw"
            className="hero-bg-reveal object-cover object-[74%_44%] sm:object-[70%_46%] lg:object-[72%_center]"
          />
        </div>

        {/* Left directional scrim ensures sharp headline contrast while keeping guppies vibrant on right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[var(--band-teal)]/96 via-[var(--band-teal)]/80 to-[var(--band-teal)]/22 md:via-[var(--band-teal)]/66 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[var(--band-teal)] via-transparent to-[var(--band-teal)]/35"
        />

        {/* Gentle underwater light rays / caustics */}
        <div
          aria-hidden="true"
          className="animate-caustic pointer-events-none absolute -top-24 left-[8%] h-[360px] w-[62%] max-w-[680px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(148,226,213,0.22),transparent_70%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="animate-caustic-secondary pointer-events-none absolute top-[12%] right-[6%] h-[280px] w-[42%] max-w-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,185,166,0.12),transparent_70%)] blur-2xl"
        />

        {/* Subtle drifting underwater motes */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
          {WATER_MOTES.map((mote, index) => (
            <span
              key={index}
              className="water-mote"
              style={
                {
                  left: mote.left,
                  top: mote.top,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  "--mote-dur": mote.dur,
                  "--mote-delay": mote.delay,
                  "--drift-x": mote.drift,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      </div>

      {/* Main Content Container */}
      <div className="site-container hero-shell relative z-10 flex items-center py-12 sm:py-16 lg:py-20">
        <div className="w-full max-w-[38rem]">
          {/* Single clean location eyebrow */}
          <div className="hero-enter hero-enter-1 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#07272b]/75 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#f4f1e8]/95 backdrop-blur-sm sm:text-xs">
            <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[var(--coral-on-dark)]" />
            <span>{BRAND_INFO.shortLocation}</span>
          </div>

          <h1 className="hero-enter hero-enter-2 heading-hero mt-5 font-semibold text-white">
            The Colourful World of{" "}
            <span className="font-normal italic text-[var(--coral-on-dark)]">
              Midhula Farm Hut
            </span>
          </h1>

          <p className="hero-enter hero-enter-3 lead-text mt-5 max-w-lg text-[#f4f1e8]/90">
            Discover vibrant ornamental fish from our farm in Thrissur, Kerala.
            Explore our varieties and enquire directly about current
            availability.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="hero-enter hero-enter-4 mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5">
            <a
              href="#collection"
              className="btn-press group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[var(--accent-coral)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/25 hover:bg-[var(--accent-coral-hover)] sm:text-base"
            >
              <span>Explore Fish</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href={BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press group inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/30 bg-[#07272b]/75 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:border-white/55 hover:bg-[#0e3a40] sm:text-base"
            >
              <WhatsAppIcon className="h-4 w-4 text-[var(--mint-on-dark)] transition-transform duration-200 group-hover:scale-110" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          {/* Restrained single meta line */}
          <p className="hero-enter hero-enter-4 mt-7 text-xs tracking-wide text-[#f4f1e8]/75 sm:text-[13px]">
            Kerala &amp; All-India Live Fish Courier ·{" "}
            <span className="font-mono text-[#f4f1e8]/90">
              {BRAND_INFO.primaryPhoneDisplay}
            </span>{" "}
            · Representative aquatic preview
          </p>
        </div>
      </div>

      {/* Seamless organic wave transition into page surface */}
      <WaterWaveDivider
        topBg="transparent"
        bottomFill="var(--bg-page)"
      />
    </section>
  );
}
