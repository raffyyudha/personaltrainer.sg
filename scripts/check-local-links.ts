import { generatePseoMatrix } from "../src/data/pseo/matrix";
import { localLinks } from "../src/data/pseo/local-links";
import { SINGAPORE_AREAS, SINGAPORE_MRTS, SINGAPORE_CONDOS } from "../src/data/pseo/locations";
import assert from "node:assert/strict";

const matrix = generatePseoMatrix();
const pages = new Map(matrix.map(p => [p.slug, p]));
assert.equal(pages.size, matrix.length);
const seen = new Set([
  ...SINGAPORE_AREAS.map(p => "personal-training-"+p.slug+"-singapore"),
  ...SINGAPORE_MRTS.map(p => "personal-training-near-"+p.slug+"-singapore"),
  ...SINGAPORE_CONDOS.map(p => "home-condo-training-"+p.slug+"-singapore"),
]);
console.log("Directory entries", seen.size);
for (const slug of seen) {
  const page = pages.get(slug);
  assert(page, slug);
  for (const {href} of localLinks(page)) {
    const target = href.slice("/singapore/".length);
    assert.notEqual(slug, target);
    assert.equal(pages.get(target)?.locationType, page.locationType);
    assert.equal(pages.get(target)?.locationName, page.locationName);
    seen.add(target);
  }
}
console.log("Reachable location pages", seen.size, "of", pages.size);
assert.equal(seen.size, pages.size);
