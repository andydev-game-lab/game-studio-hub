# Modelo operativo de proyectos — AndyDev Game Lab

> Norma transversal para organizar, planificar y dar seguimiento a varios juegos en paralelo. Este documento define la arquitectura común; cada juego conserva su diseño y decisiones.

## 1. Arquitectura de repositorios

### game-studio-hub — nivel estudio
Es la fuente de verdad de:
- Registro de proyectos e identificadores GAME-NNN.
- Metodología, convenciones, plantillas y políticas compartidas.
- Índice del portafolio, enlaces y estado de alto nivel.
- Decisiones que afectan a más de un juego.
- Documentación de incorporación y coordinación entre proyectos.

No debe convertirse en el repositorio de código de todos los juegos ni en una copia completa de sus documentos.

### Repositorio de cada juego
Cuando un proyecto esté listo para independizarse, tendrá un repositorio propio, creado desde game-template. Ahí vivirán su brief, diseño, backlog, decisiones, riesgos, validaciones, código y entregables. El hub conserva el registro y los enlaces.

Mientras un concepto todavía se encuentra en definición y no tiene repositorio individual, sus documentos pueden vivir temporalmente en projects/GAME-NNN/ dentro del hub. La migración al repositorio individual debe preservar el historial y actualizar enlaces; no se debe duplicar indefinidamente la fuente de verdad.

## 2. Estructura canónica de un proyecto

    PROJECT_MASTER.md          # portada, estado, alcance, enlaces y handoff
    PROJECT_BRIEF.md           # visión, fantasía, pilares y demo objetivo
    PLANNING_MASTER.md         # etapas, gates, criterios de salida
    DESIGN_BACKLOG.md          # temas, preguntas y trabajo de diseño
    docs/
      GDD.md                   # diseño consolidado cuando haya madurez suficiente
      SYSTEM_MAP.md            # sistemas, dependencias y flujos
      DECISION_LOG.md          # decisiones aceptadas y reemplazadas
      GLOSSARY.md              # vocabulario propio cuando sea necesario
    planning/
      ROADMAP.md               # secuencia de trabajo
      MILESTONES.md            # gates/entregables verificables
      RISKS.md                 # riesgos, impacto y mitigación
      VALIDATION_PLAN.md       # hipótesis, pruebas y evidencia
    systems/
      <system-name>/
        SYSTEM_SPEC.md         # propósito, reglas, estados, interfaces y aceptación
        DECISIONS.md           # decisiones locales del sistema, si se justifican

No crear documentos vacíos para aparentar avance. Los documentos opcionales nacen cuando existe contenido que mantener. El backlog es un índice de diseño; Issues son unidades de trabajo accionables, no una copia de cada fila.

## 3. GitHub Project de la organización

Mantener un único GitHub Project de nivel organización para el portafolio de AndyDev Game Lab. Debe poder reunir trabajo de todos los repositorios de juegos sin mezclar sus fuentes de verdad. Cada tarjeta debe conservar su repositorio y Issue de origen.

### Campos
| Campo | Tipo / valores |
|---|---|
| Status | Backlog, Ready, In progress, In review, Blocked, Done |
| Game | GAME-001, GAME-002, ... |
| Phase | Vision, Experience, World, Systems, Content, UX, Audiovisual, Coherence, Demo Scope, Validation, Production |
| Work type | Design, Research, Review, Validation, Documentation, Technical |
| Priority | P0, P1, P2, P3 |
| Risk | High, Medium, Low |
| Milestone (campo nativo) | Milestone / gate correspondiente |

Los campos Game y Phase deben permitir filtrar y agrupar trabajo de distintos juegos. No inventar fechas objetivo: solo añadir fechas cuando exista estimación y razón de calendario.

### Vistas
1. Portfolio — todos los juegos, agrupados por Game y Status.
2. By game — vista filtrada por juego, reutilizable mediante filtros.
3. By phase — trabajo agrupado por etapa de diseño.
4. Blocked — elementos con Status = Blocked.
5. High risk — elementos con Risk = High.
6. Ready — trabajo que cumple dependencias y puede comenzar.

