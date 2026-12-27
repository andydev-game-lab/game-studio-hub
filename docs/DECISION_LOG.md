# Studio Decision Log

Record decisions that affect more than one project or define a studio-wide convention. Project-specific decisions belong in each project's `docs/DECISION_LOG.md`.

## ADR index

| ID | Decision | Status |
|---|---|---|
| ADR-ST-001 | Use GitHub as source of truth and Slack as coordination | Accepted |
| ADR-ST-002 | One private repository per demo, created from a shared template | Accepted |
| ADR-ST-003 | Keep a stable baseline template; document project-specific extensions | Accepted |

---

## ADR-ST-001 — GitHub as source of truth

- **Status:** Accepted
- **Context:** Chat history and free collaboration tools are not reliable long-term project archives.
- **Decision:** Store canonical documentation, plans, and project history in GitHub. Use Slack/chat for discussion and coordination.
- **Consequences:** Decisions and durable outcomes must be transferred to the relevant repository.

## ADR-ST-002 — One private repository per demo

- **Status:** Accepted
- **Context:** Demos need independent version history, scope, and delivery.
- **Decision:** Each demo receives a private repository under `andydev-game-lab`, named `game-<slug>`, created from `game-template`.
- **Consequences:** The hub maintains the registry; project code and detailed docs remain in the project repository.

## ADR-ST-003 — Stable shared template

- **Status:** Accepted
- **Context:** Consistent documentation improves navigation and reduces setup overhead.
- **Decision:** New projects use the canonical template. Structural additions are allowed only when justified and documented in `PROJECT_MASTER.md`.
- **Consequences:** Shared template changes require review and should not silently break existing projects.
