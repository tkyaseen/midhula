import Image from "next/image";
import { BRAND_INFO } from "@/data/farmData";
import { ArrowRightIcon, ExternalLinkIcon, InstagramIcon, MapPinIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { WaterWaveDivider } from "./WaterWaveDivider";

export function FarmStorySection() {
  return (
    <section
      id="our-farm"
      className="scroll-mt-20 bg-[var(--band-forest)] text-[var(--band-forest-text)]"
    >
      <WaterWaveDivider
        topBg="var(--bg-page)"
        bottomFill="var(--band-forest)"
      />

      <div className="site-container section-pad">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Photo Spread (no card box clutter) */}
          <Reveal className="min-w-0 lg:col-span-6">
            <figure className="overflow-hidden rounded-2xl bg-[#07272b] shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/previews/farm-sanctuary.jpg"
                  alt="Representative view of shade-netted freshwater breeding ponds surrounded by Kerala coconut palms"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2a23]/60 via-transparent to-transparent"
                />
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-[var(--band-forest-surface)] px-4 py-3 text-xs text-[var(--band-forest-muted)]">
                <span>Representative Kerala pond setup</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--coral-on-dark)]">
                  Thrissur · 680684
                </span>
              </figcaption>
            </figure>

            {/* Open Founder Attribution Strip (hairline divider, no boxed card) */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--band-forest-border)] pt-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/25 bg-[#07272b]">
                  <Image
                    src="/images/brand/logo-transparent.png"
                    alt="Midhula Farm Hut official brand mark"
                    fill
                    loading="lazy"
                    sizes="48px"
                    className="object-contain p-0.5"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--coral-on-dark)]">
                    Founder
                  </p>
                  <p className="truncate font-serif text-lg font-medium text-white">
                    {BRAND_INFO.founderHandle}
                  </p>
                </div>
              </div>

              <a
                href={BRAND_INFO.founderInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--band-forest-border)] px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Instagram Profile</span>
              </a>
            </div>
          </Reveal>

          {/* Editorial Origin Narrative */}
          <Reveal delayMs={90} className="min-w-0 lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--coral-on-dark)]">
              Our Farm Story
            </p>
            <h2 className="heading-section mt-2 font-semibold text-white">
              Built from Passion, Named in Honour of Midhula
            </h2>

            <blockquote className="mt-7 border-l-2 border-[var(--coral-on-dark)] pl-5 sm:pl-6">
              <p className="font-serif text-[clamp(1.1rem,0.98rem+0.45vw,1.35rem)] italic leading-relaxed text-[var(--band-forest-text)]">
                &ldquo;{BRAND_INFO.storyQuote}&rdquo;
              </p>
              <footer className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--band-forest-muted)]">
                <span>Midhula Farm Hut Community Post</span>
                <a
                  href={BRAND_INFO.storyQuoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--coral-on-dark)] underline-offset-4 hover:underline"
                >
                  <span>Read original</span>
                  <ExternalLinkIcon className="h-3 w-3" />
                </a>
              </footer>
            </blockquote>

            <div className="mt-7 space-y-4 text-[clamp(0.95rem,0.9rem+0.2vw,1.05rem)] leading-relaxed text-[var(--band-forest-muted)]">
              <p>
                Set along the{" "}
                <strong className="font-semibold text-white">
                  Mupliyam–Chembuchira Road in Nooluvally, Thrissur
                </strong>
                , Midhula Farm Hut grew from personal hobby tanks into an
                ornamental and edible fish breeding unit alongside practical
                fisheries and aquaculture guidance.
              </p>
              <p>
                We focus on clean water conditioning, hardy locally bred
                livebearers, cichlids, and freshwater invertebrates, and
                natural live feeds like{" "}
                <strong className="font-semibold text-white">
                  Moina and Artemia
                </strong>{" "}
                — sharing practical Malayalam tutorials across 729 YouTube
                videos.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 text-sm">
              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#f6f3ea] px-5 py-2.5 font-semibold text-[#11372b] hover:bg-white"
              >
                <MapPinIcon className="h-4 w-4 text-[#c85035]" />
                <span>Find Farm on Google Maps</span>
              </a>
              <a
                href="#guides"
                className="btn-press group inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--band-forest-border)] px-5 py-2.5 font-semibold text-white hover:bg-white/10"
              >
                <span>Watch Care Guides</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <WaterWaveDivider
        topBg="var(--band-forest)"
        bottomFill="var(--bg-page)"
      />
    </section>
  );
}
