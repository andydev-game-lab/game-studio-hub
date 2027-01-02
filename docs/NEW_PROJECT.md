# Create a New Project

## 1. Register the concept
- Choose the next sequential ID: GAME-001, GAME-002, etc.
- Add a row to PROJECT_REGISTRY.md.
- Write a short pitch, player fantasy, differentiator, and intended demo outcome.
- Keep unrelated concepts outside the active project registry.

## 2. Choose the planning home
- During early concept definition, keep canonical planning files under projects/GAME-NNN/ in the hub.
- When the project is ready to become an independent prototype or production effort, create a private repository under andydev-game-lab from game-template.
- Do not maintain two competing copies. Migrate the canonical files, preserve history where possible, and update registry and Wiki links.

## 3. Initialize documentation
1. Complete PROJECT_MASTER.md and PROJECT_BRIEF.md.
2. Define stages and exit criteria in PLANNING_MASTER.md.
3. Define the bounded demo in docs/GDD.md.
4. Maintain docs/REFERENCES.md and docs/ART_DIRECTION.md as mandatory creative-direction documents.
5. Maintain docs/SYSTEM_MAP.md, docs/DECISION_LOG.md and docs/DESIGN_BACKLOG.md.
6. Add planning/ROADMAP.md, planning/MILESTONES.md, planning/RISKS.md and planning/VALIDATION_PLAN.md.
7. Copy docs/SYSTEM_SPEC_TEMPLATE.md when a system requires a dedicated specification.

The references and art-direction documents may initially contain concise provisional statements and open questions; do not invent settled decisions merely to fill them.

## 4. Automated quality checks
- The game-template repository runs GitHub Actions on pushes and pull requests.
- The workflow checks required baseline files and local Markdown links.
- Resolve failed checks before merging changes.
- Add project-specific automated checks when the project introduces code, assets or build tooling.

## 5. Connect to studio tracking
- Add the game's repository (or its actionable Issues) to the organization-level portfolio Project.
- Set Game, Phase, Type, Priority, Risk and Status consistently.
- Create milestones for meaningful gates, not every small task.
- Add the project to the Wiki directory.

## 6. Review gates
- G0: capture a clear idea.
- G1: validate concept and feasibility.
- G2: approve a bounded demo design.
- G3: prove the central mechanic in a playable prototype.
- G4: close the demo with build instructions, evidence, and known limitations.

## 7. Keep the registry current
Update status, repository link, priority, and demo objective in the hub whenever they change.
