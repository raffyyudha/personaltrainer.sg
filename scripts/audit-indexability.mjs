import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2] || "out";
const origin = "https://www.personaltrainer.sg";
const xml = fs.readFileSync(path.join(dir, "sitemap.xml"), "utf8");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, value]) => {
  const url = new URL(value);
  if (url.origin !== origin || url.search || url.hash) throw Error("Unexpected sitemap URL " + value);
  return url.pathname;
});
const graph = new Map();
const issues = [];
const incoming = new Set();

for (const url of urls) {
  const file = url === "/" ? "index.html" : url.slice(1) + ".html";
  const html = fs.readFileSync(path.join(dir, file), "utf8");
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  const noindex = /<meta name="(?:robots|googlebot)" content="[^"]*noindex/i.test(html);
  if (canonicals.length !== 1 || canonicals[0][1].replace(/\/$/, "") !== (origin + url).replace(/\/$/, "") || noindex) {
    issues.push(url);
  }
  const links = new Set();
  // Extract internal anchors from the static export, excluding scripts and asset hints.
  const anchors = html.matchAll(/<a\b[^>]*?\shref="(?:https:\/\/www\.personaltrainer\.sg)?(\/[^"?#]*)/g);
  for (const [, href] of anchors) {
    // Copy each string so V8 can release the full HTML buffer as we scan.
    const target = Buffer.from(href).toString().replace(/\/$/, "") || "/";
    if (target === url) continue;
    links.add(target);
    incoming.add(target);
  }
  graph.set(url, links);
}

const depths = new Map([["/", 0]]);
const missing = new Set();
for (const [url, depth] of depths) {
  for (const target of graph.get(url) || []) {
    if (!graph.has(target)) missing.add(target);
    else if (!depths.has(target)) depths.set(target, depth + 1);
  }
}
const orphan = urls.filter(url => !incoming.has(url));
console.log({
  total: urls.length,
  reachable: depths.size,
  maximumClicks: Math.max(...depths.values()),
  orphans: orphan.length,
  examples: orphan.slice(0, 3),
  outsideSitemap: [...missing].slice(0, 15),
  canonicalOrNoindex: issues.length,
  issues: issues.slice(0, 3),
});
if (issues.length || orphan.length || depths.size !== urls.length || graph.size !== urls.length || missing.size) {
  process.exitCode = 1;
}
