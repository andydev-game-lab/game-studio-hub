# Sistema de planificación — AndyDev Game Lab

> Estándar transversal para planificar varios juegos. Cada proyecto conserva su identidad, backlog y decisiones; el hub coordina la metodología y el portafolio.

## Principios

1. GitHub es la fuente de verdad; las conversaciones sirven para explorar y decidir, pero los resultados duraderos se registran.
2. Cada juego tiene un ID estable, un repositorio propio y una página de entrada en el registro del estudio.
3. No mezclar ideas de juegos distintos en un backlog de proyecto.
4. Separar ideas capturadas, decisiones aceptadas, tareas accionables y pruebas de validación.
5. Ninguna pregunta de planificación se hace sin una razón: debe cerrar una decisión, reducir un riesgo, aclarar una dependencia o satisfacer un criterio de salida.
6. No considerar una etapa completa por cantidad de documentos; se completa por criterios verificables.
7. La planificación es iterativa: las revisiones pueden reabrir decisiones previas.

## Arquitectura de información

### Repositorio hub

Responsable de:
- Metodología común del estudio.
- Registro de juegos y estado general.
- Plantillas y convenciones compartidas.
- Vista de portafolio y enlaces a repositorios de proyecto.
- Decisiones que afectan a más de un juego.

### Repositorio individual de cada juego

Responsable de:
- Visión y brief del juego.
- Plan maestro de diseño y etapas.
- Backlog de diseño específico.
- GDD y mapa de sistemas.
- Especificaciones por sistema.
- Registro de decisiones del juego.
- Riesgos, hitos y validaciones.
- Issues accionables del proyecto.

## Estructura recomendada por juego

```text
PROJECT_MASTER.md
PROJECT_BRIEF.md
PLANNING_MASTER.md
DESIGN_BACKLOG.md
docs/
  GDD.md
  SYSTEM_MAP.md
  DECISION_LOG.md
  GLOSSARY.md
planning/
  ROADMAP.md
  MILESTONES.md
  RISKS.md
  VALIDATION_PLAN.md
systems/
  <system-name>/
    SYSTEM_SPEC.md
    DECISIONS.md
```

Los documentos se crean cuando el contenido lo justifica. No se deben crear archivos vacíos para aparentar avance.

## Wiki del estudio

La Wiki debe ser una capa de navegación y conocimiento, no una segunda copia de cada documento.

Páginas recomendadas:
- Home: propósito, enlaces rápidos y juegos activos.
- Studio-Methodology: ciclo de diseño, estados y gates comunes.
- Project-Directory: índice de juegos y enlaces a sus repositorios.
- Planning-Workflow: cómo se capturan ideas, se deciden y se validan.
- GitHub-Workflow: uso de Issues, Projects, milestones y labels.
- Decision-Policy: cuándo una conversación se convierte en decisión.
- Templates: enlaces a plantillas vigentes.

Cada página debe enlazar al documento canónico en el repositorio cuando exista. Evitar duplicar contenido que luego pueda divergir.

## Flujo de planificación

1. Capturar la idea en el backlog del juego correcto.
2. Identificar qué decisión o pregunta necesita resolverse.
3. Explicar por qué importa y qué decisiones dependen de ella.
4. Explorar alternativas y consecuencias.
5. Registrar la conclusión como hipótesis, decisión o pregunta abierta.
6. Actualizar documentos y dependencias afectadas.
7. Revisar el criterio de salida de la etapa.
8. Crear un Issue solo si queda trabajo concreto, verificable y rastreable.
9. Validar mediante evidencia cuando la pregunta no pueda resolverse solo con diseño.
10. Revisar periódicamente coherencia entre sistemas y etapas.

## Política de preguntas de diseño

Antes de preguntar, el asistente debe identificar internamente:
- Área y etapa del plan a la que pertenece.
- Decisión que se intenta resolver.
- Motivo por el que esa decisión importa.
- Sistemas o documentos que dependen de ella.
- Criterio de salida que ayuda a satisfacer.

