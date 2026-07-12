import type { ProviderListing, ProviderListingDraft } from "../types";

const LISTINGS_KEY = "pawpromise-provider-listings";

export function loadProviderListings(): ProviderListing[] {
  try {
    const raw = localStorage.getItem(LISTINGS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ProviderListing[];
  } catch {
    return [];
  }
}

export function saveProviderListings(listings: ProviderListing[]) {
  localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings));
}

export function addProviderListing(draft: ProviderListingDraft): ProviderListing {
  const listing: ProviderListing = {
    ...draft,
    id: `listing-${Date.now()}`,
    status: "reviewing",
    viewCount: 0,
    interestCount: 0,
    createdAt: new Date().toISOString(),
  };
  const next = [listing, ...loadProviderListings()];
  saveProviderListings(next);
  return listing;
}

export function clearProviderListings() {
  localStorage.removeItem(LISTINGS_KEY);
}
