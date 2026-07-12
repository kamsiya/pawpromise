import { petNameCloudLayout } from "../data/petNameCloudLayout";
import { pets } from "../data/pets";

type PetNameCloudProps = {
  label: string;
  onSelectPet: (petId: string) => void;
};

export function PetNameCloud({ label, onSelectPet }: PetNameCloudProps) {
  const petNames = new Map(pets.map((pet) => [pet.id, pet.name]));

  return (
    <section className="pet-name-cloud" aria-label={label}>
      {petNameCloudLayout.map((item) => {
        const name = petNames.get(item.petId);
        if (!name) {
          return null;
        }

        return (
          <button
            className={`pet-name-cloud-item${item.italic ? " is-italic" : ""}`}
            key={item.key}
            type="button"
            style={{
              left: item.left,
              top: item.top,
              fontSize: item.size,
              animationDelay: `${item.driftDelay}s, ${item.pulseDelay}s`,
            }}
            onClick={() => onSelectPet(item.petId)}
          >
            {name}
          </button>
        );
      })}
    </section>
  );
}
