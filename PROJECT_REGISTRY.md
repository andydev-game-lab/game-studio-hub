# Project Registry

The registry tracks the studio's demo projects. Update it whenever a project is created or its status changes.

## Status definitions

| Status | Meaning |
|---|---|
| Idea | Captured, not yet evaluated |
| Research | Feasibility, references, and constraints are being explored |
| Design | Concept and core design are being defined |
| Prototyping | Building and testing the smallest playable proof |
| In development | Demo scope is approved and implementation is underway |
| Paused | Temporarily inactive; next restart condition is documented |
| Completed | Demo objective and exit criteria were met |
| Discarded | Stopped intentionally; reason recorded |

## Projects

| ID | Project | Repository | Status | Priority | Demo objective |
|---|---|---|---|---|---|
| GAME-001 | Cacería de dinosaurios (nombre de trabajo) | Pending — slug and project repository not yet created | Design | Unranked | Capture and refine the concept; define a bounded playable demo. |

## Rules
- Assign sequential IDs: `GAME-001`, `GAME-002`, etc. Never reuse an ID.
- Each demo gets its own private repository created from [game-template](https://github.com/andydev-game-lab/game-template).
- Every project must maintain `docs/REFERENCES.md` and `docs/ART_DIRECTION.md` as baseline creative-direction documents.
- Keep this table concise; detailed context belongs in each project's `PROJECT_MASTER.md`.
- Do not add Kaiju/IKARO to this initial registry.
