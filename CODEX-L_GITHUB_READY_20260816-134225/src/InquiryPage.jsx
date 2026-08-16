import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CheckCircle, EnvelopeSimple, GlobeHemisphereWest, Phone, ShieldCheck, SpinnerGap, WhatsappLogo } from "@phosphor-icons/react";
import { MapSection } from "./components/MapSection";
import { SeoHead } from "./components/SeoHead";
import { siteConfig } from "./config/siteConfig";
import { submitInquiry } from "./services/submitInquiry";
import "./inquiry.css";

const PRODUCT_OPTIONS = [
  ["custom-watches", "Custom Watches"], ["oem-watches", "OEM Watches"],
  ["odm-watches", "ODM Watches"], ["private-label-watches", "Private Label Watches"],
  ["quartz-watches", "Quartz Watches"], ["automatic-watches", "Automatic Watches"],
  ["mechanical-watches", "Mechanical Watches"], ["other", "Other"],
];
const EMPTY_VALUES = { name: "", company: "", email: "", country: "", phone: "", productInterest: "", estimatedQuantity: "", message: "", website: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9\s().-]{7,24}$/;

function humanizeProduct(value) {
  return value.replace(/[^a-z0-9]+/gi, " ").trim().replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function productCategory(value) {
  const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (!slug) return "";
  if (slug.includes("private-label")) return "private-label-watches";
  if (slug.includes("automatic")) return "automatic-watches";
  if (slug.includes("mechanical")) return "mechanical-watches";
  if (slug.includes("quartz")) return "quartz-watches";
  if (slug.includes("oem")) return "oem-watches";
  if (slug.includes("odm")) return "odm-watches";
  if (slug.includes("custom")) return "custom-watches";
  return "other";
}

function initialValuesFromUrl() {
  const product = new URLSearchParams(window.location.search).get("product")?.trim() || "";
  if (!product) return { ...EMPTY_VALUES };
  const category = productCategory(product);
  return { ...EMPTY_VALUES, productInterest: category, message: category === "other" ? `Product reference: ${humanizeProduct(product)}\n\n` : "" };
}

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) errors.email = "Please enter your business email.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter a valid email, such as name@company.com.";
  if (!values.phone.trim()) errors.phone = "Please enter your phone or WhatsApp number.";
  else if (!PHONE_PATTERN.test(values.phone.trim()) || values.phone.replace(/\D/g, "").length < 7) errors.phone = "Use 7–20 digits and include the country code when possible.";
  if (values.company.length > 120) errors.company = "Company name must be 120 characters or fewer.";
  if (values.country.length > 100) errors.country = "Country or region must be 100 characters or fewer.";
  if (values.estimatedQuantity.length > 80) errors.estimatedQuantity = "Estimated quantity must be 80 characters or fewer.";
  if (values.message.length > 2000) errors.message = "Message must be 2,000 characters or fewer.";
  return errors;
}

function Field({ label, name, required = false, error, children }) {
  const errorId = `${name}-error`;
  return <label className={`lead-field ${error ? "has-error" : ""}`}><span>{label}{required ? <b aria-hidden="true">*</b> : <small>Optional</small>}</span>{children}<em id={errorId} role={error ? "alert" : undefined}>{error || " "}</em></label>;
}

