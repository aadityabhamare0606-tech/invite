"use client";

import Link from "next/link";
import WhatsAppButton from "@/components/WhatsAppButton";
import { PHONE_TEL } from "@/lib/contact";

/**
 * Digital wedding library — turn wedding moments into a shareable memory.
 *
 * Relatives can send their photos and videos, and nothing is shown until the
 * couple approves it. Presented as a feature on the storefront so visitors
 * understand the full value before they enquire.
 */
export default function MemoryLibrary() {
  return (
    <section className="border-y border-[var(--border)] bg-white px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-14">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--primary)]">
            A digital library for your wedding
          </p>
          <h2 className="font-[var(--font-cormorant)] text-3xl leading-tight sm:text-4xl">
            Make your memories memorable
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-lg leading-8 text-[var(--text-secondary)]">
            Your wedding is one day. The photos, videos and messages from every
            guest are the memory that stays. Collect them all in one beautiful
            digital library — unique for you as a couple, and easy to share on
            WhatsApp and Instagram.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3 lg:gap-8">
          {[
            {
              title: "One library for every moment",
              body:
                "Mehendi, Haldi, Sangeet, the wedding and the reception — every function gets its own album, so nothing gets lost in a forwarded WhatsApp message.",
            },
            {
              title: "Collect photos from relatives",
              body:
                "Family and guests upload their pictures straight to the library. You review and approve each one before it is shown, so only the moments you love appear.",
            },
            {
              title: "Approved by you, shared by all",
              body:
                "Once you approve, the library is one link you can send to every guest — a keepsake that grows, and the best way to relive the day for years.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-8 sm:p-10"
            >
              <span className="mb-4 inline-block rounded-full bg-[var(--primary-soft)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--primary-deep)]">
                Memory library
              </span>
              <h3 className="mb-3 font-[var(--font-cormorant)] text-xl font-medium leading-tight text-[var(--text-primary)]">
                {feature.title}
              </h3>
              <p className="text-sm leading-7 text-[var(--text-secondary)]">{feature.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 relative rounded-[28px] overflow-hidden" style={{ background: "var(--gradient-rose)" }}>
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.18]"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.5), transparent 50%), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.35), transparent 50%)",
            }}
          />
          <div className="relative px-5 py-12 sm:px-12 sm:py-16 text-center">
            <h2 className="mb-4 font-[var(--font-cormorant)] text-3xl text-white sm:text-4xl">
              Ready to collect your memories?
            </h2>
            <p className="mb-8 max-w-xl mx-auto text-sm leading-relaxed text-white/90 sm:text-base">
              Share one link with your family, gather every photo and video, and
              approve what gets shown. A wedding library as unique as you are.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={PHONE_TEL}
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-8 py-3.5 text-sm font-semibold transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] sm:w-auto"
                style={{ color: "var(--primary)", boxShadow: "0 6px 24px rgba(0,0,0,0.22)" }}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
                </svg>
                Call to start
              </a>
              <WhatsAppButton occasion="memories" className="w-full px-8 py-3.5 text-sm sm:w-auto">
                WhatsApp us
              </WhatsAppButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
