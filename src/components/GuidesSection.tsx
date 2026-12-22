"use client";

import { useState } from "react";
import { BRAND_INFO, YOUTUBE_GUIDES } from "@/data/farmData";
import {
  ChevronDownIcon,
  ExternalLinkIcon,
  PlayIcon,
  YouTubeIcon,
} from "./Icons";
import { Reveal } from "./Reveal";
import { YouTubeThumb } from "./YouTubeThumb";

export function GuidesSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleGuides = showAll ? YOUTUBE_GUIDES : YOUTUBE_GUIDES.slice(0, 3);
  const hasMore = YOUTUBE_GUIDES.length > 3;

  return (
    <section
      id="guides"
      className="scroll-mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg-alt)]"
    >
      <div className="site-container section-pad">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-coral)]">
              Fish Care Guides · YouTube
            </p>
            <h2 className="heading-section mt-2 font-semibold text-[var(--text-primary)]">
              Practical Breeding &amp; Fish Care Tutorials
            </h2>
            <p className="lead-text mt-3 text-[var(--text-secondary)]">
              Verified Malayalam tutorials from{" "}
              <span className="font-semibold text-[var(--text-primary)]">
                {BRAND_INFO.social.youtube.handle}
              </span>{" "}
              ({BRAND_INFO.social.youtube.subscribers} subscribers ·{" "}
              {BRAND_INFO.social.youtube.videos} videos).
            </p>
          </div>

          <a
            href={BRAND_INFO.social.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press group inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2.5 self-start rounded-full bg-[var(--chip-active-bg)] px-6 py-2.5 text-sm font-semibold text-[var(--chip-active-text)] shadow-sm lg:self-auto"
          >
            <YouTubeIcon className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" />
            <span>Visit YouTube Channel</span>
          </a>
        </Reveal>

        {/* Borderless Editorial Grid (3 featured guides initially) */}
        <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {visibleGuides.map((guide, index) => (
            <Reveal
              key={guide.id}
              delayMs={index < 3 ? index * 70 : (index - 3) * 60}
              className="min-w-0"
            >
              <a
                href={guide.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#07272b] shadow-[var(--shadow-soft)]">
                  <YouTubeThumb
                    videoId={guide.videoId}
                    alt={guide.title}
                    fallbackImage="/images/previews/hero-aquatic.jpg"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15"
                  />

                  <span className="absolute bottom-3 left-3 rounded-full bg-black/75 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
                    {guide.viewsLabel}
                  </span>

                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-coral)] text-white shadow-md transition-transform duration-300 group-hover:scale-110"
                  >
                    <PlayIcon className="ml-0.5 h-4 w-4" />
                  </span>
                </div>

                <div className="mt-4 flex flex-1 flex-col">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-accent)]">
                    {guide.topic}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[clamp(1.15rem,1.02rem+0.35vw,1.35rem)] font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-coral)]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {guide.summary}
                  </p>
                  <div className="mt-auto flex items-center gap-1.5 pt-3.5 text-xs font-semibold text-[var(--text-accent)]">
                    <span>Watch on YouTube</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Clean Expand Toggle */}
        {hasMore && (
          <div className="mt-10 flex items-center justify-center border-t border-[var(--border-subtle)] pt-8">
            <button
              type="button"
              aria-expanded={showAll}
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-soft)]"
            >
              <span>
                {showAll
                  ? "Show fewer guides"
                  : `Show all ${YOUTUBE_GUIDES.length} featured guides`}
              </span>
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform duration-200 ${
                  showAll ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
