"use client";

import { useState } from "react";
import Image from "next/image";
import { BRAND_INFO, buildWhatsAppUrl } from "@/data/farmData";
import {
  ExternalLinkIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "./Icons";
import { Reveal } from "./Reveal";
import { WaterWaveDivider } from "./WaterWaveDivider";

const ENQUIRY_TOPICS = [
  "Live Fish Availability & Prices",
  "Kerala / All-India Courier Enquiry",
  "Moina Culture & Artemia Feeds",
  "Visiting the Farm in Thrissur",
] as const;

export function ContactFooter() {
  const [selectedTopic, setSelectedTopic] = useState<string>(ENQUIRY_TOPICS[0]);
  const [note, setNote] = useState("");

  const customMessage = note.trim()
    ? `Hello Midhula Farm Hut, I would like to enquire about: ${selectedTopic}.\n\nDetails: ${note.trim()}`
    : `Hello Midhula Farm Hut, I would like to enquire about: ${selectedTopic}. Could you please share more details?`;

  const customWhatsappUrl = buildWhatsAppUrl(customMessage);

  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-[var(--band-teal)] text-[#f4f1e8]"
    >
      <WaterWaveDivider
        topBg="var(--bg-page)"
        bottomFill="var(--band-teal)"
      />

      <div className="site-container pb-12 pt-12 sm:pb-14 sm:pt-16 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Farm Identity & Verified Contact Details */}
          <Reveal className="min-w-0 lg:col-span-6">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/20 bg-[var(--band-teal-surface)]">
                <Image
                  src="/images/brand/logo-transparent.png"
                  alt="Midhula Farm Hut logo"
                  fill
                  loading="lazy"
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--coral-on-dark)]">
                  Contact &amp; Visit
                </p>
                <h2 className="font-serif text-[clamp(1.6rem,1.25rem+1.1vw,2.25rem)] font-semibold leading-tight text-white">
                  {BRAND_INFO.name}
                </h2>
              </div>
            </div>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#f4f1e8]/82 sm:text-base">
              Ornamental &amp; edible fish breeding farm in Thrissur, Kerala —
              sharing fish varieties, natural live feeds, and practical care
              with aquarium lovers across India.
            </p>

            {/* Verified Contact List */}
            <dl className="mt-8 space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--coral-on-dark)]" />
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#f4f1e8]/65">
                    Farm Address
                  </dt>
                  <dd className="mt-1 leading-relaxed text-[#f4f1e8]/95">
                    {BRAND_INFO.address}
                  </dd>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                    <a
                      href={BRAND_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--coral-on-dark)] hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={BRAND_INFO.googleBusinessUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f4f1e8]/80 hover:text-white hover:underline"
                    >
                      <span>Google Business Profile</span>
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--coral-on-dark)]" />
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#f4f1e8]/65">
                    Phone &amp; WhatsApp
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-x-3.5 gap-y-1">
                    <a
                      href={BRAND_INFO.primaryPhoneHref}
                      className="font-mono text-base font-semibold text-white hover:text-[var(--coral-on-dark)]"
                    >
                      {BRAND_INFO.primaryPhoneDisplay}
                    </a>
                    <span className="text-white/30" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={BRAND_INFO.secondaryPhoneHref}
                      className="font-mono text-sm text-[#f4f1e8]/85 hover:text-white"
                    >
                      {BRAND_INFO.secondaryPhoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--coral-on-dark)]" />
                <div className="min-w-0">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#f4f1e8]/65">
                    Email
                  </dt>
                  <dd className="mt-1 break-all">
                    <a
                      href={BRAND_INFO.emailHref}
                      className="text-[#f4f1e8]/95 hover:text-[var(--coral-on-dark)]"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href={BRAND_INFO.social.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
              >
                <YouTubeIcon className="h-4 w-4 text-[var(--coral-on-dark)]" />
                <span>YouTube</span>
              </a>
              <a
                href={BRAND_INFO.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
              >
                <InstagramIcon className="h-4 w-4 text-[#f7b9a6]" />
                <span>Instagram</span>
              </a>
              <a
                href={BRAND_INFO.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
              >
                <FacebookIcon className="h-4 w-4 text-[#93c5fd]" />
                <span>Facebook</span>
              </a>
              <a
                href={BRAND_INFO.social.youtubeShorts.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15"
              >
                <YouTubeIcon className="h-4 w-4 text-[#f4f1e8]/80" />
                <span>Shorts</span>
              </a>
            </div>
          </Reveal>

          {/* Right: Direct WhatsApp Enquiry Card */}
          <Reveal delayMs={80} className="min-w-0 lg:col-span-6">
            <div className="rounded-3xl border border-[var(--band-teal-border)] bg-[var(--band-teal-surface)] p-5 shadow-2xl sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--mint-on-dark)]">
                Quick Enquiry
              </p>
              <h3 className="mt-2 font-serif text-[clamp(1.35rem,1.1rem+0.6vw,1.75rem)] font-semibold text-white">
                Send a Direct WhatsApp Message
              </h3>
              <p className="mt-2 text-sm text-[#f4f1e8]/80">
                Select what you&apos;re looking for and open WhatsApp with a
                pre-filled message to {BRAND_INFO.primaryPhoneDisplay}.
              </p>

              {/* Topic Selector */}
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#f4f1e8]/70">
                  Enquiry Topic
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {ENQUIRY_TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedTopic(topic)}
                        className={`btn-press min-h-[40px] rounded-full border px-3.5 py-1.5 text-left text-xs font-medium ${
                          active
                            ? "border-[var(--accent-coral)] bg-[var(--accent-coral)] text-white"
                            : "border-white/20 bg-white/5 text-[#f4f1e8]/88 hover:bg-white/10"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Details Input */}
              <div className="mt-5">
                <label
                  htmlFor="footer-enquiry-note"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#f4f1e8]/70"
                >
                  Species, Quantity or City (Optional)
                </label>
                <textarea
                  id="footer-enquiry-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Looking for Fancy Guppies and Moina culture — delivery to Thrissur / Kochi"
                  className="mt-2 w-full rounded-2xl border border-white/20 bg-[var(--band-teal)]/90 px-4 py-3 text-sm text-white placeholder:text-[#f4f1e8]/45 focus:border-[var(--coral-on-dark)] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={customWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press group inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent-whatsapp)] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[var(--accent-whatsapp-hover)]"
                >
                  <WhatsAppIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <a
                  href={BRAND_INFO.primaryPhoneHref}
                  className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>Call Farm</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Attribution Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-7 text-xs text-[#f4f1e8]/70 sm:flex-row sm:items-center">
          <p className="leading-relaxed">
            Midhula Farm Hut · Nooluvally, Chembuchira, Thrissur – 680684,
            Kerala · Founder{" "}
            <a
              href={BRAND_INFO.founderInstagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f4f1e8]/95 underline-offset-2 hover:underline"
            >
              {BRAND_INFO.founderHandle}
            </a>
          </p>

          <div className="flex flex-wrap gap-5">
            <a href="#home" className="hover:text-white">
              Home
            </a>
            <a href="#collection" className="hover:text-white">
              Collection
            </a>
            <a href="#our-farm" className="hover:text-white">
              Our Farm
            </a>
            <a href="#guides" className="hover:text-white">
              Guides
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
