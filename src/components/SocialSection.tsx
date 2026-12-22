import Image from "next/image";
import { BRAND_INFO, COMMUNITY_HIGHLIGHTS } from "@/data/farmData";
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from "./Icons";
import { Reveal } from "./Reveal";
import { YouTubeThumb } from "./YouTubeThumb";

export function SocialSection() {
  const [featuredPost, ...secondaryPosts] = COMMUNITY_HIGHLIGHTS;

  return (
    <section
      id="community"
      className="scroll-mt-20 bg-[var(--bg-page)]"
    >
      <div className="site-container section-pad">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-coral)]">
            Social Community
          </p>
          <h2 className="heading-section mt-2 font-semibold text-[var(--text-primary)]">
            Follow Farm Life Across Our Official Channels
          </h2>
          <p className="lead-text mt-3 text-[var(--text-secondary)]">
            Every update below links directly to its verified original post,
            video, Short, or reel on Midhula Farm Hut&apos;s official channels.
          </p>
        </Reveal>

        {/* Sleek hairline-ruled Channel Ribbon (zero heavy box grid) */}
        <Reveal delayMs={60}>
          <div className="mt-8 grid grid-cols-1 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <a
              href={BRAND_INFO.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 py-4 sm:px-5 sm:first:pl-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <InstagramIcon className="h-5 w-5 shrink-0 text-[var(--accent-coral)]" />
                <div className="min-w-0">
                  <p className="font-serif text-base font-semibold text-[var(--text-primary)]">
                    Instagram
                  </p>
                  <p className="truncate text-xs text-[var(--text-secondary)]">
                    {BRAND_INFO.social.instagram.handle} ·{" "}
                    {BRAND_INFO.social.instagram.followers}
                  </p>
                </div>
              </div>
              <ExternalLinkIcon className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--accent-coral)]" />
            </a>

            <a
              href={BRAND_INFO.social.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 py-4 sm:px-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <YouTubeIcon className="h-5 w-5 shrink-0 text-[var(--text-accent)]" />
                <div className="min-w-0">
                  <p className="font-serif text-base font-semibold text-[var(--text-primary)]">
                    YouTube
                  </p>
                  <p className="truncate text-xs text-[var(--text-secondary)]">
                    {BRAND_INFO.social.youtube.handle} ·{" "}
                    {BRAND_INFO.social.youtube.subscribers}
                  </p>
                </div>
              </div>
              <ExternalLinkIcon className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--text-accent)]" />
            </a>

            <a
              href={BRAND_INFO.social.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 py-4 sm:px-5 sm:last:pr-0"
            >
              <div className="flex min-w-0 items-center gap-3">
                <FacebookIcon className="h-5 w-5 shrink-0 text-[var(--accent-turquoise)]" />
                <div className="min-w-0">
                  <p className="font-serif text-base font-semibold text-[var(--text-primary)]">
                    Facebook
                  </p>
                  <p className="truncate text-xs text-[var(--text-secondary)]">
                    Midhula Farm Hut · {BRAND_INFO.social.facebook.followers}
                  </p>
                </div>
              </div>
              <ExternalLinkIcon className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--accent-turquoise)]" />
            </a>
          </div>
        </Reveal>

        {/* Lead Story + Compact 2-Column Editorial List (distinct from Collection & Guides) */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Featured Lead Community Story */}
          <Reveal className="min-w-0 lg:col-span-6">
            <a
              href={featuredPost.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-[var(--shadow-soft)] transition-shadow duration-300 hover:shadow-[var(--shadow-hover)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07272b]">
                <Image
                  src={featuredPost.fallbackImage}
                  alt={featuredPost.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07272b]/70 via-transparent to-transparent"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#f7f3ea]/95 px-3 py-1 text-[11px] font-semibold text-[#082b2f]">
                  {featuredPost.platform}
                </span>
                {featuredPost.isRepresentativeVisual && (
                  <span className="absolute bottom-3 left-3.5 rounded-full bg-[#07272b]/80 px-2.5 py-0.5 text-[11px] font-medium text-[#f4f1e8]/90 backdrop-blur-sm">
                    Representative visual · Original post linked
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-[clamp(1.3rem,1.1rem+0.5vw,1.65rem)] font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-coral)]">
                  {featuredPost.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {featuredPost.excerpt}
                </p>
                <div className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[var(--text-accent)]">
                  <span>{featuredPost.ctaLabel}</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </a>
          </Reveal>

          {/* Right: Hairline-divided Secondary Posts Index */}
          <div className="flex min-w-0 flex-col divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-6">
            {secondaryPosts.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 45} className="min-w-0">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4 transition-colors sm:gap-5 sm:py-4.5"
                >
                  <div className="relative aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-xl bg-[#07272b] sm:w-36">
                    {item.videoId ? (
                      <YouTubeThumb
                        videoId={item.videoId}
                        alt={item.title}
                        fallbackImage={item.fallbackImage}
                      />
                    ) : (
                      <Image
                        src={item.fallbackImage}
                        alt={item.title}
                        fill
                        loading="lazy"
                        sizes="144px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--accent-coral)] sm:text-[11px]">
                      {item.platform}
                    </p>
                    <h3 className="mt-0.5 line-clamp-2 font-serif text-base font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-coral)] sm:text-lg">
                      {item.title}
                    </h3>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[var(--text-accent)]">
                      <span>{item.ctaLabel}</span>
                      <ExternalLinkIcon className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
