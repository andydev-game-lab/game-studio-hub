# Flujo de trabajo en GitHub

## Fuente de verdad
Los Markdown del hub y de cada repositorio de juego contienen el diseño canónico. La Wiki enlaza esos documentos y evita duplicarlos.

## Project de organización
Mantener un único GitHub Project a nivel de la organización AndyDev Game Lab para el portafolio. Cada tarjeta debe conservar su Issue y repositorio de origen. El campo Game permite separar GAME-001, GAME-002 y los proyectos futuros.

Campos compartidos:
- Status: Backlog, Ready, In progress, In review, Blocked, Done.
- Game: GAME-001, GAME-002, etc.
- Phase: Vision, Experience, World, Systems, Content, UX, Audiovisual, Coherence, Demo Scope, Validation, Production.
- Work type: Design, Research, Review, Validation, Documentation, Technical.
- Priority: P0, P1, P2, P3.
- Risk: High, Medium, Low.
- Milestone (campo nativo): gate o entrega correspondiente.

Vistas: Portfolio, By game, By phase, Blocked, High risk y Ready.

## Issues
Crear Issues solo para acciones concretas con resultado verificable. Incluir contexto, documento canónico, resultado esperado, razón, criterios de aceptación y dependencias. No duplicar el backlog completo como Issues.

## Milestones
Crear un milestone por gate o entrega verificable. No asignar fechas arbitrarias. Convención: GAME-001 / G0 — Planning baseline.

## Labels
Convención compartida: type:*, phase:*, priority:*, status:* y risk:*. Mantener el mismo vocabulario entre repositorios.

## Sincronización automática de Wiki
El workflow `.github/workflows/sync-studio-wiki.yml` publica los Markdown de `docs/wiki/` en el repositorio Wiki cuando hay cambios en `main`, y también permite ejecución manual.

No requiere secretos ni tokens personales: usa el `GITHUB_TOKEN` temporal que GitHub Actions crea para cada ejecución, con permiso `contents: write` sobre este repositorio y su Wiki.

Al publicar, los enlaces relativos de `docs/wiki/` se convierten en enlaces válidos para la Wiki. Editar siempre `docs/wiki/`, no la Wiki: la siguiente sincronización reemplaza las páginas con el mismo nombre.

## Verificación
La documentación de un campo, vista, milestone o label no demuestra que el recurso exista. Confirmar en GitHub su creación, su alcance de organización y los repositorios vinculados antes de declararlo operativo.
