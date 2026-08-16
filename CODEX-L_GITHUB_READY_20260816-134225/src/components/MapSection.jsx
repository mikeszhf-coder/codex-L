import { ArrowRight, EnvelopeSimple, MapPin, WhatsappLogo } from "@phosphor-icons/react";
import { siteConfig } from "../config/siteConfig";

const defaultCopy = {
  kicker: "Factory Location",
  title: ["Connect With Our", "Watchmaking Team."],
  intro: "Our team supports international OEM, ODM and private-label watch projects from Shenzhen, China.",
  contact: "Contact Us",
  mapTitle: "Shenzhen Forever Time location in Shenzhen",
};

export function MapSection({ compact = false, copy = defaultCopy }) {
  return (
    <section className={`location-section ${compact ? "location-section--compact" : ""}`} id="location">
      <div className="shell location-grid">
        <div className="location-copy">
          <p className="kicker">{copy.kicker}</p>
          <h2>{copy.title[0]}<br />{copy.title[1]}</h2>
          <p>{copy.intro}</p>
          <p className="location-address"><MapPin size={19} /> {siteConfig.address}</p>
          <div className="location-links">
            <a href={`mailto:${siteConfig.email}`}><EnvelopeSimple size={18} /> {siteConfig.email}</a>
            <a href={siteConfig.whatsapp.href} target="_blank" rel="noreferrer"><WhatsappLogo size={18} /> WhatsApp {siteConfig.whatsapp.display}</a>
          </div>
          <a className="button button--primary" href="/contact">{copy.contact} <ArrowRight size={16} /></a>
        </div>
        <div className="location-map">
          <iframe
            src={siteConfig.mapEmbedUrl}
            title={copy.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
