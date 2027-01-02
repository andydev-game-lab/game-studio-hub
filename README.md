# AndyDev Game Lab — Studio Hub

Central source of truth for the studio's prototype and demo projects.

## Repositories
- **Project registry and studio standards:** this repository.
- **Canonical project template:** [game-template](https://github.com/andydev-game-lab/game-template).
- **Individual projects:** one private repository per demo, created from the template when the project is ready to separate.

## Start here
1. Review [the methodology](docs/METHODOLOGY.md).
2. Review the [multi-project planning system](docs/PLANNING_SYSTEM.md).
3. Review the [project operating model](docs/PROJECT_OPERATING_MODEL.md) for the shared structure, organization Project, Wiki and parallel planning rules.
4. For GAME-001, follow the [design planning master plan](projects/GAME-001/PLANNING_MASTER.md).
5. Check the [project registry](PROJECT_REGISTRY.md).
6. Follow [New Project](docs/NEW_PROJECT.md) to create a project.
7. Use the canonical structure in game-template.

## Studio Gallery
The repository includes **Studio Gallery**, a local visual explorer for the studio graph, active projects, Markdown documents and image assets.

Run it with Node.js 20 or newer:

```powershell
npm run gallery
```

Open http://localhost:4173/studio-gallery/. No dependency installation is required. See [the Studio Gallery guide](studio-gallery/README.md).

## Scope
The initial portfolio covers small, independently scoped playable demos/prototypes.

## Principles
- GitHub is the source of truth; chat tools are for discussion and coordination.
- Every project has a clear demo objective and explicit out-of-scope list.
- Keep the shared template stable. Project-specific structural extensions must be documented and justified.
- Record consequential design and technical decisions.

## AI agent onboarding
Before starting or resuming work, every AI agent must read [AGENTS.md](AGENTS.md). It defines the required onboarding sequence, source-of-truth rules, planning discipline, GitHub conventions, and session handoff format.