### Reglas de uso
- El Project es la vista transversal de seguimiento; no sustituye los documentos canónicos.
- Incorporar Issues que describan resultados concretos y verificables. No convertir cada idea en tarjeta.
- Usar milestones para gates o entregas significativas, no para temas diminutos.
- Las etiquetas compartidas deben seguir el vocabulario de docs/PLANNING_SYSTEM.md.
- Cada Issue debe incluir contexto, resultado esperado, criterios de aceptación, dependencias y enlaces a documentación.
- Una tarjeta Done requiere evidencia o confirmación del resultado; no basta con que la conversación haya terminado.

## 4. Wiki del estudio

La Wiki es el manual de navegación y operación. No debe duplicar briefs, GDDs ni backlogs. Sus páginas estables son:

- Home — propósito, enlaces rápidos, estado del portafolio y cómo empezar.
- Studio Methodology — ciclo de vida, gates y estados de madurez.
- Project Directory — índice de juegos y acceso a sus repositorios.
- Planning Workflow — captura, exploración, decisión, documentación y validación.
- GitHub Workflow — Projects, Issues, milestones, labels y vistas.
- Decision Policy — cuándo una idea se convierte en decisión aceptada.
- Templates — enlaces a la plantilla vigente y a las convenciones.

Cada página debe enlazar al documento canónico del hub o al repositorio del juego. Si un procedimiento cambia, actualizar primero la fuente canónica y después su página de navegación.

## 5. Flujo de trabajo por sesión

1. Identificar el juego por su ID; nunca asumir que el proyecto activo es GAME-001.
2. Leer brief, plan maestro, backlog y decision log del juego.
3. Elegir una pregunta o tarea por su impacto, riesgo y dependencias.
4. Explorar alternativas; distinguir hipótesis, propuestas y decisiones.
5. Actualizar los documentos canónicos afectados.
6. Registrar en el decision log solo decisiones explícitamente aceptadas.
7. Crear o actualizar un Issue si queda trabajo verificable.
8. Sincronizar la tarjeta del Project y sus campos.
9. Cerrar la sesión con estado actual, enlaces, decisiones, bloqueos y siguiente paso.

## 6. Estados de madurez del diseño

Captured → Exploring → Defined → Coherent → Validated → Accepted

- Captured: idea registrada.
- Exploring: alternativas e implicaciones en análisis.
- Defined: propuesta suficientemente especificada.
- Coherent: revisada frente a pilares, sistemas y dependencias.
- Validated: respaldada por prueba o evidencia.
- Accepted: aprobada explícitamente para el alcance actual.
- Deferred / Dropped: pospuesta o descartada con motivo.

No confundir estado de madurez del diseño con Status operativo de GitHub Project. Por ejemplo, un tema puede estar Defined y seguir en Backlog.

## 7. Incorporación de un juego nuevo

1. Asignar el siguiente ID secuencial.
2. Registrar el juego en PROJECT_REGISTRY.md.
3. Crear su entrada temporal de planificación o repositorio desde game-template, según su madurez.
4. Completar brief, plan maestro, backlog y registro de decisiones.
5. Añadir el repositorio al Project de la organización y aplicar los campos compartidos.
6. Crear milestones solo para gates reales.
7. Añadir el enlace al Project Directory de la Wiki.
8. Verificar que los documentos, repositorio, tarjeta y enlaces existen.

## 8. Criterio de listo

La estructura del estudio se considera operativa cuando:
- Existe un hub con registro y convenciones compartidas.
- La plantilla define la misma estructura base para cada juego.
- La Wiki navega hacia fuentes canónicas sin duplicarlas.
- El Project de organización tiene campos y vistas comunes.
- Los repositorios de juegos se pueden planificar en paralelo mediante Game ID.
- Cada agente puede retomar un juego leyendo sus documentos y su historial, sin depender del chat.
