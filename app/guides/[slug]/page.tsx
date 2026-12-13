import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FaqList from "@/components/FaqList";
import CtaBanner from "@/components/CtaBanner";
import { guides, guideMap } from "@/lib/guides";
import { SITE_URL, getIntentPage } from "@/lib/seo";
import { OG_IMAGE } from "@/lib/site";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = guideMap[slug];
  if (!g) return { title: "Guide not found", robots: { index: false, follow: true } };
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guides/${slug}` },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url: `/guides/${slug}`,
      siteName: "OurMoment",
      title: `${g.title} · OurMoment`,
      description: g.description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: g.title }],
      modifiedTime: g.updated,
    },
    twitter: { card: "summary_large_image", title: g.title, description: g.description, images: [OG_IMAGE] },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = guideMap[slug];
  if (!g) notFound();

  const related = g.related.map((s) => getIntentPage(s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const others = guides.filter((x) => x.slug !== slug).slice(0, 3);

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      inLanguage: "en-IN",
      datePublished: g.updated,
      dateModified: g.updated,
      mainEntityOfPage: `${SITE_URL}/guides/${slug}`,
      image: `${SITE_URL}${OG_IMAGE}`,
      author: { "@type": "Organization", name: "OurMoment", url: SITE_URL },
      publisher: { "@type": "Organization", name: "OurMoment", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "OurMoment", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
        { "@type": "ListItem", position: 3, name: g.title, item: `${SITE_URL}/guides/${slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--bg-hero)] text-[var(--text-primary)]">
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

      <article className="mx-auto max-w-3xl px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[var(--text-muted)]">
          <Link href="/" className="hover:text-[var(--primary)]">Home</Link> /{" "}
          <Link href="/guides" className="hover:text-[var(--primary)]">Guides</Link>
        </nav>
        <h1 className="font-[var(--font-cormorant)] text-4xl font-medium leading-[1.08] sm:text-5xl">{g.title}</h1>
        <p className="mt-3 text-xs text-[var(--text-muted)]">
          Updated {new Date(g.updated).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {g.readMinutes} min read
        </p>
        <p className="mt-6 text-lg leading-8 text-[var(--text-secondary)]">{g.intro}</p>

        {g.sections.map((s) => (
          <section key={s.h} className="mt-10">
            <h2 className="font-[var(--font-cormorant)] text-3xl leading-tight">{s.h}</h2>
            {s.p?.map((para) => (
              <p key={para.slice(0, 40)} className="mt-4 text-base leading-8 text-[var(--text-secondary)]">{para}</p>
            ))}
            {s.list &&
              (s.ordered ? (
                <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-7 text-[var(--text-secondary)]">
                  {s.list.map((li) => <li key={li}>{li}</li>)}
                </ol>
              ) : (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7 text-[var(--text-secondary)]">
                  {s.list.map((li) => <li key={li}>{li}</li>)}
                </ul>
              ))}
          </section>
        ))}

        <section className="mt-12">
          <h2 className="mb-6 font-[var(--font-cormorant)] text-3xl">Frequently asked questions</h2>
          <FaqList items={g.faqs} />
        </section>

        {related.length > 0 && (
          <section className="mt-12 rounded-2xl border border-[var(--border)] bg-white p-6">
            <h2 className="font-[var(--font-cormorant)] text-2xl">Ready to make yours?</h2>
            <ul className="mt-3 space-y-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/${r.slug}`} className="font-semibold text-[var(--primary)]">{r.title}</Link>
                  <span className="text-sm text-[var(--text-muted)]"> — {r.price}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-10">
          <h2 className="font-[var(--font-cormorant)] text-2xl">More guides</h2>
          <ul className="mt-3 space-y-2">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/guides/${o.slug}`} className="text-[var(--text-mid)] hover:text-[var(--primary)]">{o.title}</Link></li>
            ))}
          </ul>
        </section>
      </article>

      <CtaBanner
        eyebrow="Let's build yours"
        title="Your names, your date — on a beautiful invite today"
        subtitle="Tell us your details on a quick call and we'll share a free preview before you decide anything."
        buttonLabel="Call to personalise"
        secondaryHref="/#collection"
        secondaryLabel="Browse designs"
      />
    </main>
  );
}
