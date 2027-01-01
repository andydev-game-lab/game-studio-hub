# Flujo de trabajo en GitHub

## Fuente de verdad
Los Markdown del hub y de cada repositorio de juego contienen el diseño canónico. La Wiki enlaza esos documentos y evita duplicarlos.

## Project de organización
Mantener un único GitHub Project a nivel de la organización AndyDev Game Lab para el portafolio. Cada tarjeta debe conservar su Issue y repositorio de origen. El campo Game permite separar GAME-001, GAME-002 y los proyectos futuros.

Campos compartidos:
- Status: Backlog, Ready, In progress, In review, Blocked, Done.
- Game: GAME-001, GAME-002, etc.
- Phase: Vision, Experience, World, Systems, Content, UX, Audiovisual, Coherence, Demo Scope, Validation, Production.
- Type: Design, Research, Review, Validation, Documentation, Technical.
- Priority: P0, P1, P2, P3.
- Risk: High, Medium, Low.
- Target milestone: gate o entrega correspondiente.

Vistas: Portfolio, By game, By phase, Blocked, High risk y Ready.

## Issues
Crear Issues solo para acciones concretas con resultado verificable. Incluir contexto, documento canónico, resultado esperado, razón, criterios de aceptación y dependencias. No duplicar el backlog completo como Issues.

## Milestones
Crear un milestone por gate o entrega verificable. No asignar fechas arbitrarias. Convención: GAME-001 / G0 — Planning baseline.

## Labels
Convención compartida: type:*, phase:*, priority:*, status:* y risk:*. Mantener el mismo vocabulario entre repositorios.

## Sincronización automática de Wiki
El workflow `.github/workflows/sync-studio-wiki.yml` publica los Markdown de `docs/wiki/` en el repositorio Wiki cuando hay cambios en `main`, y también permite ejecución manual.

Requisito de configuración: crear un secret de repositorio llamado `WIKI_PUSH_TOKEN` en Settings → Secrets and variables → Actions. Debe ser un fine-grained personal access token con acceso al repositorio `game-studio-hub.wiki` y permiso Contents: Read and write. No guardar el token en archivos, commits ni conversaciones.

Hasta que ese secret exista, el workflow no podrá publicar. Tras configurarlo, ejecutar el workflow manualmente una vez y comprobar que el commit aparece en la Wiki.

## Verificación
La documentación de un campo, vista, milestone o label no demuestra que el recurso exista. Confirmar en GitHub su creación, su alcance de organización y los repositorios vinculados antes de declararlo operativo.
