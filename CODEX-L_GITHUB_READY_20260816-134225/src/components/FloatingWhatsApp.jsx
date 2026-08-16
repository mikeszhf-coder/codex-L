import { WhatsappLogo } from "@phosphor-icons/react";

const WHATSAPP_URL =
  "https://wa.me/8613352926879?text=Hello%2C%20I%20am%20interested%20in%20your%20products.%20Please%20send%20me%20more%20details.";

export function FloatingWhatsApp({ avoidMobileCta = false }) {
  return (
    <a
      className={`floating-whatsapp${avoidMobileCta ? " floating-whatsapp--above-cta" : ""}`}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Forever Time on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <WhatsappLogo size={31} weight="fill" aria-hidden="true" />
    </a>
  );
}
