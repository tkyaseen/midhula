"use client";

import { useState } from "react";
import Image from "next/image";
import {
  buildFishEnquiryMessage,
  buildWhatsAppUrl,
  FISH_CATEGORIES,
  FISH_COLLECTION,
  type FishCategory,
  type FishItem,
} from "@/data/farmData";
import { CheckIcon, PlusIcon, WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

interface CollectionSectionProps {
  selectedIds: string[];
  onToggleSelect: (fish: FishItem) => void;
}

export function CollectionSection({
  selectedIds,
  onToggleSelect,
}: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FishCategory>("All");
  const [lastToggledId, setLastToggledId] = useState<string | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? FISH_COLLECTION
      : FISH_COLLECTION.filter((item) => item.category === activeCategory);

  const handleToggle = (fish: FishItem) => {
    setLastToggledId(fish.id);
    onToggleSelect(fish);
  };

  return (
    <section
      id="collection"
      className="scroll-mt-20 bg-[var(--bg-page)]"
    >
      <div className="site-container section-pad">
        {/* Editorial Heading */}
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-coral)]">
              Explore the Collection
            </p>
            <h2 className="heading-section mt-2 font-semibold text-[var(--text-primary)]">
              Ornamental Fish &amp; Live Feeds
            </h2>
            <p className="lead-text mt-3 text-[var(--text-secondary)]">
              Live farm batches vary week by week. We confirm exact strains,
              pricing, and fresh tank videos directly with you on WhatsApp
              before you order.
            </p>
          </div>

          <p className="text-xs text-[var(--text-secondary)] lg:text-right">
            Showing{" "}
            <span className="font-semibold text-[var(--text-primary)] tabular-nums">
              {filteredItems.length}
            </span>{" "}
            {filteredItems.length === 1 ? "variety" : "varieties"} ·
            Representative visuals
          </p>
        </Reveal>

        {/* Accessible Category Filter Tabs */}
        <Reveal delayMs={80}>
          <div
            role="group"
            aria-label="Filter fish collection by category"
            className="mt-7 flex flex-wrap gap-2"
          >
            {FISH_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? FISH_COLLECTION.length
                  : FISH_COLLECTION.filter((i) => i.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`btn-press inline-flex min-h-[42px] items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium sm:px-4 sm:text-sm ${
                    isActive
                      ? "border-[var(--chip-active-bg)] bg-[var(--chip-active-bg)] text-[var(--chip-active-text)] shadow-sm"
                      : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[11px] tabular-nums ${
                      isActive
                        ? "bg-white/15 opacity-90"
                        : "bg-[var(--surface-soft)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Responsive Photographic Grid */}
        <div
          key={activeCategory}
          className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {filteredItems.map((fish, index) => {
            const isSelected = selectedIds.includes(fish.id);
            const isPopped = lastToggledId === fish.id;
            const whatsappHref = buildWhatsAppUrl(
              buildFishEnquiryMessage(fish.name)
            );

            return (
              <article
                key={fish.id}
                style={{ animationDelay: `${Math.min(index * 45, 270)}ms` }}
                className="card-enter group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-hover)]"
              >
                {/* Consistent 4:3 Image Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#07272b]">
                  <Image
                    src={fish.imageSrc}
                    alt={fish.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07272b]/65 via-transparent to-black/15"
                  />

                  <span className="absolute left-3 top-3 rounded-full bg-[#f7f3ea]/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#082b2f] shadow-sm">
                    {fish.category}
                  </span>

                  {fish.isRepresentativeVisual && (
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#07272b]/80 px-2.5 py-0.5 text-[11px] font-medium text-[#f4f1e8]/95 backdrop-blur-sm">
                      Representative visual
                    </span>
                  )}
                </div>

                {/* Card Copy & Actions */}
                <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-serif text-[clamp(1.25rem,1.1rem+0.4vw,1.5rem)] font-semibold leading-snug tracking-tight text-[var(--text-primary)]">
                    {fish.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {fish.shortDescription}
                  </p>

                  <p className="mt-2.5 text-xs font-medium text-[var(--text-accent)]">
                    {fish.careNote}
                  </p>

                  <div className="mt-4 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3.5 text-xs font-medium text-[var(--text-secondary)]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-coral)]"
                    />
                    <span>{fish.availabilityLabel}</span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press group/btn inline-flex min-h-[44px] min-w-[160px] flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent-whatsapp)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-whatsapp-hover)]"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:scale-110" />
                      <span>Enquire on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleToggle(fish)}
                      aria-pressed={isSelected}
                      aria-label={
                        isSelected
                          ? `Remove ${fish.name} from enquiry list`
                          : `Add ${fish.name} to enquiry list`
                      }
                      className={`btn-press ${
                        isPopped ? "selection-pop" : ""
                      } inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full border px-3.5 py-2.5 text-xs font-semibold ${
                        isSelected
                          ? "border-[var(--chip-active-bg)] bg-[var(--chip-active-bg)] text-[var(--chip-active-text)]"
                          : "border-[var(--border-subtle)] bg-[var(--surface-soft)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <PlusIcon className="h-3.5 w-3.5" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
