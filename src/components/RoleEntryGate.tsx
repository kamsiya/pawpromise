import { forwardRef } from "react";

type RoleEntryGateProps = {
  title: string;
  subtitle: string;
  adopterTitle: string;
  adopterBody: string;
  adopterCta: string;
  providerTitle: string;
  providerBody: string;
  providerCta: string;
  onAdopter: () => void;
  onProvider: () => void;
};

export const RoleEntryGate = forwardRef<HTMLElement, RoleEntryGateProps>(function RoleEntryGate(
  {
    title,
    subtitle,
    adopterTitle,
    adopterBody,
    adopterCta,
    providerTitle,
    providerBody,
    providerCta,
    onAdopter,
    onProvider,
  },
  ref,
) {
  return (
    <section className="role-entry-gate" aria-label={title} ref={ref}>
      <div className="role-entry-intro">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <div className="role-entry-grid">
        <button className="role-entry-card role-entry-adopter" type="button" onClick={onAdopter}>
          <span className="role-entry-tag">{adopterCta}</span>
          <strong>{adopterTitle}</strong>
          <p>{adopterBody}</p>
        </button>
        <button className="role-entry-card role-entry-provider" type="button" onClick={onProvider}>
          <span className="role-entry-tag">{providerCta}</span>
          <strong>{providerTitle}</strong>
          <p>{providerBody}</p>
        </button>
      </div>
    </section>
  );
});
