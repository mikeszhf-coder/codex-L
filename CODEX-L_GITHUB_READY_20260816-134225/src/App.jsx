import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CaretDown,
  Cube,
  EnvelopeSimple,
  GlobeHemisphereWest,
  List,
  MapPin,
  Package,
  PenNib,
  ShieldCheck,
  Watch,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import { InquiryPage } from "./InquiryPage";
import { QuartzCustomizationPage } from "./QuartzCustomizationPage";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { MapSection } from "./components/MapSection";
import { SeoHead } from "./components/SeoHead";
import { siteConfig } from "./config/siteConfig";
import { getHomeContent, getLocaleFromPath, getLocalePath, homeAlternates, localeOptions } from "./i18n/homeContent";

const proofIcons = [Watch, PenNib, GlobeHemisphereWest, ShieldCheck];
const collectionLinks = [
  { href: "/products/quartz-watch/", crop: "quartz" },
  { href: "/contact?product=mechanical-watches", crop: "mechanical" },
];
const processImages = ["/assets/factory-development.png", "/assets/factory-assembly.png", "/assets/factory-inspection.png"];
const megaCollectionIcons = [Watch, Cube, ShieldCheck];
const megaCollectionHrefs = ["#products", "#products", "/products/stainless-steel-watch/"];
const megaManufacturingIcons = [PenNib, Package, GlobeHemisphereWest];
const megaManufacturingHrefs = ["#oem-odm", "#oem-odm", "#process"];
const megaCompanyHrefs = ["#process", "#factory", "#about", "#insights"];

function Multiline({ lines }) {
  return lines.map((line, index) => <span key={line}>{index > 0 ? <br /> : null}{line}</span>);
}

function Logo({ inverse = false, locale = "en" }) {
  const copy = getHomeContent(locale).header;
  return (
    <a className={`brand ${inverse ? "brand--inverse" : ""}`} href={`${getLocalePath(locale)}#top`} aria-label={copy.brandHome}>
      <img src="/assets/forever-time-logo.png" alt="Forever Time" />
    </a>
  );
}

