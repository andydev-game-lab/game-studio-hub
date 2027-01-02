# Plantillas y estructura

## Plantilla canónica
Los repositorios individuales deben partir de [game-template](https://github.com/andydev-game-lab/game-template). Las extensiones específicas deben justificarse en PROJECT_MASTER.md.

## Documentos por juego
- PROJECT_MASTER.md — portada, estado, alcance, enlaces y handoff.
- PROJECT_BRIEF.md — visión, fantasía, pilares y objetivo de demo.
- PLANNING_MASTER.md — etapas, gates y criterios de salida.
- DESIGN_BACKLOG.md — ideas, preguntas y temas de diseño.
- docs/REFERENCES.md — referencias e inspiraciones concretas, análisis y adaptación propia. Obligatorio.
- docs/ART_DIRECTION.md — identidad visual, reglas de arte y referencias visuales. Obligatorio.
- docs/GDD.md — diseño consolidado cuando exista suficiente madurez.
- docs/SYSTEM_MAP.md — relaciones y dependencias.
- docs/DECISION_LOG.md — decisiones aceptadas y reemplazadas.
- planning/ROADMAP.md — secuencia de trabajo.
- planning/MILESTONES.md — entregables verificables.
- planning/RISKS.md — riesgos y mitigaciones.
- planning/VALIDATION_PLAN.md — hipótesis y pruebas.
- docs/SYSTEM_SPEC_TEMPLATE.md — plantilla reutilizable para especificar sistemas.
- systems/<system-name>/SYSTEM_SPEC.md — especificación concreta de un sistema.

## Criterio de uso
Las referencias documentan qué se estudia, qué se adapta, qué se transforma y qué se evita. La dirección artística documenta la identidad propia y las reglas visuales que deben mantenerse. No se debe confundir una referencia con una decisión aprobada ni copiar assets ajenos.

La plantilla incluye validación automática de documentos obligatorios y enlaces Markdown locales mediante GitHub Actions en pushes y pull requests.

No crear archivos vacíos. Los dos documentos obligatorios pueden comenzar con un resumen provisional y preguntas abiertas, pero deben existir desde la línea base del proyecto.

## Modelo operativo
Consulta [el modelo operativo del estudio](../PROJECT_OPERATING_MODEL.md) para la arquitectura multi-juego, el Project de organización y las reglas de coordinación.
