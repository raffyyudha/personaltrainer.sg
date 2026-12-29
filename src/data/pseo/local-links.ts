import { generatePseoMatrix, type PseoPageData } from "./matrix";

// Use existing routes only. Each area, station or estate has a directory entry,
// then service and audience pages, then the relevant coaching options.
const locations = new Map<string, PseoPageData[]>();
function locationKey(page: PseoPageData) {
  return page.locationType + ":" + page.locationName;
}

export function localLinks(page: PseoPageData) {
  if (!locations.size) {
    for (const item of generatePseoMatrix()) {
      const key = locationKey(item);
      if (!locations.has(key)) locations.set(key, []);
      locations.get(key)!.push(item);
    }
  }
  const entries = locations.get(locationKey(page))!;
  const hub = page.locationType === "Condominium" ? "home-condo-training" : "personal-training";
  const isHub = (p: PseoPageData) => !p.intentModifier && !p.demographic && p.service.slug === hub;
  return entries.filter(other => {
    if (other.slug === page.slug) return false;
    if (isHub(other)) return true;
    if (other.intentModifier) {
      return !page.intentModifier && !page.demographic && other.service.slug === page.service.slug;
    }
    if (isHub(page)) return true;
    return !other.demographic && other.service.slug === page.service.slug;
  }).map(other => ({
    href: "/singapore/" + other.slug,
    label: other.demographic?.title || (other.intentModifier
      ? other.intentModifier + " " + other.service.name
      : other.service.name),
  }));
}
