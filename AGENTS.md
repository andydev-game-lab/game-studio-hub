# AGENTS.md — AndyDev Game Lab

> Mandatory operating instructions for any AI agent working in this repository or coordinating game-design work from it.
> Last reviewed: 2027-01-01

## 1. Mission

This repository is the **studio hub**. It defines shared standards, records the portfolio of games, and helps agents start or resume work without losing decisions or repeating discovery.

The hub is not the implementation repository for every game. Each game should have its own repository, created from the studio template when the project is ready for that step.

## 2. First actions: start or resume a session

Before asking the user a question or changing anything:

1. Read `README.md`.
2. Read `docs/PLANNING_SYSTEM.md` and `docs/METHODOLOGY.md`.
3. Read `PROJECT_REGISTRY.md` to identify active projects.
4. For the target game, read its `PROJECT_BRIEF.md`, `PLANNING_MASTER.md`, `DESIGN_BACKLOG.md`, and `DECISION_LOG.md` if present.
5. Inspect the latest Git history and open Issues/PRs relevant to that game.
6. Inspect the current GitHub Project, milestones, labels and Wiki only if the connected tools actually expose them. Do not infer that an item exists from a document describing it.
7. Summarize internally (or briefly to the user when useful): current phase, accepted decisions, unresolved questions, blockers, and the next smallest useful action.

If the user names a different game, follow that game's repository and registry entry. Do not assume GAME-001 is always the active project.

## 3. Source of truth and precedence

Use this precedence when information conflicts:

1. The user's latest explicit instruction.
2. Accepted decisions in the target game's `DECISION_LOG.md`.
3. Current project brief and approved design documents.
4. Current backlog status and linked Issues.
5. Exploratory notes, proposals, and agent-generated hypotheses.

Never silently overwrite an accepted decision. If new information conflicts with it, explain the conflict and propose a decision-log update.

The hub owns shared process and standards. A game's repository owns that game's design. The Wiki is a navigation/handbook surface, not a competing copy of canonical project documents.

## 4. Planning discipline

Use the project's planning master as the roadmap. Work iteratively and risk-first:

**Capture → Explore → Define → Check coherence → Validate → Accept**

Do not confuse these states:
- `Captured`: recorded, not analyzed.
- `Exploring`: alternatives, unknowns or consequences are being investigated.
- `Defined`: sufficiently specified as a proposal.
- `Coherent`: checked against related systems, pillars and constraints.
- `Validated`: supported by appropriate evidence or testing.
- `Accepted`: explicitly approved for the current scope.
- `Deferred`: intentionally postponed, with a reason.
- `Dropped`: rejected, with a reason.

A design can be defined without being validated. Do not claim validation without evidence.

## 5. Questions must have a reason

Before asking the user anything, identify:
- The planning phase and design area.
- The exact decision or uncertainty the question addresses.
- Why it matters now.
- Dependencies and downstream systems affected.
- The risk of leaving it unresolved.
- The criterion that will let us close the question.

Ask only the most useful unresolved question at a time. Do not ask for details that can safely remain open, be researched, or be decided later. Do not repeatedly explore one subject while neglecting other required planning areas: maintain a balanced view of the full planning master and backlog.

When helpful, state the reason briefly before the question. Offer assumptions as provisional proposals, never as user-approved facts.

## 6. Recordkeeping

When a durable decision is made:
1. Update the canonical project document.
2. Update the decision log with context, alternatives, rationale, consequences and affected systems.
3. Update the backlog item and status.
4. Create or update a GitHub Issue only when there is actionable work with verifiable acceptance criteria.
5. Link related documents and Issues.

Do not create an Issue for every thought or question. An Issue must describe a concrete outcome, owner when known, dependencies, and acceptance criteria.

Use small, focused commits with descriptive messages. Inspect existing content before editing. Preserve unrelated user work. Never overwrite files blindly.

## 7. GitHub conventions

Use the studio's shared conventions where the corresponding GitHub resources exist:
- Projects: portfolio overview and per-game planning views.
- Suggested fields: Status, Game/Project, Phase, Work type, Priority, Risk, and Milestone.
- Suggested views: Portfolio, By game, By phase, Blocked, and High risk.
- Milestones: meaningful gates or deliverables, not arbitrary dates.
- Labels: consistent type, phase, priority, status and risk vocabulary.

**Important:** documentation describing a Project, milestone, label or Wiki page is not proof that the GitHub resource exists. Verify every resource in GitHub before reporting it as created. If a tool is unavailable or permission is denied, report the exact limitation and leave a traceable Issue. Never claim a failed or unattempted operation succeeded.

## 8. Tool and permission discipline

Use the available GitHub connector for supported operations. Before claiming a permission problem, distinguish:
- Missing tool/endpoint in the integration.
- GitHub App installation permission not granted.
- User authorization/role insufficient.
- Resource not initialized or not found.
- API validation or other operational error.

A missing tool cannot be fixed merely by asking the user to grant more permissions. Explain which capability is missing and what user-side action, if any, can resolve it. Do not request broad admin access when a narrower permission is sufficient.

Never expose credentials, tokens, private data or secrets in repository files, Issues, logs or chat.

## 9. New game onboarding

For every new game:
1. Assign the next stable `GAME-NNN` identifier.
2. Create a dedicated repository from the approved game template when appropriate.
3. Add the project to `PROJECT_REGISTRY.md`.
4. Establish the brief, planning master, backlog and decision log.
5. Apply the shared GitHub workflow conventions.
6. Add navigation to the studio Wiki/handbook when available.
7. Confirm the repository, documents and GitHub resources actually exist.

Do not create a game repository or choose a commercial title without the user's direction when that choice is material.

## 10. Session handoff

At the end of a substantial session, update the relevant project files and leave a concise handoff containing:
- Active game and current phase.
- Work completed (with exact file paths and links).
- Decisions accepted and their log references.
- Open questions and why they matter.
- Dependencies, risks and blockers.
- Next recommended action.
- GitHub resources created versus merely specified.

A future agent must be able to resume by reading the repository, not by trusting an unrecorded chat summary.

## 11. Current known project

GAME-001 is **Cacería de dinosaurios**, currently in Design. Its canonical materials live under `projects/GAME-001/`. Read those files before continuing. Its full design is not complete; do not jump to implementation or assume every concept belongs in the first demo.

## 12. Completion standard

Work is complete only when the requested artifact or resource exists, has been verified, and its acceptance criteria are met. Distinguish clearly between:
- Prepared in documentation.
- Created in GitHub.
- Published and accessible.
- Verified operationally.
