import Image from "next/image";
import { BRAND_INFO, DELIVERY_STEPS } from "@/data/farmData";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function DeliverySection() {
  return (
    <section
      id="delivery"
      className="scroll-mt-20 bg-[var(--bg-page)]"
    >
      <div className="site-container section-pad">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Clean vertical timeline rail (replaces repetitive stacked cards) */}
          <Reveal className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-coral)]">
              Delivery &amp; Enquiries
            </p>
            <h2 className="heading-section mt-2 font-semibold text-[var(--text-primary)]">
              How Live Fish Enquiries Work
            </h2>
            <p className="lead-text mt-3 max-w-2xl text-[var(--text-secondary)]">
              Every live fish dispatch is coordinated directly with the farm so
              batch availability, packing days, and courier terms are clear
              before payment.
            </p>

            <ol className="mt-8 space-y-6 border-l border-[var(--border-strong)] pl-6 sm:pl-8">
              {DELIVERY_STEPS.map((step) => (
                <li key={step.stepNumber} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[calc(1.5rem+17px)] top-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-page)] font-mono text-xs font-bold text-[var(--accent-coral)] sm:-left-[calc(2rem+17px)]"
                  >
                    {step.stepNumber}
                  </span>
                  <h3 className="font-serif text-[clamp(1.15rem,1.02rem+0.35vw,1.35rem)] font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>

            {/* Transparent Dispatch Note */}
            <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-soft)] p-5 sm:p-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-accent)]">
                Dispatch &amp; Courier Transparency
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                {BRAND_INFO.shippingNote}
              </p>
              <div className="mt-4">
                <a
                  href={BRAND_INFO.defaultWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--accent-whatsapp)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-whatsapp-hover)]"
                >
                  <WhatsAppIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                  <span>Check Courier Details</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right: Oxygen Packing Visual */}
          <Reveal delayMs={100} className="min-w-0 lg:col-span-5">
            <figure className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-soft)]">
                <Image
                  src="/images/previews/oxygen-packing.jpg"
                  alt="Representative visual of sealed oxygenated live fish transport bags inside an insulated courier box"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
                <span className="absolute bottom-3 left-3 rounded-full border border-white/25 bg-[#07272b]/85 px-3 py-1 text-[11px] font-medium text-[#f4f1e8] backdrop-blur-sm">
                  Representative packing visual
                </span>
              </div>
              <figcaption className="p-5">
                <p className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                  Oxygen-Packed Live Fish Dispatch
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Supporting local pick-ups in Thrissur as well as Kerala and
                  All-India live fish courier orders after stock confirmation.
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
