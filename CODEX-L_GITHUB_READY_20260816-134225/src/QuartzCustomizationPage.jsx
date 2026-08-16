import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, CaretDown, EnvelopeSimple, WhatsappLogo } from "@phosphor-icons/react";
import { SeoHead } from "./components/SeoHead";
import { absoluteUrl, siteConfig } from "./config/siteConfig";
import "./quartz-product.css";

const inquiryPath = "/contact?product=quartz-watches";
const blueprintItems = [
  ["01", "Dial Identity", "Color, texture, surface treatment and applied details developed around your visual language."],
  ["02", "Indexes & Hands", "Shapes, finishes and proportions composed to support a distinctive, readable dial."],
  ["03", "Case & Finishing", "Case direction and finishing choices aligned with your collection and target market."],
  ["04", "Strap & Bracelet", "Material, color and construction options selected as part of the complete product direction."],
  ["05", "Caseback Branding", "Artwork, engraving and presentation opportunities considered with the selected structure."],
  ["06", "Packaging System", "Boxes, inserts and brand materials coordinated into one coherent unboxing experience."],
];
const depthLevels = [
  ["01", "Brand Application", "Apply your logo, dial artwork, color direction and packaging identity to a focused brand brief."],
  ["02", "Visual Customization", "Coordinate dial, hands, indexes, case finish and strap as one intentional design language."],
  ["03", "Structural Selection", "Evaluate compatible components, construction directions and material choices for the project."],
  ["04", "Complete Brand System", "Develop a connected watch and packaging direction from first impression through final presentation."],
];
const craftChapters = [
  ["01", "Movement Selection & Compatibility", "We evaluate the quartz platform alongside your intended construction and design direction, then confirm a compatible approach through project review and sampling.", "/assets/hero-watchmaking.png"],
  ["02", "Dial and Surface Finishing", "Dial treatments, applied elements and finishing choices are reviewed together so color, depth and legibility support the character of your brand.", "/assets/factory-development.png"],
  ["03", "Controlled Assembly", "Assembly brings the selected parts into a complete watch with focused attention to alignment, cleanliness and visual consistency.", "/assets/factory-assembly.png"],
  ["04", "Inspection and Final Presentation", "The finished watch is reviewed against the confirmed project requirements before it is paired with its agreed packaging and presentation system.", "/assets/factory-inspection.png"],
];
const projectStages = [
  ["01", "Brand Brief", "Share your market, audience, references and intended brand expression."],
  ["02", "Design Direction", "Translate the brief into a coordinated watch and material direction."],
  ["03", "Sampling", "Review the proposed appearance, construction and selected details."],
  ["04", "Production Coordination", "Align approved requirements and manage the agreed production path."],
  ["05", "Inspection & Delivery", "Review the completed project and coordinate its final presentation."],
];
const matrixItems = [
  ["Dial", "Colors, textures, finishes and applied details"], ["Logo", "Placement and application direction"],
  ["Indexes", "Profiles, scale and finishing"], ["Hands", "Style, proportion and finish"],
  ["Case", "Form, material direction and surface treatment"], ["Crown", "Shape, finish and branding opportunities"],
  ["Caseback", "Artwork and finishing direction"], ["Strap", "Materials, colors and stitching direction"],
  ["Bracelet", "Link and clasp direction"], ["Packaging", "Box, insert and supporting brand materials"],
];
const faqItems = [
  ["Do you support private-label quartz watch projects?", "Yes. We support private-label, OEM and ODM development, with the final scope shaped around your brand brief and selected project direction."],
  ["Can we develop a sample before production?", "Sampling can be included so your team can review the proposed design, materials and workmanship before the next project stage is confirmed."],
  ["What brand materials can we provide?", "You can share logo files, brand guidelines, reference products, mood boards, packaging direction and target-market context. We will help organize them into a practical development brief."],
  ["How are movement, materials and quality requirements confirmed?", "They are reviewed together during project evaluation and then validated through the agreed development, sampling and inspection process."],
  ["Can the packaging system be customized too?", "Yes. Packaging can be considered as part of the overall brand system, including the box, insert and supporting brand materials."],
  ["What is the MOQ for a custom quartz watch?", "MOQ is confirmed according to design complexity, selected materials and the overall project solution. Share your brief for a project-specific assessment."],
];

