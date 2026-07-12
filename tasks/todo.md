# PawPromise MVP Task List

## Task 1: Scaffold the React/Vite app

**Description:** Create the baseline React + TypeScript project with runnable development and build commands.

**Acceptance criteria:**
- [x] Project has `package.json`, Vite config, TypeScript config, and React entry files.
- [x] `npm run dev` starts the app locally.
- [x] `npm run build` completes successfully.

**Verification:**
- [x] Run `npm install`.
- [x] Run `npm run build`.
- [x] Manual check: default app renders in the browser.

**Dependencies:** None

**Files likely touched:**
- `package.json`
- `index.html`
- `src/main.tsx`
- `src/App.tsx`
- `src/styles/app.css`

**Estimated scope:** Medium: 3-5 files

---

## Task 2: Define domain types, questionnaire data, and mock pets

**Description:** Create the data foundation for the product: adopter answers, pet profiles, questionnaire options, and realistic mocked shelter listings.

**Acceptance criteria:**
- [x] Domain types exist for adopter answers, adopter profile, pets, and match results.
- [x] Questionnaire data includes all required MVP questions from the spec.
- [x] Mock catalog includes at least 8 pets across cats and dogs.
- [x] Each pet includes traits needed for matching and display.

**Verification:**
- [x] Run `npm run build`.
- [x] Manual check: mock data has enough variety for different answer combinations.

**Dependencies:** Task 1

**Files likely touched:**
- `src/types.ts`
- `src/data/questions.ts`
- `src/data/pets.ts`

**Estimated scope:** Medium: 3 files

---

## Task 3: Implement profile generation and matching logic

**Description:** Build deterministic logic that converts questionnaire answers into an adopter profile and ranks pets with transparent reasons and cautions.

**Acceptance criteria:**
- [x] `generateAdopterProfile` returns best-fit type, care capacity, risk flags, and readiness score.
- [x] `calculateMatchScore` returns a score, positive reasons, and caution points for a pet.
- [x] `getTopMatches` returns at least 3 ranked pets for typical answer sets.
- [x] Matching language avoids guaranteed-success claims.

**Verification:**
- [x] Run `npm run build`.
- [x] Manual check: test 2-3 answer objects in code or console and confirm ranked results make sense.

**Dependencies:** Task 2

**Files likely touched:**
- `src/lib/matching.ts`
- `src/lib/explanation.ts`
- `src/types.ts`

**Estimated scope:** Medium: 3 files

---

## Task 4: Build the app shell and landing/start screen

**Description:** Create the top-level app flow, brand treatment, and first screen that frames the social value of PawPromise.

**Acceptance criteria:**
- [x] Landing screen shows the PawPromise name and "Make the match before the promise."
- [x] User can start the questionnaire from the landing screen.
- [x] Top-level app state can move between start, questionnaire, results, and detail views.

**Verification:**
- [x] Run `npm run build`.
- [x] Manual check: click Start and confirm app moves to questionnaire.

**Dependencies:** Task 1

**Files likely touched:**
- `src/App.tsx`
- `src/components/StartScreen.tsx`
- `src/styles/app.css`

**Estimated scope:** Medium: 3 files

---

## Task 5: Build the lifestyle questionnaire flow

**Description:** Implement the short guided questionnaire with selectable answers, progress, and submit behavior.

**Acceptance criteria:**
- [x] User can answer all MVP questions.
- [x] UI shows progress through the questionnaire.
- [x] Submit is available only when required answers are complete.
- [x] Completed answers are passed to profile and matching logic.

**Verification:**
- [x] Run `npm run build`.
- [x] Manual check: complete the questionnaire in under 2 minutes.

**Dependencies:** Task 2, Task 3, Task 4

**Files likely touched:**
- `src/components/Questionnaire.tsx`
- `src/App.tsx`
- `src/styles/app.css`

**Estimated scope:** Medium: 3 files

---

## Task 6: Build adopter profile and match results

**Description:** Show the generated adopter profile, readiness score, risk flags, and top recommended pets.

**Acceptance criteria:**
- [x] Results screen displays adopter profile summary.
- [x] Results screen displays at least 3 pet cards ranked by score.
- [x] Each pet card shows match score, key traits, and top fit reasons.
- [x] User can select a pet for details.

**Verification:**
- [x] Run `npm run build`.
- [x] Manual check: submit a questionnaire and confirm 3 non-empty match cards appear.

**Dependencies:** Task 5

**Files likely touched:**
- `src/components/ProfileSummary.tsx`
- `src/components/MatchResults.tsx`
- `src/components/PetCard.tsx`
- `src/App.tsx`
- `src/styles/app.css`

