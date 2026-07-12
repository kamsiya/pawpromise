# Spec: PawPromise MVP

## Assumptions
1. This is a 24-hour hackathon project with one developer.
2. The demo target is a web app, not a native mobile app.
3. The judging focus is demo completeness and social value.
4. Pet listings can use mocked shelter data for the MVP.
5. AI-generated explanations are valuable, but the demo must still work with deterministic fallback text if API access is unavailable.
6. The product should avoid medical, legal, or guaranteed adoption claims.

## Objective
PawPromise helps people make a responsible pet adoption decision before they commit. It matches adopters with suitable pets based on lifestyle, care capacity, constraints, and risk factors, then explains why each match is suitable or risky.

The core social value is reducing impulse adoption and mismatch-driven returns by helping pets find homes that can realistically care for them.

## Target User
Primary user: a first-time or uncertain adopter who wants to adopt a pet but does not know what kind of pet fits their lifestyle.

Secondary user: shelters or rescue groups that want to reduce failed adoptions and help adopters make better decisions.

## Product Positioning
PawPromise is not a cute-pet browsing app. It is a responsible adoption matcher.

Tagline:

> Make the match before the promise.

Chinese tagline:

> 先匹配，再承诺。

## MVP User Flow
1. User lands on the PawPromise start screen.
2. User answers a short lifestyle questionnaire.
3. App generates an adopter profile summary.
4. App recommends 3 matched pets from mocked shelter data.
5. User opens a pet detail view.
6. App explains:
   - why this pet matches the user
   - what risks the user should consider
   - what to prepare before adoption
7. User can view a responsible adoption checklist.

## Core Features

### 1. Lifestyle Questionnaire
The questionnaire should be short enough to complete during a live demo.

Required questions:
- Living space: apartment, house, shared housing
- Daily available care time: under 1 hour, 1-2 hours, 2+ hours
- Experience level: first-time, some experience, experienced
- Household: lives alone, family, children, other pets
- Budget comfort: low, medium, high
- Allergy sensitivity: none, mild, strong
- Energy preference: calm, moderate, active
- Noise tolerance: low, medium, high
- Grooming tolerance: low, medium, high
- Adoption preference: cat, dog, either

### 2. Adopter Profile
After the questionnaire, generate a short profile:
- Best-fit pet type
- Recommended energy level
- Care capacity
- Risk flags
- Adoption readiness score

Example:

```ts
const profile = {
  bestFit: "adult cat",
  careCapacity: "moderate",
  riskFlags: ["limited weekday time", "mild allergy sensitivity"],
  readinessScore: 78,
};
```

### 3. Pet Matching
Use a deterministic scoring model for reliability.

Each pet should include:
- name
- species
- age
- size
- energy level
- temperament
- grooming need
- noise level
- good with children
- good with other pets
- medical notes
- ideal home
- image

Matching score should consider:
- species preference
- energy compatibility
- time requirement
- experience requirement
- allergy/grooming fit
- household fit
- budget risk

### 4. Match Explanation
For each recommended pet, show:
- match percentage
- 3 positive fit reasons
- 1-2 caution points
- a "before you adopt" checklist

If AI is available, use AI to make this explanation more natural and personalized. If not, generate it from rules.

Important: the app must not say "this pet is perfect for you." Use responsible language like "strong fit," "worth considering," or "potential risk."

### 5. Responsible Adoption Checklist
Show a concise checklist:
- Can you cover food, supplies, and routine vet care?
- Do you have time for daily care and adjustment?
- Is your home safe and pet-ready?
- Have all household members agreed?
- Do you understand this pet's energy and behavior needs?
- Do you have a plan for travel or emergencies?

## Tech Stack
Recommended for solo 24-hour build:

- React + Vite
- TypeScript
- CSS Modules or plain CSS
- Local mocked data in `src/data/pets.ts`
- Optional OpenAI API route only if time allows
- No database for MVP
- No authentication for MVP

## Commands
Expected commands if using Vite:

```bash
npm install
npm run dev
npm run build
npm run lint
```

