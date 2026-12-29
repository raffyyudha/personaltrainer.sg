import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { localGuides } from "../src/data/pseo/local-guides";
import { trackWhatsApp, trackWhatsAppLink } from "../src/components/whatsapp-analytics";

const root = process.argv[2] || "out";
const read = (file: string) => readFileSync(join(root, file), "utf8");

assert(!read("robots.txt").includes("Disallow: /_next/"));
assert(read("robots.txt").includes("Sitemap: https://www.personaltrainer.sg/sitemap.xml"));
const services = read("services.html");
assert.equal(services.match(/data-wa-placement="service"/g)?.length, 9);
for (const [slug, guide] of Object.entries(localGuides)) {
  const html = read("singapore/" + slug + ".html");
  assert(html.includes(guide.h1), slug);
  assert(html.includes(guide.introParagraph), slug);
  for (const faq of guide.faqs) assert(html.includes(faq.question), slug);
  assert(html.includes('rel="canonical" href="https://www.personaltrainer.sg/singapore/' + slug + '"'));
}
const events: unknown[][] = [];
class MockLink {
  constructor(readonly hostname: string) {}
  dataset = { waPlacement: "service", service: "senior-fitness" };
  href = "https://wa.me/123?text=private";
  closest() { return this; }
}
Object.assign(globalThis, {
  Element: MockLink,
  window: { gtag: (...fields: unknown[]) => events.push(fields) },
});
for (const host of ["wa.me", "example.org", "wa.me.invalid"]) {
  trackWhatsAppLink({ target: new MockLink(host) } as unknown as MouseEvent);
}
trackWhatsApp("contact_form");
assert.deepEqual(events, [
  ["event", "whatsapp_click", { placement: "service", service: "senior-fitness" }],
  ["event", "whatsapp_click", { placement: "contact_form" }],
]);
Object.assign(globalThis, { window: {} });
trackWhatsApp("footer");
console.log("Robots, five local guides, nine service links and analytics checks passed.");