export function QuartzCustomizationPage({ Header, Footer }) {
  const [activeFaq, setActiveFaq] = useState(0);
  useEffect(() => {
    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.id = "quartz-product-schema";
    schema.text = JSON.stringify({ "@context": "https://schema.org", "@graph": [
      { "@type": "Product", name: "Custom Quartz Watches", description: "Brand-led quartz watch development for OEM, ODM and private-label projects, from design direction and sampling to production coordination.", image: [absoluteUrl("/assets/watch-collections.png"), absoluteUrl("/assets/customization-components.png")], brand: { "@type": "Brand", name: siteConfig.brandName }, manufacturer: { "@type": "Organization", name: siteConfig.companyName } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Watch Collections", item: absoluteUrl("/#products") },
        { "@type": "ListItem", position: 3, name: "Custom Quartz Watches", item: absoluteUrl("/products/quartz-watch/") },
      ] },
    ] });
    document.head.appendChild(schema);
    return () => schema.remove();
  }, []);

  return <>
    <SeoHead title="Custom Quartz Watch Manufacturer | OEM & Private Label" description="Develop custom quartz watches for your brand with OEM, ODM and private-label support. Explore design customization, sampling, production coordination and packaging options." canonicalPath="/products/quartz-watch/" />
    <Header />
    <main className="quartz-page">
      <section className="quartz-hero">
        <div className="quartz-hero__copy">
          <h1>Custom Quartz Watches,<br />Built Around Your Brand</h1>
          <p>Brand-led customization built on a reliable quartz platform, with collaborative support from the first design direction through production coordination.</p>
          <div className="quartz-hero__actions"><a className="quartz-link quartz-link--primary" href={inquiryPath}>Start Your Quartz Project <ArrowRight size={17} /></a><a className="quartz-link quartz-link--outline" href="#quartz-customization">Explore Customization <ArrowDown size={17} /></a></div>
          <ul className="quartz-hero__principles"><li>Brand Identity</li><li>Flexible Design Direction</li><li>Project-Based Development</li></ul>
        </div>
        <div className="quartz-hero__visual"><div className="quartz-watch-crop"><img src="/assets/watch-collections.png" alt="Blue dial quartz watch prepared as a customizable brand platform" fetchPriority="high" /></div><span>Quartz customization platform</span></div>
      </section>

      <section className="quartz-blueprint" id="quartz-customization">
        <div className="quartz-shell quartz-blueprint__heading"><h2>Every Visual Touchpoint<br />Can Carry Your Identity.</h2><p>We treat the watch as a connected brand system—balancing the dial, exterior details and final presentation instead of customizing each part in isolation.</p></div>
        <div className="quartz-shell quartz-blueprint__layout">
          <figure className="quartz-blueprint__media"><img src="/assets/customization-components.png" alt="Watch components arranged for custom product development" loading="lazy" /><figcaption>Customization Blueprint</figcaption></figure>
          <div className="quartz-blueprint__list">{blueprintItems.map(([number, title, copy]) => <article key={title}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
        </div>
      </section>

      <section className="quartz-depth">
        <div className="quartz-shell quartz-depth__intro"><h2>Choose the Depth<br />That Fits the Project.</h2><p>Customization can begin with focused brand application or expand into a connected watch and packaging direction.</p></div>
        <div className="quartz-shell quartz-depth__levels">{depthLevels.map(([number, title, copy]) => <article key={title}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        <p className="quartz-shell quartz-depth__note">Final feasibility, material choices, structures and performance targets are confirmed through project evaluation, sampling and material selection.</p>
      </section>

      <section className="quartz-craft">
        <div className="quartz-shell quartz-craft__heading"><h2>Quartz Craft,<br />Told in Chapters.</h2><p>A considered process connects technical compatibility with the visual discipline your brand expects.</p></div>
        <div className="quartz-shell quartz-craft__chapters">{craftChapters.map(([number, title, copy, image], index) => <article className={`quartz-craft__chapter ${index % 2 ? "quartz-craft__chapter--reverse" : ""}`} key={number}><div className="quartz-craft__image"><img src={image} alt={`${title} in the watch development process`} loading="lazy" /></div><div className="quartz-craft__copy"><span>{number}</span><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
      </section>

      <section className="quartz-journey">
        <div className="quartz-shell quartz-journey__heading"><h2>From Brief to Collection</h2><p>One collaborative path keeps brand intent and project decisions connected.</p></div>
        <div className="quartz-shell quartz-journey__steps">{projectStages.map(([number, title, copy]) => <article key={title}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>

      <section className="quartz-matrix">
        <div className="quartz-shell quartz-matrix__layout"><div className="quartz-matrix__heading"><h2>A Flexible Framework<br />Built Around Your Brand.</h2><p>Use these touchpoints to define a clear design brief. The final combination is developed as one project rather than a fixed menu of specifications.</p></div><div className="quartz-matrix__list">{matrixItems.map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div>
        <p className="quartz-shell quartz-matrix__note">All materials, structures, performance targets and final specifications are confirmed according to the individual project.</p>
      </section>

      <section className="quartz-faq"><div className="quartz-shell quartz-faq__layout">
        <div className="quartz-faq__heading"><h2>Buyer Questions,<br />Clearly Answered.</h2><p>Practical guidance for brands, importers and sourcing teams planning a custom quartz collection.</p></div>
        <div className="quartz-faq__list">{faqItems.map(([question, answer], index) => <article key={question}><button onClick={() => setActiveFaq(activeFaq === index ? -1 : index)} aria-expanded={activeFaq === index}><span>{String(index + 1).padStart(2, "0")}</span><strong>{question}</strong><CaretDown size={18} className={activeFaq === index ? "quartz-rotated" : ""} /></button><div className={activeFaq === index ? "quartz-faq__answer quartz-faq__answer--open" : "quartz-faq__answer"}><p>{answer}</p></div></article>)}</div>
      </div></section>

      <section className="quartz-conversion"><div className="quartz-shell quartz-conversion__layout">
        <h2>Let’s Build Quartz Watches<br />That Represent Your Brand.</h2>
        <div className="quartz-conversion__action"><p>Share your brand brief and intended direction. Our team will review the project and help shape a practical next step.</p><a className="quartz-link quartz-link--light" href={inquiryPath}>Start Your Quartz Project <ArrowRight size={17} /></a></div>
        <div className="quartz-conversion__contact"><a href={siteConfig.whatsapp.href} target="_blank" rel="noreferrer"><WhatsappLogo size={20} /> WhatsApp</a><a href={`mailto:${siteConfig.email}`}><EnvelopeSimple size={20} /> {siteConfig.email}</a></div>
      </div></section>
    </main>
    <Footer />
    <a className="quartz-mobile-cta" href={inquiryPath}>Start Quartz Project <ArrowRight size={16} /></a>
  </>;
}