If linting is not configured, the minimum verification command is:

```bash
npm run build
```

## Project Structure
Recommended structure:

```text
src/
  App.tsx
  main.tsx
  components/
    Questionnaire.tsx
    ProfileSummary.tsx
    MatchResults.tsx
    PetCard.tsx
    PetDetail.tsx
    AdoptionChecklist.tsx
  data/
    pets.ts
    questions.ts
  lib/
    matching.ts
    explanation.ts
  styles/
    app.css
docs/
  specs/
    pawpromise-mvp.md
```

## Code Style
Prefer explicit, readable domain names over clever abstractions.

Example:

```ts
type EnergyLevel = "calm" | "moderate" | "active";

type Pet = {
  id: string;
  name: string;
  species: "cat" | "dog";
  energyLevel: EnergyLevel;
  idealHome: string[];
  careTimePerDay: "low" | "medium" | "high";
};

function calculateMatchScore(profile: AdopterProfile, pet: Pet): MatchResult {
  const reasons: string[] = [];
  const cautions: string[] = [];
  let score = 50;

  if (profile.energyPreference === pet.energyLevel) {
    score += 15;
    reasons.push("Energy level matches your preferred pace.");
  }

  return { pet, score: Math.min(score, 98), reasons, cautions };
}
```

Conventions:
- Components use PascalCase.
- Utility functions use camelCase.
- Matching logic stays in `src/lib/matching.ts`.
- Mock data stays separate from UI components.
- UI copy should be warm, responsible, and clear.

## Testing Strategy
For a 24-hour solo hackathon, verification should be practical:

Required:
- Build succeeds with `npm run build`.
- Manual demo path works from questionnaire to match detail.
- Matching returns at least 3 pets for common answer combinations.
- No result page should be empty.
- App remains usable on desktop and mobile widths.

Optional if time allows:
- Unit test `calculateMatchScore`.
- Unit test fallback explanation generation.

## Boundaries

Always:
- Keep the MVP flow short and demoable.
- Use mocked pet data if real integrations slow the project down.
- Provide cautious, responsible wording.
- Include risk flags and not only positive match reasons.
- Ensure the app works without AI API access.

Ask first:
- Adding user accounts.
- Adding a real database.
- Adding a shelter API integration.
- Adding payment, donation, or application submission.
- Making medical or behavioral claims.

Never:
- Claim a match guarantees successful adoption.
- Diagnose animal health or behavior issues.
- Store secrets in source code.
- Let the AI output be the only source of matching truth.
- Build social features before the core matching demo works.

## Success Criteria
The MVP is done when:

- A user can complete the questionnaire in under 2 minutes.
- The app generates a clear adopter profile.
- The app recommends at least 3 pets with match scores.
- Each match includes reasons, cautions, and a preparation checklist.
- The product message clearly communicates responsible adoption.
- The demo can be completed live in 3 minutes.
- The app builds successfully.

## Demo Script
1. Start with the problem:
   "Many adoptions fail not because people do not care, but because the match was wrong from the beginning."
2. Show PawPromise:
   "We help adopters make the match before they make the promise."
3. Fill out a lifestyle profile as a busy first-time adopter.
4. Show the generated adopter profile and risk flags.
5. Show top 3 pet matches.
6. Open one pet and explain why it is a strong fit.
7. Point out cautions and the adoption checklist.
8. Close with:
   "PawPromise helps shelters and adopters reduce mismatch, returns, and impulse adoption."

## Not Doing
- Real shelter marketplace: too much integration risk for 24 hours.
- Full adoption application workflow: not needed to prove matching value.
- Login/accounts: slows the demo without improving the core story.
- Chatbot-first interface: less scannable for judges than a guided flow.
- Medical diagnosis: unsafe and outside the product promise.
- Map/location matching: useful later, not core to the MVP.

## Open Questions
- Will the hackathon require a specific API or technology sponsor?
- Will the demo be in English, Chinese, or bilingual?
- Do we want the first version to visually emphasize cats, dogs, or both equally?
- Is AI API access available and reliable during the event?
