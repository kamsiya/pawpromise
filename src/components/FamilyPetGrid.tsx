import { familyGridMembers } from "../data/familyGrid";

type FamilyPetGridProps = {
  homeLabel: string;
};

export function FamilyPetGrid({ homeLabel }: FamilyPetGridProps) {
  return (
    <div className="family-pet-grid" aria-hidden="true">
      <div className="family-pet-grid-frame">
        {familyGridMembers.map((member) => (
          <article className={`family-pet-card family-pet-card-${member.kind}`} key={member.id}>
            <img src={member.image} alt="" />
            <div className="family-pet-card-meta">
              <strong>{member.name}</strong>
              <span>{homeLabel}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
