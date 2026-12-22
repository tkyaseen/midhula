"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppUrl, type FishItem } from "@/data/farmData";
import { CloseIcon, ListBucketIcon, WhatsAppIcon } from "./Icons";

interface EnquiryDrawerProps {
  selectedItems: FishItem[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export function EnquiryDrawer({
  selectedItems,
  isOpen,
  onOpen,
  onClose,
  onRemoveItem,
  onClearAll,
}: EnquiryDrawerProps) {
  const [city, setCity] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (selectedItems.length === 0 && !isOpen) {
    return null;
  }

  const fishNamesList = selectedItems.map((item) => `• ${item.name}`).join("\n");
  const locationLine = city.trim()
    ? `\n\nDelivery Location: ${city.trim()}`
    : "";

  const combinedMessage = `Hello Midhula Farm Hut, I am interested in checking current availability, price and delivery details for:\n${fishNamesList}${locationLine}`;
  const whatsappUrl = buildWhatsAppUrl(combinedMessage);

  return (
    <>
      {/* Floating Summary Bar when items are selected and drawer is closed */}
      {selectedItems.length > 0 && !isOpen && (
        <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2">
          <div className="flex items-center justify-between gap-2.5 rounded-full border border-white/15 bg-[var(--band-teal)]/95 px-3.5 py-2 text-[#f4f1e8] shadow-2xl backdrop-blur-md sm:px-4 sm:py-2.5">
            <button
              type="button"
              onClick={onOpen}
              className="flex min-h-[40px] min-w-0 items-center gap-2.5 text-left text-xs font-medium sm:text-sm"
            >
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-coral)] text-xs font-bold text-white tabular-nums">
                {selectedItems.length}
              </span>
              <span className="truncate">
                {selectedItems.length === 1
                  ? `${selectedItems[0].name}`
                  : `${selectedItems.length} varieties selected`}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpen}
              className="btn-press min-h-[40px] shrink-0 whitespace-nowrap rounded-full bg-[var(--accent-whatsapp)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-whatsapp-hover)] sm:text-sm"
            >
              Review &amp; Send
            </button>
          </div>
        </div>
      )}

      {/* Slide-over Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-drawer-title"
        >
          <button
            type="button"
            aria-label="Close enquiry drawer overlay"
            onClick={onClose}
            className="flex-1 cursor-default"
          />

          <aside className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4 sm:px-6 sm:py-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <ListBucketIcon className="h-5 w-5 shrink-0 text-[var(--accent-coral)]" />
                <h2
                  id="enquiry-drawer-title"
                  className="truncate font-serif text-xl font-semibold text-[var(--text-primary)]"
                >
                  Your Enquiry List
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry drawer"
                className="btn-press inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--surface-soft)]"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {selectedItems.length === 0 ? (
                <p className="text-sm text-[var(--text-secondary)]">
                  No varieties added yet. Tap &ldquo;Add&rdquo; on any fish or
                  live feed card to include multiple items in one WhatsApp
                  message.
                </p>
              ) : (
                <>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Send one combined message to check current batch
                    availability, pricing, and courier options.
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {selectedItems.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[var(--text-primary)]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[var(--text-secondary)]">
                            {item.category}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="btn-press shrink-0 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--accent-coral)] hover:bg-[var(--accent-coral-soft)]"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <label
                      htmlFor="enquiry-city-input"
                      className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Your City / Pin Code (Optional)
                    </label>
                    <input
                      id="enquiry-city-input"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Kochi, Kerala or Bengaluru 560001"
                      className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:border-[var(--accent-coral)] focus:outline-none"
                    />
                  </div>
                </>
              )}
            </div>

            {selectedItems.length > 0 && (
              <div className="space-y-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-alt)] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-whatsapp)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-whatsapp-hover)]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Send Enquiry on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={onClearAll}
                  className="w-full py-2 text-center text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  Clear list
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
