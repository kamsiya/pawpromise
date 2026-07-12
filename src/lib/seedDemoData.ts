import { DEMO_PROVIDER_LISTINGS } from "../data/demoListings";
import { loadProviderListings, saveProviderListings } from "./providerListings";

const SEED_FLAG = "pawpromise-demo-seeded-v2";

function repairDemoListingImages(listings: typeof DEMO_PROVIDER_LISTINGS) {
  const byId = new Map(DEMO_PROVIDER_LISTINGS.map((item) => [item.id, item]));
  let changed = false;

  const next = listings.map((listing) => {
    const demo = byId.get(listing.id);
    if (!demo || listing.imageUrl === demo.imageUrl) return listing;
    changed = true;
    return { ...listing, imageUrl: demo.imageUrl };
  });

  return { next, changed };
}

/** Inject or repair demo provider listings so broken image URLs get refreshed. */
export function seedDemoDataIfNeeded() {
  try {
    const existing = loadProviderListings();

    if (existing.length === 0) {
      saveProviderListings(DEMO_PROVIDER_LISTINGS);
      localStorage.setItem(SEED_FLAG, "1");
      return;
    }

    const { next, changed } = repairDemoListingImages(existing);
    if (changed) {
      saveProviderListings(next);
    }

    localStorage.setItem(SEED_FLAG, "1");
  } catch {
    // localStorage unavailable — skip silently
  }
}

/** Clear seed flag so the next visit re-injects demo listings (dev / reset helper). */
export function resetDemoSeedFlag() {
  localStorage.removeItem(SEED_FLAG);
  localStorage.removeItem("pawpromise-demo-seeded-v1");
}
