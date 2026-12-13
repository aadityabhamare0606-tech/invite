import Link from "next/link";
import { PHONE_TEL, PHONE_DISPLAY } from "@/lib/contact";

const CITY_LINKS = [
  ["Mumbai", "/wedding-invitation-website-mumbai"],
  ["Pune", "/wedding-invitation-website-pune"],
  ["Delhi", "/wedding-invitation-website-delhi"],
  ["Bangalore", "/wedding-invitation-website-bangalore"],
] as const;

/* Plain data (not imported from lib/seo) so the homepage bundle stays small. */
const LANGUAGE_LINKS = [
  ["Hindi", "/hindi-wedding-invitation-website"],
  ["Marathi", "/marathi-wedding-invitation-website"],
  ["Gujarati", "/gujarati-wedding-invitation-website"],
  ["Punjabi", "/punjabi-wedding-invitation-website"],
  ["Tamil", "/tamil-wedding-invitation-website"],
  ["Telugu", "/telugu-wedding-invitation-website"],
  ["Bengali", "/bengali-wedding-invitation-website"],
  ["Kannada", "/kannada-wedding-invitation-website"],
  ["Malayalam", "/malayalam-wedding-invitation-website"],
  ["Sikh", "/sikh-wedding-invitation-website"],
  ["Muslim (Nikah)", "/muslim-nikah-invitation-website"],
  ["Christian", "/christian-wedding-invitation-website-india"],
] as const;

const MORE_CITY_LINKS = [
  ["Hyderabad", "/hyderabad-wedding-invitation-website"],
  ["Chennai", "/chennai-wedding-invitation-website"],
  ["Kolkata", "/kolkata-wedding-invitation-website"],
  ["Ahmedabad", "/ahmedabad-wedding-invitation-website"],
  ["Jaipur", "/jaipur-wedding-invitation-website"],
  ["Udaipur", "/udaipur-wedding-invitation-website"],
  ["Lucknow", "/lucknow-wedding-invitation-website"],
  ["Chandigarh", "/chandigarh-wedding-invitation-website"],
  ["Indore", "/indore-wedding-invitation-website"],
  ["Nagpur", "/nagpur-wedding-invitation-website"],
] as const;

