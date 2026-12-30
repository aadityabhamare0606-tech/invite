import type { ReactNode } from "react";
import { WHATSAPP_ENABLED, type WhatsAppOccasion, whatsappLink } from "@/lib/contact";

interface Props {
  /** Design name to put in the ready-typed message. */
  design?: string;
  /** Occasion the message is written for (wedding, proposal, memories, video, general). */
  occasion?: WhatsAppOccasion;
  className?: string;
  iconClassName?: string;
  children?: ReactNode;
}

/**
 * Green "chat with us" button used beside the Call buttons.
 * Renders nothing on the live site until a number is set in lib/contact.ts.
 */
export default function WhatsAppButton({
  design,
  occasion = "general",
  className = "",
  iconClassName = "h-4 w-4",
  children = "WhatsApp",
}: Props) {
  if (!WHATSAPP_ENABLED) return null;
  return (
    <a
      href={whatsappLink({ design, occasion })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={design ? `Chat on WhatsApp about ${design}` : "Chat with OurMoment on WhatsApp"}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold text-white transition-all hover:brightness-110 active:scale-[0.98] ${className}`}
      style={{ background: "#0f7a4d", boxShadow: "0 4px 14px rgba(15,122,77,0.28)" }}
    >
      <svg className={`${iconClassName} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5z" />
        <path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" />
      </svg>
      {children}
    </a>
  );
}
