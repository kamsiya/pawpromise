# Implementation Plan: PawPromise MVP

## Overview
PawPromise is a 24-hour hackathon web app for responsible pet adoption matching. The MVP must let a user complete a short lifestyle questionnaire, generate an adopter profile, recommend 3 suitable pets from mocked shelter data, and explain fit reasons, caution points, and adoption preparation steps.

The plan prioritizes a reliable 3-minute demo over broad product scope. The app must work without real shelter integrations, accounts, a database, or AI API access.

## Architecture Decisions
- Use a React + Vite + TypeScript single-page app because it is fast to scaffold, easy to demo, and low-risk for one developer.
- Keep all data local in `src/data/` so the demo is independent of external APIs and network stability.
- Put matching and explanation logic in `src/lib/` so product behavior is testable and separate from UI.
- Use deterministic rules for scoring and explanations first; optional AI enhancement comes only after the core flow works.
- Build vertical slices from questionnaire to results instead of polishing isolated screens first.

## Dependency Graph
```text
Project scaffold
  -> Domain types
      -> Mock pets + questionnaire data
          -> Profile generation + matching logic
              -> App state and flow
                  -> Questionnaire UI
                      -> Results UI
                          -> Pet detail + checklist
                              -> Responsive polish + demo rehearsal
                                  -> Optional AI explanation
```

## Task List

### Phase 1: Foundation
- [ ] Task 1: Scaffold the React/Vite app
- [ ] Task 2: Define domain types, questionnaire data, and mock pets
- [ ] Task 3: Implement profile generation and matching logic

### Checkpoint: Foundation
- [ ] App runs locally with `npm run dev`
- [ ] Build succeeds with `npm run build`
- [ ] Matching logic can return at least 3 ranked pets from mock data

### Phase 2: Core Demo Flow
- [ ] Task 4: Build the app shell and landing/start screen
- [ ] Task 5: Build the lifestyle questionnaire flow
- [ ] Task 6: Build adopter profile and match results
- [ ] Task 7: Build pet detail, match explanation, and adoption checklist

### Checkpoint: Core Flow
- [ ] User can complete questionnaire and reach results
- [ ] Results show 3 recommended pets with scores and reasons
- [ ] User can open a pet detail and see cautions plus checklist
- [ ] Manual demo path works in under 3 minutes

### Phase 3: Demo Quality
- [ ] Task 8: Apply responsive visual design and product copy
- [ ] Task 9: Add demo shortcuts and resilient fallback states
- [ ] Task 10: Run final verification and prepare the live demo script

### Checkpoint: Demo Ready
- [ ] Desktop and mobile layouts are usable
- [ ] Empty/error states do not break the demo
- [ ] App builds successfully
- [ ] Demo story matches the social-value framing

### Stretch Phase
- [ ] Task 11: Add optional AI-personalized explanation

## 24-Hour Timebox Recommendation
- Hours 0-2: Task 1 and Task 2
- Hours 2-5: Task 3
- Hours 5-10: Task 4, Task 5, and Task 6
- Hours 10-13: Task 7
- Hours 13-17: Task 8 and Task 9
- Hours 17-20: Task 10
- Hours 20-24: Buffer, bug fixes, and optional Task 11 only if everything else is stable

## Risks and Mitigations
| Risk | Impact | Mitigation |
|---|---|---|
| Scope creep into full adoption marketplace | High | Keep accounts, applications, maps, and shelter APIs out of MVP |
| AI API instability during demo | High | Deterministic fallback explanations are mandatory |
| Matching feels arbitrary | Medium | Show transparent reasons and caution points, not just scores |
| UI takes too long to polish | Medium | Use a clean single-page flow with reusable cards and simple responsive CSS |
| Mock data feels fake | Medium | Write realistic shelter-style pet profiles and use strong demo copy |
| Solo developer runs out of time | High | Stop after Task 7 if needed; Tasks 8-10 polish, Task 11 stretch |

## Open Questions
- Is the final demo expected to be English, Chinese, or bilingual?
- Will the hackathon require a sponsor API or specific technology?
- Is AI API access available and reliable enough to use in a stretch feature?
- Should the first pet catalog balance cats and dogs equally, or focus on one species for a sharper story?

## Cut Line
If time gets tight, the non-negotiable demo is:
1. Questionnaire
2. Adopter profile
3. 3 pet matches
4. Match reasons and cautions
5. Adoption checklist

Everything else is optional.