const FORMAT_LINKS = [
  ["Wedding card online", "/wedding-card-online-india"],
  ["E-invite for wedding", "/e-invite-wedding-india"],
  ["NRI wedding website", "/nri-wedding-invitation-website"],
  ["Wedding website maker", "/wedding-website-builder-india"],
  ["Engagement invitation", "/engagement-invitation-website-india"],
  ["Reception invitation", "/reception-invitation-website-india"],
  ["Invitation video", "/animated-wedding-invitation-video"],
  ["Guides & wording", "/guides"],
] as const;
export default function Footer() {
  return (
    <footer id="footer" className="py-16"
      style={{ background: "var(--bg-surface)", borderTop: "1px solid var(--border)" }}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* ── Brand ── */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full"
                style={{ background: "var(--gradient-rose)", boxShadow: "0 3px 14px rgba(194,24,91,0.28)" }}>
                <span className="text-white text-lg animate-heart">♥</span>
              </div>
              <div className="flex flex-col leading-none">
                <span style={{ fontFamily: "var(--font-cormorant)", fontSize: 20, color: "var(--text-primary)", fontWeight: 600, letterSpacing: "0.02em" }}>
                  Our<span style={{ color: "var(--primary)" }}>Moment</span>
                </span>
                <span style={{ fontSize: 8, fontWeight: 700, letterSpacing: "0.36em", textTransform: "uppercase" as const, color: "var(--text-muted)", marginTop: 1 }}>
                  Wedding Invitations
                </span>
              </div>
            </div>
            <p className="mb-6 max-w-xs text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Personalised wedding invitation websites for ₹1,299 — made for sharing on WhatsApp.
            </p>
            <a href={PHONE_TEL}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: "var(--primary)", boxShadow: "0 3px 14px rgba(194,24,91,0.22)" }}>
              <svg className="h-4 w-4 fill-white" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/>
              </svg>
              Call us: {PHONE_DISPLAY}
            </a>
          </div>

          {/* ── Quick links ── */}
          <div>
            <h3 className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: "var(--primary)" }}>
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm" style={{ color: "var(--text-secondary)" }}>
              {([["#collection","All Designs"],["#how-it-works","How It Works"],["#faq","FAQ"]] as [string,string][]).map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="hover:text-[var(--primary)] transition-colors inline-flex items-center gap-2">
                    <span style={{ color: "var(--blush-deep)", fontSize: 8 }}>♥</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <h3 className="mb-5 mt-8 text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: "var(--primary)" }}>
              Wedding Websites by City
            </h3>
            <ul className="space-y-3 text-sm" style={{ color: "var(--text-secondary)" }}>
              {CITY_LINKS.map(([city, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-[var(--primary)] transition-colors">
                    Wedding invitation website {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Occasions ── */}
          <div>
            <h3 className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: "var(--primary)" }}>
              Occasions
            </h3>
            <ul className="space-y-3 text-sm" style={{ color: "var(--text-secondary)" }}>
              {([
                ["💍", "Wedding Websites", "/wedding-invitation-website-india"],
                ["🎬", "Wedding Videos", "/wedding-invitation-video-india"],
                ["✨", "Wedding Invite Cost", "/wedding-invitation-cost-india"],
                ["🌐", "Digital Invitations", "/digital-wedding-invitation-india"],
                ["💬", "WhatsApp Invites", "/whatsapp-wedding-invitation"],
                ["📝", "RSVP Websites", "/wedding-website-with-rsvp-india"],
                ["🌸", "Mehendi & Sangeet", "/mehendi-haldi-sangeet-invitation"],
                ["🏝️", "Destination Weddings", "/destination-wedding-invitation-website"],
                ["💌", "Proposal Pages", "/proposals"],
                ["🌱", "Family Moments", "/memories/family-moments"],
                ["🪔", "Hindi Invitations", "/hindi-wedding-invitation-website"],
                ["🌾", "Marathi Invitations", "/marathi-wedding-invitation-website"],
                ["🗂️", "Memories & Archives", "/memories"],
              ] as [string, string, string][]).map(([icon, t, href]) => (
                <li key={t}>
                  <Link href={href} className="hover:text-[var(--primary)] transition-colors inline-flex items-center gap-2">
                    <span aria-hidden="true">{icon}</span>{t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>


        {/* ── Popular searches (internal links to every landing page) ── */}
        <nav aria-label="Popular wedding invitation pages" className="mt-12 border-t pt-8" style={{ borderColor: "var(--border)" }}>
          <h3 className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: "var(--primary)" }}>
            Wedding invitation websites by language &amp; community
          </h3>
          <ul className="flex flex-wrap gap-2 text-[13px]">
            {LANGUAGE_LINKS.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="inline-block rounded-full border bg-white px-3.5 py-2 transition-colors hover:text-[var(--primary)]" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
                  {label} wedding invitation
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mb-4 mt-8 text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: "var(--primary)" }}>
            More cities
          </h3>
          <ul className="flex flex-wrap gap-2 text-[13px]">
            {MORE_CITY_LINKS.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="inline-block rounded-full border bg-white px-3.5 py-2 transition-colors hover:text-[var(--primary)]" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mb-4 mt-8 text-[10px] font-bold uppercase tracking-[0.3em]" style={{ color: "var(--primary)" }}>
            More ways to invite
          </h3>
          <ul className="flex flex-wrap gap-2 text-[13px]">
            {FORMAT_LINKS.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="inline-block rounded-full border bg-white px-3.5 py-2 transition-colors hover:text-[var(--primary)]" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Bottom bar ── */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t pt-8 sm:flex-row"
          style={{ borderColor: "var(--border)" }}>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} OurMoment. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
            Made with <span className="animate-heart text-sm" style={{ color: "var(--primary)" }}>♥</span> for every love story
          </div>
        </div>
      </div>
    </footer>
  );
}
