/**
 * Single source of truth for the business phone and WhatsApp numbers.
 * Change them here and the whole site follows.
 */
export const PHONE_E164 = "+917385893966"; // +91 73858 93966
export const PHONE_TEL = `tel:${PHONE_E164}`;
export const PHONE_DISPLAY = "+91 73858 93966";

/**
 * WhatsApp number: type the 10 digits between the quotes, e.g. "9876543210".
 * Stored as bare digits; "+91 91851 40660" is the same as "9185140660" below.
 *
 * While this is empty the WhatsApp buttons show only on localhost (they open
 * WhatsApp without a contact) and stay hidden on the live site.
 */
export const WHATSAPP_NUMBER: string = "9185140660";

const digits = WHATSAPP_NUMBER.replace(/\D/g, "");
const waNumber = digits.length === 10 ? `91${digits}` : digits;

export const WHATSAPP_ENABLED = waNumber !== "" || process.env.NODE_ENV !== "production";

export type WhatsAppOccasion =
  | "wedding"
  | "proposal"
  | "memories"
  | "video"
  | "general";

const bold = (s: string) => `*${s}*`;
const bullet = (s: string) => `✅ ${s}`;

/** Build the body of the pre-filled WhatsApp message for a given occasion. */
function messageBody({
  design,
  occasion,
}: {
  design?: string;
  occasion: WhatsAppOccasion;
}): string {
  const lines: string[] = [];

  if (occasion === "wedding") {
    lines.push("💍 Hi OurMoment,", "");
    if (design) {
      lines.push(`I loved the ${bold(design)} wedding invitation.`);
    } else {
      lines.push("I want a personalised wedding invitation website.");
    }
    lines.push(
      "",
      "I want my wedding to be memorable — unique for my guests and for me as a couple.",
      "Easy to share on WhatsApp and Instagram.",
      "",
      "Please share:",
      bullet("Details & pricing"),
      bullet("A free design preview"),
      bullet("How to personalise names, date and venue"),
      "",
      "I'd love to move forward. Thanks!",
    );
    return lines.join("\n");
  }

  if (occasion === "proposal") {
    lines.push("💫 Hi OurMoment,", "");
    lines.push("I want to make my proposal unforgettable.");
    lines.push(
      "",
      "One thoughtful link with my story, photos and the big question.",
      "",
      "Please share:",
      bullet("Proposal page options & pricing"),
      bullet("A free preview before I pay"),
      bullet("How to personalise my story"),
      "",
      "I'd love to move forward. Thanks!",
    );
    return lines.join("\n");
  }

  if (occasion === "memories") {
    lines.push("📸 Hi OurMoment,", "");
    lines.push("I want to make my wedding memories memorable.");
    lines.push(
      "",
      "A digital library of our wedding — and I'll collect photos from relatives, shown once I approve.",
      "",
      "Please share:",
      bullet("Wedding memories page & pricing"),
      bullet("Collect images from relatives, approve before showing"),
      bullet("A free preview before I pay"),
      "",
      "Let's turn our moments into a beautiful digital library. Thanks!",
    );
    return lines.join("\n");
  }

  if (occasion === "video") {
    lines.push("🎬 Hi OurMoment,", "");
    lines.push("I want a wedding invitation video for WhatsApp and Instagram.");
    lines.push(
      "",
      "Make our wedding memorable — one lovely video to press play and share.",
      "",
      "Please share:",
      bullet("Video options & pricing"),
      bullet("A free preview before I pay"),
      "",
      "Let's make our wedding unforgettable. Thanks!",
    );
    return lines.join("\n");
  }

  /* general */
  lines.push("👋 Hi OurMoment,", "");
  lines.push("I want a personalised wedding invitation website.");
  lines.push(
    "",
    "Please share:",
    bullet("Design options & pricing"),
    bullet("A free preview before I pay"),
    bullet("How to personalise names, date and venue"),
    "",
    "I'd love to move forward. Thanks!",
  );
  return lines.join("\n");
}

/**
 * Chat link with a nicely designed, ready-typed WhatsApp message.
 *
 * WhatsApp renders *bold*, _italic_ and line breaks, so the message is laid out
 * like a real inquiry instead of a single plain line. When a design name is
 * given it is bolded and named so the team knows exactly which template the
 * visitor is asking about. Pass the occasion so the message fits what the
 * visitor is buying (wedding, proposal, memories, video or a general enquiry).
 */
export function whatsappLink({
  design,
  occasion = "general",
}: {
  design?: string;
  occasion?: WhatsAppOccasion;
} = {}): string {
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(
    messageBody({ design, occasion }),
  )}`;
}