function LanguageSwitcher({ locale, mobile = false }) {
  const [open, setOpen] = useState(false);
  const switcherRef = useRef(null);
  const copy = getHomeContent(locale).header;
  const current = localeOptions.find((option) => option.locale === locale) || localeOptions[0];
  const menuId = `language-menu-${mobile ? "mobile" : "desktop"}`;

  const openOnDesktop = () => {
    if (!mobile) setOpen(true);
  };

  const closeOnDesktop = () => {
    if (!mobile) setOpen(false);
  };

  const closeWhenFocusLeaves = (event) => {
    if (!mobile && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  };

  useEffect(() => {
    if (!open) return undefined;
    const closeOnOutside = (event) => {
      if (!switcherRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        switcherRef.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <div
      className={`language-switcher ${mobile ? "language-switcher--mobile" : "language-switcher--desktop"}`}
      ref={switcherRef}
      onMouseEnter={openOnDesktop}
      onMouseLeave={closeOnDesktop}
      onFocus={openOnDesktop}
      onBlur={closeWhenFocusLeaves}
    >
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-haspopup="menu" aria-controls={menuId} aria-label={`${copy.language}: ${current.label}`}>
        <GlobeHemisphereWest size={17} /><span>{current.shortLabel}</span><CaretDown size={12} className={open ? "rotated" : ""} />
      </button>
      <div className={open ? "language-menu is-open" : "language-menu"} id={menuId} role="menu" aria-label={copy.language}>
        {localeOptions.map((option) => <a key={option.locale} href={option.path} role="menuitem" lang={option.htmlLang} aria-current={option.locale === locale ? "page" : undefined}><span>{option.label}</span><small>{option.shortLabel}</small></a>)}
      </div>
    </div>
  );
}

function AppHeader({ locale = getLocaleFromPath(window.location.pathname) }) {
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaCloseTimer = useRef(null);
  const copy = getHomeContent(locale).header;
  const isContact = window.location.pathname.startsWith("/contact");
  const home = getLocalePath(locale);
  const projectHref = isContact ? "#contact-form" : "/contact";

  const cancelMegaClose = () => {
    if (megaCloseTimer.current !== null) {
      window.clearTimeout(megaCloseTimer.current);
      megaCloseTimer.current = null;
    }
  };

  const scheduleMegaClose = () => {
    cancelMegaClose();
    megaCloseTimer.current = window.setTimeout(() => {
      setMegaOpen(false);
      megaCloseTimer.current = null;
    }, 200);
  };

  const close = () => {
    cancelMegaClose();
    setOpen(false);
    setMegaOpen(false);
  };

  useEffect(() => () => cancelMegaClose(), []);

  return (
    <header className="site-header" onMouseEnter={cancelMegaClose} onMouseLeave={scheduleMegaClose}>
      <div className="shell header-inner">
        <Logo locale={locale} />
        <button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-label={copy.toggleNavigation} aria-expanded={open}>
          {open ? <X size={24} /> : <List size={24} />}
        </button>
        <nav className={open ? "main-nav is-open" : "main-nav"} aria-label={copy.primaryNavigation}>
          <a href={home} onClick={close}>{copy.home}</a>
          <a href={`${home}#products`} onMouseEnter={() => setMegaOpen(true)} onFocus={() => setMegaOpen(true)} onClick={close}>{copy.products} <CaretDown size={13} weight="bold" /></a>
          <a href={`${home}#oem-odm`} onClick={close}>{copy.oem}</a>
          <a href={`${home}#about`} onClick={close}>{copy.about}</a>
          <LanguageSwitcher locale={locale} mobile />
          <a className="nav-mobile-cta" href={projectHref} onClick={close}>{copy.contact}</a>
        </nav>
        <div className="header-actions"><LanguageSwitcher locale={locale} /><a className="button button--outline nav-cta" href={projectHref} onClick={close}>{copy.contact}</a></div>
      </div>
      <div className={megaOpen ? "mega-menu is-open" : "mega-menu"} aria-hidden={!megaOpen} onMouseEnter={cancelMegaClose}>
        <div className="mega-feature">
          <img src="/assets/hero-watchmaking.png" alt="" />
          <div className="mega-feature-copy">
            <span>{copy.megaFeatureLabel}</span>
            <h2>{copy.megaFeatureTitle}</h2>
            <a href="/contact" onClick={close}>{copy.startProject} <ArrowRight size={16} /></a>
          </div>
        </div>
        <div className="mega-column">
          <p className="mega-label">{copy.watchCollections}</p>
          {copy.collections.map(([title, detail], index) => {
            const Icon = megaCollectionIcons[index];
            const href = megaCollectionHrefs[index].startsWith("#") ? `${home}${megaCollectionHrefs[index]}` : megaCollectionHrefs[index];
            return <a href={href} onClick={close} key={title}><Icon size={20} /><span><strong>{title}</strong><small>{detail}</small></span></a>;
          })}
        </div>
        <div className="mega-column">
          <p className="mega-label">{copy.customManufacturing}</p>
          {copy.manufacturing.map(([title, detail], index) => {
            const Icon = megaManufacturingIcons[index];
            return <a href={`${home}${megaManufacturingHrefs[index]}`} onClick={close} key={title}><Icon size={20} /><span><strong>{title}</strong><small>{detail}</small></span></a>;
          })}
        </div>
        <div className="mega-links">
          <p className="mega-label">{copy.company}</p>
          {copy.companyLinks.map((label, index) => <a href={`${home}${megaCompanyHrefs[index]}`} onClick={close} key={label}>{label} <ArrowRight size={14} /></a>)}
        </div>
      </div>
    </header>
  );
}

function Hero({ copy, home }) {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1><Multiline lines={copy.title} /></h1>
        <span className="short-rule" />
        <p className="hero-intro"><Multiline lines={copy.intro} /></p>
        <div className="hero-actions">
          <a className="button button--primary" href="/contact">{copy.primary}</a>
          <a className="button button--outline" href={`${home}#products`}>{copy.secondary}</a>
        </div>
      </div>
      <div className="hero-media">
        <img src="/assets/hero-watchmaking.png" alt={copy.imageAlt} fetchPriority="high" />
      </div>
    </section>
  );
}

function ProofBar({ copy }) {
  return (
    <section className="proof-bar" aria-label="Manufacturing capabilities">
      <div className="shell proof-grid">
        {copy.map((title, index) => {
          const Icon = proofIcons[index];
          return (
          <div className="proof-item" key={title}><Icon size={24} weight="light" /><span>{title}</span></div>
          );
        })}
      </div>
    </section>
  );
}

function Collections({ copy }) {
  return (
    <section className="collections section" id="products">
      <div className="shell collections-grid">
        <div className="section-lead">
          <p className="kicker">{copy.kicker}</p>
          <h2><Multiline lines={copy.title} /></h2>
          <p>{copy.intro}</p>
          <a className="text-link" href="/contact">{copy.quote} <ArrowRight size={17} /></a>
        </div>
        <div className="collection-showcase">
          {copy.items.map(([title, description, action], index) => {
            const item = collectionLinks[index];
            return (
            <article className="collection-card" key={title}>
              <a className="collection-card-link" href={item.href} aria-label={`${action}: ${title}`}>
                <div className={`collection-card-media collection-card-media--${item.crop}`}>
                  <img src="/assets/watch-collections.png" alt={title} loading="lazy" />
                </div>
                <div className="collection-card-copy">
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="collection-card-action">{action} <ArrowRight size={14} /></span>
                </div>
              </a>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Customization({ copy }) {
  return (
    <section className="custom-section section section--dark" id="oem-odm">
      <div className="shell custom-grid">
        <div className="section-lead section-lead--dark">
          <p className="kicker">{copy.kicker}</p>
          <h2><Multiline lines={copy.title} /></h2>
          <p>{copy.intro}</p>
          <a className="text-link text-link--light" href="/contact?product=oem-watches">{copy.start} <ArrowRight size={17} /></a>
        </div>
        <div className="custom-showcase">
          <img src="/assets/customization-components.png" alt={copy.imageAlt} loading="lazy" />
          <div className="custom-meta">
            {copy.items.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process({ copy }) {
  return (
    <section className="process section" id="process">
      <div className="shell process-grid">
        <div className="section-lead">
          <p className="kicker">{copy.kicker}</p>
          <h2><Multiline lines={copy.title} /></h2>
          <p>{copy.intro}</p>
          <a className="text-link" href="#factory">{copy.link} <ArrowRight size={17} /></a>
        </div>
        <div className="process-cards" id="factory">
          {copy.steps.map(([title, description], index) => (
            <article className="process-card" key={title}>
              <img src={processImages[index]} alt={title} loading="lazy" />
              <div className="process-card-copy"><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{description}</p></div></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Founder({ copy }) {
  return (
    <section className="founder" id="about">
      <div className="shell founder-inner">
        <div className="founder-photo"><img src="/assets/tracy-founder.jpg" alt={copy.imageAlt} loading="lazy" /></div>
        <div className="founder-copy">
          <p className="kicker">{copy.kicker}</p>
          <h2><Multiline lines={copy.title} /></h2>
          <p>{copy.paragraphs.join(" ")}</p>
          <span className="signature">{copy.name}</span>
          <strong>{copy.name.toUpperCase()}&nbsp;&nbsp; | &nbsp;&nbsp;{copy.role}</strong>
          <div className="founder-contact"><a href={`mailto:${siteConfig.email}`}><EnvelopeSimple size={18} /> {siteConfig.email}</a><a href={siteConfig.whatsapp.href} target="_blank" rel="noreferrer"><WhatsappLogo size={18} /> WhatsApp: {siteConfig.whatsapp.display}</a></div>
        </div>
      </div>
    </section>
  );
}

function BuyerQuestions({ copy }) {
  const [active, setActive] = useState(0);
  return (
    <section className="faq section" id="insights">
      <div className="shell">
        <p className="kicker">{copy.kicker}</p>
        <div className="faq-grid">
          {copy.items.map(([question, answer], index) => (
            <article className="faq-item" key={question}>
              <button onClick={() => setActive(active === index ? -1 : index)} aria-expanded={active === index}>
                <span className="faq-icon">{index === 0 ? <Cube size={31} /> : index === 1 ? <Watch size={31} /> : <Package size={31} />}</span>
                <span>{question}</span><CaretDown size={18} className={active === index ? "rotated" : ""} />
              </button>
              <div className={active === index ? "faq-answer is-open" : "faq-answer"}><p>{answer}</p><a href="/contact">{copy.contact} <ArrowRight size={14} /></a></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Inquiry({ copy }) {
  return (
    <section className="inquiry" id="inquiry">
      <div className="shell inquiry-grid">
        <div className="inquiry-copy">
          <h2><Multiline lines={copy.title} /></h2>
          <p>{copy.intro}</p>
          <a href={`mailto:${siteConfig.email}`}><EnvelopeSimple size={20} /> {siteConfig.email}</a>
          <a href={siteConfig.whatsapp.href} target="_blank" rel="noreferrer"><WhatsappLogo size={20} /> WhatsApp: {siteConfig.whatsapp.display}</a>
        </div>
        <div className="inquiry-action">
          <span>{copy.actionLabel}</span>
          <h3>{copy.actionTitle}</h3>
          <p>{copy.actionCopy}</p>
          <a className="button button--ghost" href="/contact">{copy.send} <ArrowRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}

function Footer({ locale = getLocaleFromPath(window.location.pathname) }) {
  const copy = getHomeContent(locale).footer;
  const isContact = window.location.pathname.startsWith("/contact");
  const home = getLocalePath(locale);
  const contactHref = isContact ? "#contact-form" : "/contact";
  const companyHrefs = ["#about", "#process", "#factory"];
  const productHrefs = ["#products", "#products", "#products", "#products", "#oem-odm"];
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div><Logo inverse locale={locale} /><p>{siteConfig.companyName}<br />{copy.tagline}</p></div>
        <div><h3>{copy.company}</h3>{copy.companyLinks.map((label, index) => <a href={`${home}${companyHrefs[index]}`} key={label}>{label}</a>)}</div>
        <div><h3>{copy.products}</h3>{copy.productLinks.map((label, index) => <a href={`${home}${productHrefs[index]}`} key={label}>{label}</a>)}</div>
        <div className="footer-contact"><h3>{copy.contact}</h3><a href={contactHref}>{copy.contactUs}</a><a href={siteConfig.whatsapp.href} target="_blank" rel="noreferrer"><WhatsappLogo size={18} /> {copy.whatsapp}</a><a href={`mailto:${siteConfig.email}`}><EnvelopeSimple size={18} /> {copy.email}</a><p><MapPin size={18} /> {siteConfig.address}</p></div>
      </div>
      <div className="shell footer-bottom"><span>© 2026 {siteConfig.companyName} {copy.copyright}</span></div>
    </footer>
  );
}

const productGallery = [
  { src: "/assets/stainless-watch-hero.png", alt: "Unbranded stainless steel watch with navy dial" },
  { src: "/assets/stainless-watch-detail.png", alt: "Macro view of stainless steel watch case and crown" },
  { src: "/assets/customization-components.png", alt: "Watch components available for OEM and ODM customization" },
];

const productSpecs = [
  ["Case material", "Stainless steel — grade selected to your brief"],
  ["Movement", "Quartz or mechanical options"],
  ["Dial", "Custom color, finish, index and logo"],
  ["Crystal", "Mineral or sapphire options"],
  ["Strap", "Steel bracelet, leather, silicone or custom"],
  ["Water resistance", "Configured and validated per project"],
];

function ProductPage() {
  const [activeImage, setActiveImage] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);
  useEffect(() => {
    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.id = "product-schema";
    schema.text = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Product", name: "Custom Stainless Steel Watch", description: "Custom stainless steel watch platform for OEM, ODM and private-label projects.", image: ["/assets/stainless-watch-hero.png", "/assets/stainless-watch-detail.png"], brand: { "@type": "Brand", name: "Forever Time" }, manufacturer: { "@type": "Organization", name: "Shenzhen Forever Time Co., Ltd." } },
        { "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "/" },
          { "@type": "ListItem", position: 2, name: "Watches", item: "/#products" },
          { "@type": "ListItem", position: 3, name: "Stainless Steel Watch" },
        ] },
      ],
    });
    document.head.appendChild(schema);
    return () => schema.remove();
  }, []);

  const productFaq = [
    ["What is the MOQ for this watch?", "MOQ depends on the selected movement, case construction and customization level. Share your target quantity for a project-specific recommendation."],
    ["Can we customize the dial and caseback?", "Yes. Dial color, finish, indexes, logo application and caseback artwork can be developed around your brand guidelines."],
    ["Can I order a sample before production?", "Yes. Sampling is available so your team can evaluate appearance, workmanship and specification before mass production."],
    ["Do you support custom packaging?", "Yes. We can coordinate watch boxes, inserts, manuals and branded outer packaging as part of a private-label project."],
  ];

  return <>
    <SeoHead title="Custom Stainless Steel Watch Manufacturer | Forever Time" description="Custom stainless steel watch manufacturing for global brands. Explore OEM, ODM and private-label options from Forever Time." canonicalPath="/products/stainless-steel-watch/" />
    <AppHeader />
    <main className="product-page">
      <div className="shell product-breadcrumb"><a href="/">Home</a><span>/</span><a href="/#products">Watches</a><span>/</span><strong>Stainless Steel Watch</strong></div>

      <section className="shell product-hero">
        <div className="product-gallery">
          <div className="product-main-image"><img src={productGallery[activeImage].src} alt={productGallery[activeImage].alt} /></div>
          <div className="product-thumbs" aria-label="Product image gallery">
            {productGallery.map((image, index) => <button key={image.src} className={activeImage === index ? "is-active" : ""} onClick={() => setActiveImage(index)} aria-label={`View product image ${index + 1}`} aria-pressed={activeImage === index}><img src={image.src} alt="" /></button>)}
          </div>
        </div>
        <div className="product-summary">
          <p className="kicker">OEM / ODM / PRIVATE LABEL</p>
          <h1>Custom Stainless<br />Steel Watch</h1>
          <p className="product-lede">A refined, durable platform for watch brands, importers and private-label programs—engineered around your design, specification and market.</p>
          <div className="product-keyfacts">
            <div><span>Case</span><strong>Stainless Steel</strong></div>
            <div><span>Movement</span><strong>Quartz / Mechanical</strong></div>
            <div><span>Branding</span><strong>Fully Customizable</strong></div>
            <div><span>MOQ</span><strong>Confirm with Team</strong></div>
          </div>
          <div className="product-actions"><a className="button button--primary" href="/contact?product=stainless-steel-watch">Get a Quote</a><a className="button button--outline" href={siteConfig.whatsapp.href} target="_blank" rel="noreferrer"><WhatsappLogo size={17} /> WhatsApp Tracy</a></div>
          <p className="product-response"><ShieldCheck size={16} /> Project review and reply within one business day.</p>
        </div>
      </section>

      <section className="product-proof"><div className="shell">
        {[ [PenNib,"OEM / ODM Development"], [Watch,"Quartz & Mechanical"], [ShieldCheck,"Multi-Point Inspection"], [GlobeHemisphereWest,"Global Project Support"] ].map(([Icon,label]) => <div key={label}><Icon size={22} weight="light" /><span>{label}</span></div>)}
      </div></section>

      <section className="section product-story" id="product-story"><div className="shell product-story-grid">
        <div className="section-lead"><p className="kicker">BUILT FOR YOUR BRAND</p><h2>One Platform.<br />Many Directions.</h2><p>Start from a proven stainless steel construction and develop the details that make it unmistakably yours.</p><a className="text-link" href="/contact?product=stainless-steel-watch">Discuss Your Design <ArrowRight size={16} /></a></div>
        <div className="product-story-media"><img src="/assets/stainless-watch-detail.png" alt="Detailed stainless steel case finishing and crown" /><div className="finish-note"><span>01</span><p><strong>Precision finishing</strong>Brushed and polished surfaces can be balanced to your preferred visual language.</p></div></div>
      </div></section>

      <section className="section product-custom" id="product-custom"><div className="shell">
        <div className="product-section-heading"><p className="kicker">CUSTOMIZATION SYSTEM</p><h2>Make Every Detail Yours.</h2><p>Choose the elements that define your product, then refine them with our development team.</p></div>
        <div className="product-custom-grid">
          {[ ["01","Dial","Color, finish, indexes and logo"], ["02","Case","Shape, size, finish and caseback"], ["03","Movement","Quartz or mechanical selection"], ["04","Strap","Steel, leather, silicone or custom"], ["05","Packaging","Box, insert, manual and sleeve"] ].map(([n,title,copy]) => <article key={title}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
        <img className="product-components-image" src="/assets/customization-components.png" alt="Custom watch component selection" />
      </div></section>

      <section className="section product-specs" id="product-specs"><div className="shell product-specs-grid">
        <div className="product-section-heading"><p className="kicker">REFERENCE SPECIFICATION</p><h2>Built Around<br />Your Brief.</h2><p>This template presents a flexible specification framework. Final materials, dimensions and performance targets are confirmed during development.</p></div>
        <div className="spec-table">{productSpecs.map(([label,value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      </div></section>

      <section className="section product-process" id="product-process"><div className="shell">
        <div className="product-section-heading product-section-heading--center"><p className="kicker">FROM IDEA TO DELIVERY</p><h2>A Clear Manufacturing Path.</h2></div>
        <div className="product-process-grid">{processSteps.map((step) => <article key={step.number}><img src={step.image} alt={`${step.title} stage`} /><div><span>{step.number}</span><h3>{step.title}</h3><p>{step.copy}</p></div></article>)}</div>
      </div></section>

      <section className="section product-faq" id="product-faq"><div className="shell product-faq-grid">
        <div className="product-section-heading"><p className="kicker">BUYER QUESTIONS</p><h2>Before You Start.</h2><p>Practical answers for sourcing teams and watch brands planning a custom project.</p></div>
        <div className="product-accordion">{productFaq.map(([question,answer],index) => <article key={question}><button onClick={() => setActiveFaq(activeFaq === index ? -1 : index)} aria-expanded={activeFaq === index}><span>{String(index + 1).padStart(2,"0")}</span><strong>{question}</strong><CaretDown className={activeFaq === index ? "rotated" : ""} /></button><div className={activeFaq === index ? "product-answer is-open" : "product-answer"}><p>{answer}</p></div></article>)}</div>
      </div></section>

      <section className="product-quote" id="product-quote"><div className="shell product-quote-grid">
        <div><p className="kicker">START YOUR PROJECT</p><h2>Tell Us What<br />You Want to Build.</h2><p>Share your target market, quantity and customization direction. We will help turn the brief into a practical production plan.</p><a href={`mailto:${siteConfig.email}`}><EnvelopeSimple size={18} /> {siteConfig.email}</a><a href={siteConfig.whatsapp.href} target="_blank" rel="noreferrer"><WhatsappLogo size={18} /> {siteConfig.whatsapp.display}</a></div>
        <div className="product-quote-action"><span>STAINLESS STEEL WATCH</span><h3>Continue to the project inquiry form.</h3><p>The selected product will be carried into your inquiry automatically.</p><a className="button product-submit" href="/contact?product=stainless-steel-watch">Request a Custom Quote <ArrowRight size={16} /></a></div>
      </div></section>
    </main>
    <Footer />
    <a className="mobile-quote-bar" href="/contact?product=stainless-steel-watch">Get a Quote <ArrowRight size={16} /></a>
  </>;
}

export function App() {
  const { pathname } = window.location;
  const locale = getLocaleFromPath(pathname);
  const content = getHomeContent(locale);
  const home = getLocalePath(locale);
  const isQuartzPage = pathname === "/products/quartz-watch" || pathname === "/products/quartz-watch/";
  const isProductPage = pathname.startsWith("/products/");
  const isContactPage = pathname.startsWith("/contact");
  let page;
  if (isContactPage) page = <InquiryPage Header={AppHeader} Footer={Footer} />;
  else if (isQuartzPage) page = <QuartzCustomizationPage Header={AppHeader} Footer={Footer} />;
  else if (isProductPage) page = <ProductPage />;
  else page = <>
    <SeoHead
      title={content.seo.title}
      description={content.seo.description}
      canonicalPath={home}
      language={locale}
      alternates={homeAlternates}
    />
    <AppHeader locale={locale} />
    <main><Hero copy={content.hero} home={home} /><ProofBar copy={content.proof} /><Collections copy={content.collections} /><Customization copy={content.customization} /><Process copy={content.process} /><MapSection compact copy={content.location} /><Founder copy={content.founder} /><BuyerQuestions copy={content.faq} /><Inquiry copy={content.inquiry} /></main>
    <Footer locale={locale} />
  </>;
  return <>{page}<FloatingWhatsApp avoidMobileCta={isProductPage} /></>;
}
