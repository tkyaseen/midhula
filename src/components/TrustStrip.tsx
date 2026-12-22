import { AnimatedStat } from "./AnimatedStat";
import { Reveal } from "./Reveal";

const METRIC_ITEMS = [
  {
    id: "location",
    eyebrow: "Thrissur, Kerala",
    content: "Nooluvally Farm",
    detail: "Ornamental & edible fish breeding unit in Chembuchira (680684)",
    animated: null,
  },
  {
    id: "youtube-subs",
    eyebrow: "YouTube Community",
    content: "91.6K",
    detail: "Subscribers on @Midhula_Farm_Hut learning breeding & live feeds",
    animated: { target: 91.6, decimals: 1, suffix: "K", finalLabel: "91.6K" },
  },
  {
    id: "youtube-videos",
    eyebrow: "Video Library",
    content: "729",
    detail: "Malayalam fish care tutorials, farm updates & breeding guides",
    animated: { target: 729, decimals: 0, suffix: "", finalLabel: "729" },
  },
  {
    id: "social-community",
    eyebrow: "Instagram & Facebook",
    content: "28.7K+",
    detail: "Instagram followers on @midhula_farm_hut · 28K+ on Facebook",
    animated: { target: 28.7, decimals: 1, suffix: "K+", finalLabel: "28.7K+" },
  },
  {
    id: "delivery",
    eyebrow: "Direct Enquiries",
    content: "All-India",
    detail: "Oxygen-packed courier options confirmed on +91 81291 20437",
    animated: null,
  },
] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="Verified Farm Highlights"
      className="bg-[var(--bg-page)] border-b border-[var(--border-subtle)]"
    >
      <div className="site-container section-pad-tight">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {METRIC_ITEMS.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={idx * 55}
              className={`min-w-0 py-4 sm:px-5 sm:py-5 border-[var(--border-subtle)] ${
                idx < METRIC_ITEMS.length - 1 ? "border-b" : ""
              } ${idx % 2 === 1 ? "sm:border-l" : ""} ${
                idx === 3 ? "sm:border-b-0" : ""
              } lg:border-b-0 ${idx > 0 ? "lg:border-l" : ""} lg:first:pl-0 lg:last:pr-0`}
            >
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent-coral)]">
                {item.eyebrow}
              </p>
              <p className="mt-1.5 font-serif text-[clamp(1.45rem,1.1rem+0.9vw,2rem)] font-semibold leading-tight tracking-tight text-[var(--text-primary)] tabular-nums">
                {item.animated ? (
                  <AnimatedStat
                    target={item.animated.target}
                    decimals={item.animated.decimals}
                    suffix={item.animated.suffix}
                    finalLabel={item.animated.finalLabel}
                  />
                ) : (
                  item.content
                )}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
