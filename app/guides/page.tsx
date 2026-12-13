import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/seo";
import { OG_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wedding Invitation Guides for India",
  description:
    "Practical guides for Indian weddings: invitation wording in English, Hindi and Marathi, sending invites on WhatsApp, digital vs printed cost, and a wedding website checklist.",
  alternates: { canonical: "/guides" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/guides",
    siteName: "OurMoment",
    title: "Wedding Invitation Guides for India · OurMoment",
    description: "Wording, WhatsApp etiquette, costs and checklists for your wedding invitation.",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "OurMoment wedding invitation guides" }],
  },
};

export default function GuidesIndex() {
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "OurMoment", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Wedding invitation guides for India",
      url: `${SITE_URL}/guides`,
      hasPart: guides.map((g) => ({ "@type": "Article", headline: g.title, url: `${SITE_URL}/guides/${g.slug}` })),
    },
  ];
  return (
    <main className="min-h-screen bg-[var(--bg-hero)] text-[var(--text-primary)]">
      {ld.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s).replace(/</g, "\\u003c") }} />
      ))}
      <header className="border-b border-[var(--border)] bg-white/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="font-[var(--font-cormorant)] text-2xl font-semibold">
            Our<span className="text-[var(--primary)]">Moment</span>
          </Link>
          <Link href="/#collection" className="text-sm font-semibold text-[var(--primary)]">View designs</Link>
        </div>
      </header>
      <section className="mx-auto max-w-5xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[var(--text-muted)]">
          <Link href="/" className="hover:text-[var(--primary)]">Home</Link> / <span className="text-[var(--text-mid)]">Guides</span>
        </nav>
        <h1 className="font-[var(--font-cormorant)] text-4xl font-medium leading-tight sm:text-6xl">
          Wedding invitation guides for India
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg sm:leading-8">
          Wording, WhatsApp etiquette, costs and checklists — everything couples ask before they send the invitation.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="block h-full rounded-2xl border border-[var(--border)] bg-white p-6 transition-colors hover:border-[var(--blush-mid)]"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--primary)]">{g.readMinutes} min read</span>
                <h2 className="mt-2 font-[var(--font-cormorant)] text-2xl leading-snug">{g.title}</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{g.teaser}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
