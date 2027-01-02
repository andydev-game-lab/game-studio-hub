# Studio Gallery

Visual explorer for AndyDev Game Lab. It provides a navigable studio graph, project galleries, Markdown previews and a visual asset library.

## Run locally

Requirements: Node.js 20 or newer. No npm install is required.

```powershell
npm run gallery
```

Then open http://localhost:4173/studio-gallery/.

The server regenerates `studio-gallery/catalog.json` from the repository every time it starts. It indexes Markdown documents and image assets under the studio repository, so new files appear automatically after restarting the server. Use the refresh control in the UI to reload the current catalog.

## Update the catalog manually

```powershell
npm run gallery:catalog
```

## Current scope

- Studio overview and project tree.
- Interactive graph of the studio's main branches.
- Project detail pages with document and image galleries.
- Searchable Markdown document index and in-app previews.
- Automatically discovered repository image assets.

The first catalog includes GAME-001 and the parked ideas listed in `IDEAS_BACKLOG.md`. Ideas remain separate from active projects.
