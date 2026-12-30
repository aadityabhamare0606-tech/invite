import Link from "next/link";

/**
 * Crawlable copy for the homepage. The page is mostly design cards, so this
 * short section tells search engines (and first-time visitors) what the
 * product is, who it is for and where to read more.
 */
export default function HomeSeoCopy() {
  return (
    <section className="px-5 py-14 sm:px-8 sm:py-20" style={{ background: "var(--bg-base)" }}>
      <div className="mx-auto max-w-3xl">
        <h2 className="font-[var(--font-cormorant)] text-3xl leading-tight sm:text-4xl" style={{ color: "var(--text-primary)" }}>
          What is a wedding invitation website?
        </h2>
        <div className="mt-5 space-y-4 text-base leading-8" style={{ color: "var(--text-secondary)" }}>
          <p>
            A wedding invitation website is a personalised web page for your wedding — your names, every function from
            Mehendi to Reception, venue maps, photos and RSVP — shared as one link on WhatsApp. It is the{" "}
            <Link href="/digital-wedding-invitation-india" className="font-semibold text-[var(--primary)]">digital wedding invitation</Link>{" "}
            that guests can open on any phone, and that you can correct after you send it.
          </p>
          <p>
            Every design is ₹1,299 with personalisation included, and you see a free preview before you pay. We build
            it for you in 2–3 working days — in English, Hindi, Marathi, Gujarati, Punjabi, Tamil, Telugu, Bengali and
            more. See{" "}
            <Link href="/wedding-invitation-cost-india" className="font-semibold text-[var(--primary)]">what a wedding invitation costs in India</Link>,{" "}
            <Link href="/whatsapp-wedding-invitation" className="font-semibold text-[var(--primary)]">how WhatsApp invitations work</Link>, or read our{" "}
            <Link href="/guides" className="font-semibold text-[var(--primary)]">wedding invitation guides</Link>.
          </p>

          <p className="mt-4">
            Your wedding is one day — the invitation is what makes it memorable for your guests and for you as a
            couple. Every design is built to look beautiful on a phone, so it travels easily on WhatsApp and looks
            great shared on Instagram. One link, every function, and a memory that lasts.
          </p>
        </div>
      </div>
    </section>
  );
}