En la conversación, explicar el propósito de la pregunta en una frase breve cuando no sea evidente. No abrir varias ramas nuevas si hay una pregunta bloqueante pendiente. Mantener un registro de preguntas abiertas y volver a ellas en la revisión correspondiente.

## Uso de GitHub

### Issues
Usar Issues para trabajo accionable, no para almacenar cada idea.
Formato de título recomendado:
- `[DESIGN][WORLD] Definir distribución de flora prehistórica`
- `[REVIEW][SYSTEMS] Revisar dependencias entre rastreo y diario`
- `[VALIDATION][FAUNA] Probar lectura de rastros`

El cuerpo debe incluir:
- Contexto y enlace al documento canónico.
- Resultado esperado.
- Motivo / riesgo que resuelve.
- Criterios de aceptación.
- Dependencias.
- Preguntas abiertas, si las hay.

### Projects
Usar un GitHub Project por portafolio o por juego cuando el volumen lo justifique. Campos recomendados:
- Status: Backlog, Ready, In progress, In review, Blocked, Done.
- Game: GAME-001, GAME-002, etc.
- Phase: Vision, Experience, World, Systems, Content, UX, Audiovisual, Coherence, Demo Scope, Validation, Production.
- Work type: Design, Research, Review, Validation, Documentation, Technical.
- Priority: P0, P1, P2, P3.
- Risk: High, Medium, Low.
- Milestone (campo nativo).

No duplicar el backlog completo como tarjetas; incorporar Issues que tengan una acción y resultado comprobable.

### Milestones
Crear milestones por gate o entrega verificable, no por cada tema pequeño. Convención:
- `GAME-001 / G0 — Planning baseline`
- `GAME-001 / G1 — Vision approved`
- `GAME-001 / G2 — Player experience defined`
- `GAME-001 / G3 — World and ecology defined`
- `GAME-001 / G4 — Core systems specified`
- `GAME-001 / G5 — Content and UX defined`
- `GAME-001 / G6 — Coherence review passed`
- `GAME-001 / G7 — Demo scope approved`
- `GAME-001 / G8 — Critical assumptions validated`

Para otros juegos, sustituir el ID. No asignar fechas de vencimiento hasta que exista una estimación y una razón de calendario.

### Labels
Mantener un vocabulario compartido entre repositorios:
- Type: `type:design`, `type:research`, `type:review`, `type:validation`, `type:documentation`, `type:technical`.
- Phase: `phase:vision`, `phase:experience`, `phase:world`, `phase:systems`, `phase:content`, `phase:ux`, `phase:audiovisual`, `phase:coherence`, `phase:demo-scope`, `phase:validation`.
- Priority: `priority:p0`, `priority:p1`, `priority:p2`, `priority:p3`.
- State / risk: `status:blocked`, `risk:high`, `risk:medium`, `risk:low`.

Usar labels nativos de GitHub solo cuando no exista una etiqueta semántica equivalente. No crear labels redundantes.

## Cadencia de revisión

- Al cerrar una sesión de diseño: actualizar backlog y documentos afectados.
- Al cerrar un bloque: revisar criterios de salida y dependencias.
- Al cerrar una etapa: realizar revisión de coherencia y registrar el resultado.
- Antes de aprobar el alcance de demo: revisar todos los sistemas que lo soportan.
- Tras una prueba: registrar evidencia, resultado y decisiones reabiertas.

## Estados de madurez

Captured → Exploring → Defined → Coherent → Validated → Accepted.

Deferred y Dropped son salidas explícitas. Defined no equivale a Validated; Accepted indica aprobación de alcance, no prueba técnica.

## Criterio de calidad del proceso

La planificación funciona si:
- Se puede explicar por qué existe cada pregunta.
- Ningún sistema importante queda olvidado.
- Las dependencias son visibles.
- Las ideas no se confunden con decisiones.
- Las contradicciones se registran y resuelven.
- El alcance de demo se deriva de la visión y la evidencia.
- Los proyectos pueden avanzar de forma independiente sin perder estándares comunes.
