# Studio Methodology

## Mission
Create a small portfolio of distinctive, playable game demos. The target is a demonstrable experience, not a full commercial game.

## Non-negotiable principles
1. **Demo-first:** define what can be played and shown before expanding the concept.
2. **Explicit scope:** list must-have, optional, and excluded work.
3. **One project, one repository:** every demo has an independent private repository.
4. **Common structure:** start from `game-template`; extensions require a documented reason.
5. **Traceability:** record important design and technical decisions.
6. **Living documentation:** update docs when implementation or decisions materially change.
7. **Evidence over assumptions:** mark unknowns and validate risky assumptions with prototypes.

## Lifecycle

`Idea → Research → Design → Prototyping → In development → Completed`

A project may move to `Paused` or `Discarded` from any active stage. Record why and what would be required to resume.

## Gates

| Gate | Stage | Exit criteria |
|---|---|---|
| G0 — Capture | Idea | One-paragraph pitch, player fantasy, initial hook |
| G1 — Concept | Research | Target experience, references, feasibility notes, key risks |
| G2 — Design | Design | Demo objective, scope, core loop, essential systems, acceptance criteria |
| G3 — Playable proof | Prototyping | Core interaction is playable and validates the main assumption |
| G4 — Demo close | Completed | Demo is reproducible, known limitations documented, final build/test evidence recorded |

## Documentation responsibilities
- `PROJECT_MASTER.md`: canonical overview and project metadata.
- `docs/GDD.md`: player experience, mechanics, content, UX, audiovisual direction, scope.
- `docs/SYSTEM_MAP.md`: architecture, systems, dependencies, events and data flow.
- `docs/DECISION_LOG.md`: consequential decisions and their rationale.
- `docs/DESIGN_BACKLOG.md`: design and implementation work.
- `planning/ROADMAP.md`, `MILESTONES.md`, `RISKS.md`: delivery plan and uncertainty.

## Change control
Do not silently change shared template conventions. Propose a change in the hub, explain impact on existing projects, and version the convention. Project-specific additions belong in that project's repository and must be explained in its master document.
