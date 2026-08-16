#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { siteConfig } from "../src/config/siteConfig.js";
import { getHomeContent, homeAlternates, localeOptions } from "../src/i18n/homeContent.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const clientDir = path.join(root, "dist", "client");
const indexPath = path.join(clientDir, "index.html");
const baseHtml = await readFile(indexPath, "utf8");

function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function localizedHtml(locale) {
  const option = localeOptions.find((item) => item.locale === locale);
  const content = getHomeContent(locale);
  const canonical = new URL(option.path, siteConfig.siteUrl).toString();
  const alternates = homeAlternates.map((alternate) => `    <link rel="alternate" hreflang="${alternate.language}" href="${new URL(alternate.path, siteConfig.siteUrl)}" data-locale-alternate="true" />`).join("\n");

  return baseHtml
    .replace(/<html lang="[^"]*">/, `<html lang="${option.htmlLang}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttribute(content.seo.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeAttribute(content.seo.description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/\s*<link rel="alternate"[^>]*data-locale-alternate="true"[^>]*>/g, "")
    .replace("  </head>", `${alternates}\n  </head>`);
}

await writeFile(indexPath, localizedHtml("en"));
for (const { locale } of localeOptions.filter((option) => option.locale !== "en")) {
  const localeDir = path.join(clientDir, locale);
  await mkdir(localeDir, { recursive: true });
  await writeFile(path.join(localeDir, "index.html"), localizedHtml(locale));
}

console.log("Generated localized pages: /fr/, /it/, /ja/");
