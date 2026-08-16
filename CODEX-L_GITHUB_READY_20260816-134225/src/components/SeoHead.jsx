import { useEffect } from "react";
import { absoluteUrl } from "../config/siteConfig";

const EMPTY_ALTERNATES = [];

export function SeoHead({ title, description, canonicalPath, language = "en", alternates = EMPTY_ALTERNATES }) {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = language;

    let descriptionElement = document.querySelector('meta[name="description"]');
    if (!descriptionElement) {
      descriptionElement = document.createElement("meta");
      descriptionElement.name = "description";
      document.head.appendChild(descriptionElement);
    }
    descriptionElement.content = description;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = absoluteUrl(canonicalPath);

    document.querySelectorAll('link[rel="alternate"][data-locale-alternate]').forEach((element) => element.remove());
    alternates.forEach((alternate) => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = alternate.language;
      link.href = absoluteUrl(alternate.path);
      link.dataset.localeAlternate = "true";
      document.head.appendChild(link);
    });
  }, [alternates, canonicalPath, description, language, title]);

  return null;
}
