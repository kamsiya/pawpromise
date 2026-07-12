import { useEffect, useMemo, useState } from "react";
import { ui } from "../i18n";
import { addProviderListing, loadProviderListings } from "../lib/providerListings";
import { getRegisteredDisplayName } from "../lib/registration";
import { seedDemoDataIfNeeded } from "../lib/seedDemoData";
import type { Locale, ProviderListing, ProviderType } from "../types";
import { LanguageToggle } from "./LanguageToggle";
import { ProviderPetForm } from "./ProviderPetForm";

type ProviderEntryScreenProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onBack: () => void;
  onDemo: () => void;
};

export function ProviderEntryScreen({
  locale,
  onLocaleChange,
  onBack,
  onDemo,
}: ProviderEntryScreenProps) {
  const copy = ui[locale];
  const displayName = getRegisteredDisplayName(locale);
  const [providerTab, setProviderTab] = useState<ProviderType>("shelter");
  const [formOpen, setFormOpen] = useState(false);
  const [listings, setListings] = useState<ProviderListing[]>(() => loadProviderListings());

  useEffect(() => {
    seedDemoDataIfNeeded();
    setListings(loadProviderListings());
  }, []);

  const welcomeLine = displayName
    ? copy.providerWelcomeNamed.replace("{name}", displayName)
    : copy.providerWelcome;

  const matchActivity = useMemo(() => {
    if (listings.length === 0) return copy.providerMatchEmpty;
    const totalViews = listings.reduce((sum, item) => sum + item.viewCount, 0);
    const totalInterest = listings.reduce((sum, item) => sum + item.interestCount, 0);
    return copy.providerMatchSummary
      .replace("{views}", String(totalViews))
      .replace("{interest}", String(totalInterest));
  }, [copy.providerMatchEmpty, copy.providerMatchSummary, listings]);

  function statusLabel(status: ProviderListing["status"]) {
    if (status === "matched") return copy.providerStatusMatched;
    if (status === "reviewing") return copy.providerStatusReviewing;
    return copy.providerStatusSubmitted;
  }

  return (
    <section className="provider-dashboard">
      <div className="topbar">
        <button className="ghost-button" type="button" onClick={onBack}>
          {copy.back}
        </button>
        <span>{copy.providerEntryTitle}</span>
        <LanguageToggle locale={locale} onChange={onLocaleChange} />
      </div>

      <header className="provider-dashboard-hero">
        <p className="eyebrow">{copy.providerEntryEyebrow}</p>
        <h1>{welcomeLine}</h1>
        <p>{copy.providerEntryHeadline}</p>
      </header>

      <button className="provider-dashboard-cta" type="button" onClick={() => setFormOpen(true)}>
        {copy.providerCreateListing}
      </button>

      <section className="provider-dashboard-guide" aria-label={copy.providerGuideTitle}>
        <h2>{copy.providerGuideTitle}</h2>
        <ul>
          <li>{copy.providerGuideEnergy}</li>
          <li>{copy.providerGuideCare}</li>
          <li>{copy.providerGuideHome}</li>
          <li>{copy.providerGuideMedical}</li>
        </ul>
      </section>

      <section className="provider-dashboard-section">
        <div className="provider-dashboard-section-head">
          <h2>{copy.providerMyListings}</h2>
          <span>{listings.length}</span>
        </div>

        {listings.length === 0 ? (
          <div className="provider-dashboard-empty">
            <p>{copy.providerListingsEmpty}</p>
            <button className="secondary-button" type="button" onClick={() => setFormOpen(true)}>
              {copy.providerCreateListing}
            </button>
          </div>
        ) : (
          <div className="provider-listing-grid">
            {listings.map((listing) => (
              <article className="provider-listing-card" key={listing.id}>
                <img
                  src={listing.imageUrl}
                  alt={listing.name}
                  onError={(event) => {
                    event.currentTarget.src =
                      listing.species === "cat"
                        ? "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80"
                        : "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=80";
                  }}
                />
                <div>
                  <div className="provider-listing-card-head">
                    <strong>{listing.name}</strong>
                    <span className={`provider-status provider-status-${listing.status}`}>
                      {statusLabel(listing.status)}
                    </span>
                  </div>
                  <p>
                    {listing.species === "dog" ? copy.providerFormDog : copy.providerFormCat} · {listing.age}
                  </p>
                  <small>
                    {copy.providerListingMeta
                      .replace("{views}", String(listing.viewCount))
                      .replace("{interest}", String(listing.interestCount))}
                  </small>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="provider-dashboard-section">
        <h2>{copy.providerMatchActivity}</h2>
        <p className="provider-dashboard-note">{matchActivity}</p>
        {listings.length > 0 && <p className="provider-dashboard-tip">{copy.providerMatchTip}</p>}
      </section>

      <section className="provider-dashboard-tabs">
        <div className="provider-dashboard-tablist" role="tablist" aria-label={copy.providerEntryEyebrow}>
          <button
            className={providerTab === "shelter" ? "is-active" : ""}
            type="button"
            role="tab"
            aria-selected={providerTab === "shelter"}
            onClick={() => setProviderTab("shelter")}
          >
            {copy.providerShelterTitle}
          </button>
          <button
            className={providerTab === "individual" ? "is-active" : ""}
            type="button"
            role="tab"
            aria-selected={providerTab === "individual"}
            onClick={() => setProviderTab("individual")}
          >
            {copy.providerOwnerTitle}
          </button>
        </div>

        <article className="provider-dashboard-tabpanel" role="tabpanel">
          {providerTab === "shelter" ? (
            <>
              <p>{copy.providerShelterBody}</p>
              <a href={`mailto:${copy.providerShelterEmail}`}>{copy.providerShelterEmail}</a>
            </>
          ) : (
            <>
              <p>{copy.providerOwnerBody}</p>
              <a href={`mailto:${copy.providerOwnerEmail}`}>{copy.providerOwnerEmail}</a>
            </>
          )}
        </article>
      </section>

      <div className="provider-entry-actions">
        <button className="secondary-button" type="button" onClick={onDemo}>
          {copy.providerSeeDemo}
        </button>
        <button className="ghost-button" type="button" onClick={onBack}>
          {copy.providerBackHome}
        </button>
      </div>

      <ProviderPetForm
        locale={locale}
        open={formOpen}
        providerType={providerTab}
        onClose={() => setFormOpen(false)}
        onSubmit={(draft) => {
          const created = addProviderListing(draft);
          setListings((current) => [created, ...current]);
        }}
      />
    </section>
  );
}
