import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const origin = "https://www.personaltrainer.sg";
const base = process.argv[2] || origin;
const rules = readFileSync(new URL("../public/_redirects", import.meta.url), "utf8");
const failures = [];
async function check(url, status, target) {
  try {
    const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(12000) });
    await response.body?.cancel();
    assert.equal(response.status, status, "received " + response.status + ", expected " + status);
    if (target) assert.equal(new URL(response.headers.get("location"), url).href, target);
  } catch (error) {
    failures.push(url + " " + error.message);
  }
}

for (const line of rules.trim().split(/\r?\n/)) {
  const [source, destination, code] = line.split(/\s+/);
  await check(base + source, Number(code), base + destination);
}
for (const route of ["/", "/services", "/singapore", "/personal-trainer-cost-singapore",
  "/strength-training-medical-weight-loss-singapore", "/sitemap.xml", "/robots.txt"]) {
  await check(base + route, 200);
}
if (base === origin) {
  for (const host of ["https://personaltrainer.sg", "http://personaltrainer.sg", "http://www.personaltrainer.sg"]) {
    const route = "/services?utm_source=redirect_check";
    await check(host + route, 301, origin + route);
  }
}
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log("HTTP status and redirect checks passed for " + base);
}
