import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { getHomeContent, getLocaleFromPath, localeOptions } from "../src/i18n/homeContent.js";

test("recognizes supported language homepage paths", () => {
  assert.equal(getLocaleFromPath("/"), "en");
  assert.equal(getLocaleFromPath("/fr/"), "fr");
  assert.equal(getLocaleFromPath("/it/"), "it");
  assert.equal(getLocaleFromPath("/ja/"), "ja");
});

test("emits localized HTML pages with language-specific metadata", async () => {
  for (const option of localeOptions) {
    const relativePath = option.locale === "en" ? "../dist/client/index.html" : `../dist/client/${option.locale}/index.html`;
    const html = await readFile(new URL(relativePath, import.meta.url), "utf8");
    const content = getHomeContent(option.locale);
    assert.match(html, new RegExp(`<html lang="${option.htmlLang}">`));
    assert.ok(html.includes(`<title>${content.seo.title}</title>`));
    assert.ok(html.includes(`rel="canonical" href="https://szforevertime.com${option.path}"`));
    assert.equal((html.match(/hreflang=/g) || []).length, 5);
  }
});

test("publishes all language homepages in the sitemap", async () => {
  const sitemap = await readFile(new URL("../dist/client/sitemap.xml", import.meta.url), "utf8");
  for (const { path } of localeOptions) assert.ok(sitemap.includes(`https://szforevertime.com${path}`));
});
