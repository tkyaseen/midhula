"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BRAND_INFO } from "@/data/farmData";
import {
  CloseIcon,
  ListBucketIcon,
  MenuIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  selectedCount: number;
  onOpenEnquiryList: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Collection", href: "#collection" },
  { label: "Our Farm", href: "#our-farm" },
  { label: "Care Guides", href: "#guides" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ selectedCount, onOpenEnquiryList }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const overDarkTop = !scrolled;

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md ${
        overDarkTop
          ? "bg-[var(--band-teal)]/92 border-white/10 text-[#f4f1e8]"
          : "bg-[var(--surface-glass)] border-[var(--border-subtle)] text-[var(--text-primary)] shadow-[var(--shadow-soft)]"
      }`}
    >
      <div className="site-container flex min-h-[64px] items-center justify-between gap-2 py-2.5 sm:min-h-[72px] sm:gap-4">
        {/* Brand Identity */}
        <a
          href="#home"
          className="flex min-w-0 items-center gap-2.5 rounded-full py-0.5 pr-1 transition-opacity hover:opacity-90 sm:gap-3"
        >
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/20 bg-[#07272b] shadow-sm sm:h-11 sm:w-11">
            <Image
              src="/images/brand/logo-transparent.png"
              alt="Midhula Farm Hut official logo"
              fill
              sizes="44px"
              className="object-contain p-0.5"
              preload
            />
          </div>
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-serif text-[clamp(0.95rem,2.4vw,1.15rem)] font-semibold tracking-tight">
              {BRAND_INFO.name}
            </span>
            <span
              className={`hidden truncate text-[11px] font-medium tracking-wide min-[360px]:block ${
                overDarkTop ? "text-[#f4f1e8]/75" : "text-[var(--text-secondary)]"
              }`}
            >
              Thrissur, Kerala
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 lg:flex xl:gap-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4 ${
                overDarkTop
                  ? "text-[#f4f1e8]/90 hover:bg-white/10 hover:text-white"
                  : "text-[var(--text-primary)]/85 hover:bg-[var(--surface-soft)] hover:text-[var(--text-accent)]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {selectedCount > 0 && (
            <button
              type="button"
              onClick={onOpenEnquiryList}
              aria-label={`Open enquiry list with ${selectedCount} selected varieties`}
              className={`btn-press hidden min-h-[42px] items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold sm:inline-flex ${
                overDarkTop
                  ? "border-white/25 bg-white/10 text-[#f4f1e8] hover:bg-white/20"
                  : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-soft)]"
              }`}
            >
              <ListBucketIcon className="h-4 w-4 text-[var(--accent-coral)]" />
              <span className="hidden xl:inline">Enquiry List</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent-coral)] px-1.5 text-[11px] font-bold text-white">
                {selectedCount}
              </span>
            </button>
          )}

          <ThemeToggle overDarkTop={overDarkTop} />

          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press group hidden min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent-whatsapp)] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[var(--accent-whatsapp-hover)] sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
            <span>WhatsApp</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`btn-press inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border sm:h-11 sm:w-11 lg:hidden ${
              overDarkTop
                ? "border-white/20 bg-white/10 text-[#f4f1e8] hover:bg-white/20"
                : "border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-soft)]"
            }`}
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Panel */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[var(--band-teal)] px-4 pb-6 pt-3 text-[#f4f1e8] lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-[#f4f1e8]/95 transition-colors hover:bg-white/10"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="text-[var(--coral-on-dark)] transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            ))}
          </div>

          {selectedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenEnquiryList();
              }}
              className="btn-press mt-3 flex min-h-[48px] w-full items-center justify-between rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white"
            >
              <span className="flex items-center gap-2.5">
                <ListBucketIcon className="h-4 w-4 text-[var(--coral-on-dark)]" />
                Review Enquiry List
              </span>
              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[var(--accent-coral)] px-2 text-xs font-bold">
                {selectedCount}
              </span>
            </button>
          )}

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-2">
            <a
              href={BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-press flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--accent-whatsapp)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-whatsapp-hover)]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </a>
            <a
              href={BRAND_INFO.primaryPhoneHref}
              onClick={() => setMenuOpen(false)}
              className="btn-press flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>Call {BRAND_INFO.primaryPhoneDisplay}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