export function InquiryPage({ Header, Footer }) {
  const [values, setValues] = useState(initialValuesFromUrl);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const startedAt = useMemo(() => Date.now(), []);
  const formRef = useRef(null);
  const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!turnstileSiteKey) return undefined;
    window.onForeverTimeTurnstile = (token) => setTurnstileToken(token);
    if (!document.querySelector('script[data-forever-time-turnstile]')) {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      script.async = true;
      script.defer = true;
      script.dataset.foreverTimeTurnstile = "true";
      document.head.appendChild(script);
    }
    return () => { delete window.onForeverTimeTurnstile; };
  }, [turnstileSiteKey]);

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
    if (status !== "idle") { setStatus("idle"); setServerMessage(""); }
  };
  const validateField = (event) => {
    const nextErrors = validate(values);
    setErrors((current) => ({ ...current, [event.target.name]: nextErrors[event.target.name] }));
  };
  const submit = async (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("invalid");
      setServerMessage("Please complete the highlighted required fields.");
      requestAnimationFrame(() => formRef.current?.querySelector("[aria-invalid='true']")?.focus());
      return;
    }
    if (turnstileSiteKey && !turnstileToken) {
      setStatus("invalid");
      setServerMessage("Please complete the anti-spam verification.");
      return;
    }
    setStatus("submitting");
    setServerMessage("");
    try {
      await submitInquiry({ ...values, startedAt, turnstileToken });
      setStatus("success");
      setServerMessage("Thank you. Your inquiry has been submitted successfully.");
      setValues({ ...EMPTY_VALUES });
      window.turnstile?.reset?.();
      setTurnstileToken("");
    } catch (error) {
      setStatus("error");
      setServerMessage(error instanceof Error ? error.message : "Submission failed. Please try again or contact us by email.");
    }
  };
  const inputProps = (name) => ({ name, value: values[name], onChange: update, onBlur: validateField, "aria-invalid": Boolean(errors[name]), "aria-describedby": `${name}-error` });

  return <>
    <SeoHead title="Contact Custom Watch Manufacturer | OEM & ODM Inquiry" description="Contact our custom watch manufacturing team for OEM, ODM and private label watch projects. Send your design, quantity and requirements for a quotation." canonicalPath="/contact" />
    <Header />
    <main className="lead-page">
      <section className="lead-shell shell">
        <aside className="lead-intro">
          <div><p className="lead-overline">FOREVER TIME · B2B INQUIRY</p><h1>Start Your<br />Custom Watch<br />Project</h1><p>Tell us what you want to create. Our OEM/ODM team will review the brief and respond with practical next steps.</p></div>
          <div className="lead-contact-list">
            <a href={`mailto:${siteConfig.email}`}><EnvelopeSimple size={19} /> {siteConfig.email}</a>
            <a href={siteConfig.phone.href}><Phone size={19} /> {siteConfig.phone.display}</a>
            <a href={siteConfig.whatsapp.href} target="_blank" rel="noreferrer"><WhatsappLogo size={19} /> WhatsApp Tracy</a>
          </div>
          <div className="lead-confidence"><ShieldCheck size={24} weight="light" /><p><strong>Your brief stays confidential.</strong><span>Used only to evaluate and respond to your project.</span></p></div>
        </aside>
        <section className="lead-form-panel" id="contact-form">
          <header><div><span>PROJECT BRIEF</span><strong>01 / 01</strong></div><h2>Tell us about your requirements.</h2><p>Required fields are marked with <b>*</b>. The more detail you share, the more useful our first reply can be.</p></header>
          {status === "success" ? <div className="lead-success" role="status" aria-live="polite"><CheckCircle size={54} weight="light" /><h2>Inquiry submitted.</h2><p>{serverMessage}</p><button type="button" onClick={() => { setStatus("idle"); setServerMessage(""); }}>Submit another inquiry</button></div> :
            <form ref={formRef} className="lead-form" onSubmit={submit} noValidate>
              <div className="lead-form-row">
                <Field label="Name" name="name" required error={errors.name}><input {...inputProps("name")} type="text" autoComplete="name" placeholder="Your full name" required /></Field>
                <Field label="Company Name" name="company" error={errors.company}><input {...inputProps("company")} type="text" autoComplete="organization" placeholder="Your company or brand" /></Field>
              </div>
              <div className="lead-form-row">
                <Field label="Business Email" name="email" required error={errors.email}><input {...inputProps("email")} type="email" autoComplete="email" placeholder="name@company.com" required /></Field>
                <Field label="Country / Region" name="country" error={errors.country}><input {...inputProps("country")} type="text" autoComplete="country-name" placeholder="Country or target market" /></Field>
              </div>
              <div className="lead-form-row">
                <Field label="WhatsApp / Phone" name="phone" required error={errors.phone}><input {...inputProps("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="+1 202 555 0123" required /></Field>
                <Field label="Product Interest" name="productInterest"><select {...inputProps("productInterest")}><option value="">Select a product or service</option>{PRODUCT_OPTIONS.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></Field>
              </div>
              <Field label="Estimated Quantity" name="estimatedQuantity" error={errors.estimatedQuantity}><input {...inputProps("estimatedQuantity")} type="text" inputMode="numeric" placeholder="e.g. 500 pieces or To be confirmed" maxLength="80" /></Field>
              <Field label="Message" name="message" error={errors.message}><textarea {...inputProps("message")} rows="5" placeholder="Target model, movement, materials, customization and delivery timeline..." maxLength="2000" /></Field>
              <label className="lead-honeypot" aria-hidden="true">Website<input name="website" value={values.website} onChange={update} tabIndex="-1" autoComplete="off" /></label>
              {turnstileSiteKey ? <div className="lead-turnstile"><div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-callback="onForeverTimeTurnstile" /></div> : null}
              {serverMessage ? <div className={`lead-status lead-status--${status}`} role="alert" aria-live="assertive">{serverMessage}</div> : null}
              <button className="lead-submit" type="submit" disabled={status === "submitting"}>{status === "submitting" ? <><SpinnerGap className="is-spinning" size={18} /> Sending…</> : <>Send Inquiry <ArrowRight size={17} /></>}</button>
              <div className="lead-form-footer"><span><ShieldCheck size={15} /> Protected by anti-spam checks</span><span><GlobeHemisphereWest size={15} /> International inquiries welcome</span></div>
            </form>}
        </section>
      </section>
      <MapSection />
    </main>
    <Footer />
  </>;
}
