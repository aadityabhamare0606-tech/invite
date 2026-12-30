import type { Metadata } from "next";
import Link from "next/link";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Copyright and Design Use",
  description: "How OurMoment's original wedding invitation designs, text and code may and may not be used, and how to report a copy.",
  alternates: { canonical: "/copyright" },
};

const SECTIONS: { h: string; p: string[] }[] = [
  {
    h: "What is protected",
    p: [
      "The original invitation designs, layouts, animations, artwork, text and code created by OurMoment belong to OurMoment and are protected under the Copyright Act, 1957 (India). The OurMoment name and logo identify our business.",
      "Fonts, music, stock photos, libraries and any other material made by someone else belong to their own owners. We do not claim them.",
    ],
  },
  {
    h: "What is not allowed",
    p: [
      "Without our written permission you may not copy, download, resell, republish, re-host or make a template from our designs, or remove our copyright marks. This includes changing only the names, photos or colours.",
      "Automated copying of this website is also not allowed. Normal search engines are welcome.",
    ],
  },
  {
    h: "If you bought an invite from us",
    p: [
      "You may share your own invite link with your guests as much as you like. Your names, photos and wedding details always remain yours. The purchase covers your event and does not include reselling or reusing the design for others.",
    ],
  },
  {
    h: "Report a copy, or a mistake by us",
    p: [
      "If you see our design on another website, please call us with the link. If you believe something on this website belongs to you, tell us as well. We will check it quickly and correct it or remove it.",
    ],
  },
];

export default function CopyrightPage() {
  return (
    <main className="min-h-screen bg-[var(--bg-hero)] text-[var(--text-primary)]">
      <header className="border-b border-[var(--border)] bg-white/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="font-[var(--font-cormorant)] text-2xl font-semibold">
            Our<span className="text-[var(--primary)]">Moment</span>
          </Link>
          <Link href="/#collection" className="text-sm font-semibold text-[var(--primary)]">View designs</Link>
        </div>
      </header>
      <article className="mx-auto max-w-3xl px-5 pb-28 pt-10 sm:px-8 sm:pt-14">
        <h1 className="font-[var(--font-cormorant)] text-4xl font-medium leading-tight sm:text-5xl">Copyright and design use</h1>
        <p className="mt-4 text-base leading-7 text-[var(--text-secondary)]">© 2026 OurMoment, our-moments.in. All rights reserved.</p>
        {SECTIONS.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="font-[var(--font-cormorant)] text-2xl font-medium">{s.h}</h2>
            {s.p.map((t) => (
              <p key={t} className="mt-3 text-[15px] leading-7 text-[var(--text-secondary)]">{t}</p>
            ))}
          </section>
        ))}
        <p className="mt-8 text-[15px]">
          Phone: <a href={PHONE_TEL} className="font-semibold text-[var(--primary)]">{PHONE_DISPLAY}</a>
        </p>
      </article>
    </main>
  );
}