**Estimated scope:** Medium: 5 files

---

## Task 7: Build pet detail, match explanation, and adoption checklist

**Description:** Create the detailed view that makes PawPromise feel responsible: explain fit, show risks, and provide preparation steps.

**Acceptance criteria:**
- [x] Pet detail shows pet profile, match percentage, reasons, and cautions.
- [x] Detail view includes a "Before you adopt" checklist.
- [x] User can return from detail to results.
- [x] Copy uses cautious responsible language, not guaranteed claims.

**Verification:**
- [x] Run `npm run build`.
- [x] Manual check: open at least 2 pet details and confirm reasons/cautions differ.

**Dependencies:** Task 6

**Files likely touched:**
- `src/components/PetDetail.tsx`
- `src/components/AdoptionChecklist.tsx`
- `src/lib/explanation.ts`
- `src/App.tsx`
- `src/styles/app.css`

**Estimated scope:** Medium: 5 files

---

## Task 8: Apply responsive visual design and product copy

**Description:** Polish the product so it feels demo-ready, warm, credible, and easy to scan on stage.

**Acceptance criteria:**
- [x] Layout works on desktop and mobile widths.
- [x] Cards, buttons, progress, and detail sections have consistent visual styling.
- [x] Pet visuals or portraits are present and do not break layout.
- [x] Copy clearly reinforces responsible adoption and social value.

**Verification:**
- [x] Run `npm run build`.
- [x] Manual check: inspect at desktop and mobile widths.
- [x] Manual check: no text overlaps or unreadable controls.

**Dependencies:** Task 7

**Files likely touched:**
- `src/styles/app.css`
- `src/components/StartScreen.tsx`
- `src/components/PetCard.tsx`
- `src/components/PetDetail.tsx`

**Estimated scope:** Medium: 4 files

---

## Task 9: Add demo shortcuts and resilient fallback states

**Description:** Make the live demo safer by adding quick demo data, reset behavior, and non-breaking fallback states.

**Acceptance criteria:**
- [x] There is a quick-fill or demo scenario path for a busy first-time adopter.
- [x] User can restart the flow without refreshing the page.
- [x] Empty results are handled with a fallback recommendation path.
- [x] Missing pet image or data does not break the UI.

**Verification:**
- [x] Run `npm run build`.
- [x] Manual check: run the demo scenario from start to detail.
- [x] Manual check: restart flow and run a second scenario.

**Dependencies:** Task 7

**Files likely touched:**
- `src/App.tsx`
- `src/components/Questionnaire.tsx`
- `src/lib/matching.ts`
- `src/styles/app.css`

**Estimated scope:** Medium: 4 files

---

## Task 10: Run final verification and prepare the live demo script

**Description:** Verify the full MVP against the spec and prepare the exact route through the app for judging.

**Acceptance criteria:**
- [x] `npm run build` succeeds.
- [x] Demo can be completed live in under 3 minutes.
- [x] Core success criteria from `docs/specs/pawpromise-mvp.md` are met.
- [x] A short pitch script exists for the presentation.

**Verification:**
- [x] Run `npm run build`.
- [x] Manual check: rehearse the demo twice using the same scenario.
- [x] Manual check: confirm no console-breaking runtime errors during the demo path.

**Dependencies:** Task 8, Task 9

**Files likely touched:**
- `docs/demo-script.md`
- `tasks/todo.md`

**Estimated scope:** Small: 1-2 files

---

## Task 11: Add optional AI-personalized explanation

**Description:** Stretch task only. Add AI-assisted wording for match explanations while preserving deterministic fallback behavior.

**Acceptance criteria:**
- [x] App can request AI wording for a selected match when API access is configured.
- [x] App still works fully when no API key is available.
- [x] AI output is constrained to responsible, non-guaranteed adoption language.
- [x] Deterministic score remains the source of truth.

**Verification:**
- [x] Run `npm run build`.
- [x] Manual check: test both with and without API configuration.
- [x] Manual check: AI text does not make medical, behavioral, or guaranteed-success claims.

**Dependencies:** Task 10

**Files likely touched:**
- `src/lib/explanation.ts`
- `src/App.tsx`
- `src/components/PetDetail.tsx`
- Optional API/server file depending on chosen stack

**Estimated scope:** Medium: 3-5 files

---

## Final Definition of Done
- [x] Questionnaire can be completed in under 2 minutes.
- [x] App generates a clear adopter profile.
- [x] App recommends at least 3 pets with match scores.
- [x] Each match includes reasons, cautions, and a preparation checklist.
- [x] Product message clearly communicates responsible adoption.
- [x] Demo can be completed live in under 3 minutes.
- [x] App builds successfully.
