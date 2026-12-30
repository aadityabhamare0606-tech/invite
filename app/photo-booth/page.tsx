import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import DemoShowcase from "@/components/DemoShowcase";
import { PHOTO_BOOTH_DEMOS } from "@/lib/demos";

export const metadata: Metadata = {
  title: "Ladkiwale vs Ladkewale: Wedding Photo Game",
  description:
    "Guests scan one QR code, pick a side and finish photo challenges. Every photo earns points, and the family with more points wins. No app needed.",
  alternates: { canonical: "/photo-booth" },
  robots: { index: true, follow: true },
};

export default function PhotoBoothPage() {
  return (
    <main>
      <Navbar />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(1000px_560px_at_50%_0%,rgba(255,234,241,0.42),rgba(255,255,255,0))]" />
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-8 sm:pt-20 sm:pb-10 text-center">
          <h1 className="text-balance font-semibold tracking-tight" style={{ fontFamily: "var(--font-cormorant)", fontSize: "clamp(24px, 4vw, 43px)", lineHeight: 1.08, color: "var(--text-primary)" }}>
            Ladkiwale vs Ladkewale. The photo game both families will play to win.
          </h1>
        </div>
      </section>

      <section className="relative py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <DemoShowcase cards={PHOTO_BOOTH_DEMOS} />
        </div>
      </section>

    </main>
  );
}
