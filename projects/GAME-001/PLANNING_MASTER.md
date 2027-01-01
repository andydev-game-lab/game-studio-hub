# GAME-001 — Plan maestro de diseño

> **Estado:** Propuesta de trabajo para la etapa de planeación. No autoriza comenzar producción ni convierte las ideas registradas en requisitos aprobados.
>
> **Propósito:** definir de forma ordenada la experiencia, los sistemas, las mecánicas, el contenido y sus relaciones; revisar la coherencia del conjunto; corregir lo necesario; y validar las hipótesis importantes antes de aprobar el alcance de la demo.

## 1. Enfoque de trabajo

Se utilizará un proceso **iterativo e incremental inspirado en el modelo espiral**, adaptado al diseño de videojuegos.

No será una secuencia rígida en la que un tema se cierra para siempre. Primero se obtiene una definición suficiente de cada área; después se revisa el diseño completo, se detectan contradicciones, dependencias y riesgos, y se vuelve a los temas que necesiten cambios. Las iteraciones se repiten hasta que el diseño tenga coherencia suficiente y sus hipótesis críticas puedan validarse.

El proceso combina:
- **Descomposición por áreas:** trabajar por bloques de diseño para no mezclar todas las decisiones.
- **Iteración espiral:** definir, revisar riesgos, contrastar con el resto del juego y corregir.
- **Puertas de salida (gates):** no avanzar a la siguiente etapa de aprobación sin cumplir criterios explícitos.
- **Trazabilidad:** cada idea, decisión, pregunta, dependencia y validación debe tener registro.
- **Prototipado orientado a riesgos:** cuando una afirmación no pueda resolverse en papel, se especifica una prueba pequeña para comprobarla más adelante.

El objetivo no es documentar por documentar. Cada documento debe ayudar a tomar decisiones, detectar problemas o preparar una validación.

## 2. Estados de definición

| Estado | Significado |
|---|---|
| Captured | Idea registrada, todavía vaga. |
| Exploring | Se comparan posibilidades y se aclaran implicaciones. |
| Defined | Comportamiento, reglas, límites y casos relevantes descritos. |
| Coherent | Revisado contra pilares, sistemas y experiencia relacionados; sin contradicciones conocidas sin registrar. |
| Validated | Una prueba, prototipo, investigación o evidencia confirmó la hipótesis indicada. |
| Accepted | Diseño aprobado para el proyecto o para el alcance de la demo. |
| Deferred | Se conserva, pero se pospone conscientemente. |
| Dropped | Se descarta y se registra la razón. |

**Defined no significa Validated.** Un sistema puede estar descrito y aun así ser inviable, aburrido, demasiado costoso o contradictorio al probarlo.

## 3. Etapas del plan

### Etapa 0 — Preparación y línea base
**Objetivo:** establecer cómo se organizará el diseño y qué documentos serán la referencia oficial.
- Confirmar propósito, condición de demo y límites conocidos.
- Inventariar ideas; separar acuerdos, hipótesis, alternativas y preguntas.
- Identificar dependencias y duplicados sin perder información.
- Definir plantillas para sistemas y mecánicas.
**Entregables:** plan maestro, brief, backlog consolidado, decision log y glosario cuando sea útil.
**Salida:** existe una fuente de verdad y sabemos qué está definido, provisional y pendiente.

### Etapa 1 — Visión e identidad
**Objetivo:** definir qué experiencia hace especial al juego y qué no pretende ser.
- Fantasía del jugador, rol del protagonista y gancho principal.
- Pilares, tono, atmósfera y referencias.
- Libertad, relación entre cacería, exploración, supervivencia y descubrimiento.
- Experiencias que el juego debe producir y experiencias que debe evitar.
**Entregables:** visión resumida, pilares observables, principios, antiobjetivos y preguntas abiertas.
**Salida:** podemos explicar qué experiencia ofrece GAME-001 y evaluar propuestas contra sus pilares.

### Etapa 2 — Experiencia del jugador y bucles
**Objetivo:** definir qué hace el jugador, por qué y cómo se conectan sus actividades.
- Bucle principal y bucles secundarios.
- Expediciones cortas, medias y largas.
- Preparación, viaje, exploración, encuentro, cacería y regreso.
- Objetivos personales, encargos opcionales y descubrimientos.
- Recompensas, ritmo, tensión, descanso y fricción.
- Convivencia entre cacería metódica y arcade.
**Entregables:** diagramas de bucles, escenarios de uso, mapa de actividades y criterios de experiencia.
**Salida:** los bucles se entienden y no obligan a seguir una campaña incompatible con la libertad del proyecto.

### Etapa 3 — Mundo, ecología y exploración
**Objetivo:** definir las reglas del territorio antes de detallar cada criatura o ubicación.
- Geografía, islas, océano, biomas, clima, relieve y agua.
- Flora moderna y prehistórica, distribución y coherencia ecológica.
- Fauna, relaciones entre especies, zonas de actividad y rutas.
- Exploración terrestre, acuática, vertical y subterránea.
- Senderos evidentes, rutas ocultas, puntos de interés, ruinas y vestigios.
- Misterio ambiental, pistas y descubrimiento no dirigido.
- Persistencia y cambios del mundo.
**Entregables:** documento del mundo, mapa conceptual de biomas, modelo ecológico de alto nivel, categorías de puntos de interés y registro de incertidumbres.
**Salida:** el mundo tiene reglas compatibles y ofrece motivos para explorar sin depender de marcadores obligatorios.

### Etapa 4 — Sistemas y mecánicas
**Objetivo:** especificar cada sistema por separado y sus interacciones.
Áreas candidatas, sujetas a priorización:
- Movimiento, interacción y cámara.
- Observación, rastreo y conocimiento.
- Fauna, comportamiento, percepción y memoria.
- Cacería, armas, munición y daño anatómico.
- Flora, recolección y recursos.
- Inventario, equipo, peso y almacenamiento.
- Supervivencia, crafting y campamentos.
- Vehículos terrestres y acuáticos.
- Navegación y mapa.
- Comerciantes, economía e información.
- Patrullas humanas, detección e investigación.
- Diario, fotografías y coleccionables narrativos.
- Clima, iluminación, audio, guardado y persistencia.

Cada ficha de sistema debe incluir: propósito; alcance y exclusiones; entidades, estados y datos; reglas y ciclo; entradas, salidas y eventos; interacciones; casos límite; feedback; persistencia; riesgos; y criterios de aceptación.
**Entregables:** fichas de sistema, diagramas útiles, tabla de interacciones y backlog de preguntas/riesgos.
**Salida:** los sistemas esenciales están descritos para analizar su comportamiento y dependencias.

### Etapa 5 — Contenido y catálogo
**Objetivo:** definir qué contenido necesita el diseño y cómo se organiza.
- Especies y roles ecológicos; variantes y ejemplares distintivos.
- Armas, herramientas, munición y equipo.
- Materiales, recursos, recetas y construcciones.
- Vehículos, piezas, combustible y módulos.
- Comerciantes, inventarios y bienes.
- Biomas, ubicaciones, estructuras y coleccionables.
- Audio, música y señales ambientales.
**Entregables:** catálogos iniciales, reglas de variación/distribución, matrices de contenido y lista mínimo/opcional/futuro.
**Salida:** el contenido responde a reglas de diseño y no es una lista arbitraria.

### Etapa 6 — UX, interfaz y comunicación
**Objetivo:** definir cómo el jugador entiende el mundo y los sistemas sin perder inmersión.
- HUD, inventario, equipo y preparación.
- Mapa, orientación, diario y conocimiento progresivo.
- Feedback de rastros, heridas y comportamiento.
- Comerciantes, encargos, documentos, fotografías y hallazgos.
- Controles, accesibilidad y opciones.
- Información conocida, desconocida o inferible por el jugador.
**Entregables:** flujos, wireframes, reglas de feedback y legibilidad.
**Salida:** el jugador interpreta lo que ocurre sin recibir información omnisciente ni instrucciones que contradigan la exploración libre.

### Etapa 7 — Dirección audiovisual
**Objetivo:** conectar identidad visual y sonora con el diseño del mundo.
- Pixel art: escala, resolución, cámara, paleta y legibilidad.
- Siluetas y lenguaje visual de flora, fauna y estructuras.
- Animación, iluminación, clima, partículas y ambiente.
- Paisajes sonoros, señales espaciales, música y transiciones.
- Presentación de ruinas, documentos y tecnología.
**Entregables:** guía visual/sonora, referencias clasificadas y recursos representativos.
**Salida:** la presentación comunica la identidad y respeta la lógica del mundo.

### Etapa 8 — Revisión de coherencia integral
**Objetivo:** revisar el diseño como un único juego, no como documentos aislados.
- Pilares frente a mecánicas: ¿cada sistema sostiene la experiencia?
- Sistemas entre sí: ¿hay reglas incompatibles o dependencias ausentes?
- Mundo frente a ecología: ¿flora, fauna, clima y geografía son coherentes?
- Economía frente a progresión: ¿costes y recompensas conservan decisiones interesantes?
- Exploración frente a UX: ¿la interfaz ayuda sin dirigir en exceso?
- Misterio frente a libertad: ¿las pistas invitan a interpretar sin imponer campaña?
- Alcance frente a recursos y rendimiento: ¿se puede construir lo definido?
- Casos límite: ¿qué pasa cuando el jugador ignora, rompe o combina sistemas?
**Entregables:** matriz de coherencia, contradicciones priorizadas, riesgos actualizados y cambios propuestos.
**Salida:** no quedan contradicciones críticas ocultas; los conflictos abiertos tienen impacto y plan de resolución.

### Etapa 9 — Alcance de demo y criterios de aceptación
**Objetivo:** decidir qué parte del diseño se construirá realmente.
- Objetivo demostrable y experiencia mínima jugable.
- Sistemas imprescindibles y versiones simplificadas.
- Contenido representativo y exclusiones explícitas.
- Dependencias, orden de implementación y riesgos técnicos.
- Criterios de aceptación observables y condiciones de cierre.
**Entregables:** GDD de demo, alcance Must/Should/Could/Won't, hitos, criterios y riesgos.
**Salida:** la demo tiene un alcance acotado, demostrable y compatible con la visión.

### Etapa 10 — Validación y cierre de diseño
**Objetivo:** comprobar en la práctica las partes más importantes antes de comprometer la producción.
- Identificar hipótesis de alto riesgo.
- Diseñar prototipos pequeños y definir evidencia que confirme o refute cada hipótesis.
- Probar legibilidad, diversión, ritmo, rendimiento y coherencia.
- Comparar resultados con criterios de aceptación.
- Actualizar sistemas, alcance y riesgos; iterar donde las pruebas invaliden decisiones.
**Entregables:** registro de pruebas, evidencias, decisiones revisadas y recomendación de producir, iterar o reducir alcance.
**Salida:** hipótesis críticas validadas o limitaciones y planes explícitos; diseño de demo aprobado.

## 4. Ciclo de revisión espiral
1. **Definir:** documentar la propuesta y su estado.
2. **Analizar riesgos:** identificar incertidumbres, dependencias y contradicciones.
3. **Contrastar:** revisar contra pilares, bucles y sistemas relacionados.
4. **Decidir:** aceptar, modificar, dividir, posponer o descartar.
5. **Actualizar:** corregir documentos, backlog y decision log.
6. **Verificar:** comprobar que los cambios no rompen otros bloques.
7. **Repetir:** volver a los temas afectados hasta alcanzar coherencia suficiente.

Una iteración no obliga a rehacer todo. Se revisan los documentos y sistemas afectados, junto con sus dependencias.

## 5. Orden de trabajo y dependencias
Orden recomendado: preparación y visión; experiencia y bucles; mundo y ecología; sistemas; contenido; UX; dirección audiovisual; revisión integral; alcance de demo; validación.

Es una guía, no una prohibición de explorar temas antes. Se puede diseñar una planta concreta sin haber terminado el catálogo de flora. Pero no se aprueba la economía sin entender progresión y recursos, ni el comportamiento de fauna sin conocer cacería y reglas ecológicas.

Las etapas 8 y 10 pueden devolver trabajo a cualquiera de las etapas anteriores.

## 6. Criterios para considerar definido un sistema
Para cada sistema incluido en la demo se debe poder responder:
- ¿Qué experiencia sostiene?
- ¿Qué hace el jugador y qué hace el mundo?
- ¿Cuáles son las reglas, límites, estados y casos relevantes?
- ¿Con qué sistemas se relaciona?
- ¿Qué información recibe el jugador?
- ¿Qué ocurre en casos límite y qué queda fuera?
- ¿Cómo sabremos si funciona?
- ¿Qué evidencia tenemos y qué sigue siendo hipótesis?

El diseño general estará suficientemente preparado cuando el bucle jugable esté definido, el alcance sea realista, las dependencias críticas estén identificadas, los riesgos mayores tengan mitigación o prueba, las decisiones estén registradas y los criterios de aceptación sean observables.

## 7. Organización de GitHub

| Recurso | Uso |
|---|---|
| PROJECT_BRIEF.md | Visión y contexto resumidos. |
| PLANNING_MASTER.md | Etapas, gates, método y criterios de salida. |
| DESIGN_BACKLOG.md | Temas, sistemas y preguntas por profundizar. |
| docs/DECISION_LOG.md | Decisiones aceptadas y justificación. |
| docs/GDD.md | Diseño consolidado de la demo cuando exista suficiente definición. |
| docs/SYSTEM_MAP.md | Relaciones, dependencias y flujos entre sistemas. |
| systems/ | Especificaciones detalladas de sistemas individuales. |
| planning/ | Roadmap, hitos, riesgos y validación de la demo. |

GitHub Issues puede utilizarse para trabajo accionable cuando empecemos a dividir el diseño en tareas concretas. El backlog Markdown seguirá siendo el índice de diseño; no hay que duplicar cada idea como Issue. Un GitHub Project puede añadirse cuando exista suficiente trabajo accionable y convenga una vista de seguimiento.

## 8. Reglas de mantenimiento
- No marcar una idea como aceptada solo porque se haya mencionado.
- No convertir una hipótesis narrativa en verdad canónica sin decisión explícita.
- No marcar Validated sin evidencia de una prueba.
- No borrar decisiones reemplazadas: registrar su estado y motivo.
- Mantener enlaces entre temas del backlog y documentos detallados.
- Si un cambio afecta otros sistemas, reabrir la revisión de coherencia correspondiente.
- Registrar resultados de cada revisión y la etapa pendiente.

## 9. Estado inicial de GAME-001

| Etapa | Estado inicial | Nota |
|---|---|---|
| 0 — Preparación | Completed | Línea base documental establecida; ver PROJECT_MASTER.md, PROJECT_BRIEF.md, DESIGN_BACKLOG.md y docs/DECISION_LOG.md. |
| 1 — Visión | Exploring | Hay identidad provisional; faltan decisiones y criterios. |
| 2 — Experiencia y bucles | Exploring | Existe un bucle hipotético; falta precisión y validación. |
| 3 — Mundo y ecología | Exploring | Se han conversado islas, biomas, flora, fauna y misterio; faltan reglas estructuradas. |
| 4 — Sistemas y mecánicas | Captured / Exploring | Hay muchas ideas con niveles de detalle distintos. |
| 5 — Contenido | Captured | Hay ejemplos, faltan catálogos y reglas. |
| 6 — UX | Captured | Faltan flujos y especificaciones. |
| 7 — Audiovisual | Captured | Pixel art y atmósfera son direcciones iniciales. |
| 8 — Coherencia | Not started | Se realizará después de definiciones suficientes. |
| 9 — Alcance de demo | Not started | No cerrar antes de entender experiencia y sistemas esenciales. |
| 10 — Validación | Not started | Se diseñará cuando existan hipótesis y criterios comprobables. |

**Siguiente actividad recomendada:** continuar definiendo mundo y ecología, actualmente el primer descubrimiento de flora prehistórica, usando este plan como guía. No hace falta saltar ahora a programación, arquitectura técnica ni producción.
## 10. Cierre de etapa 0 — línea base

**Estado: Completed.** G0 queda cerrado: existe una fuente de verdad navegable, el inventario de diseño está legible y se distinguen las ideas capturadas, los temas en exploración y las decisiones aceptadas.

Evidencia:
- PROJECT_MASTER.md identifica GAME-001, su ciclo de vida y sus documentos canónicos.
- PROJECT_BRIEF.md conserva el concepto sin presentarlo como un GDD aprobado.
- DESIGN_BACKLOG.md contiene el inventario de temas, preguntas, estados y prioridades; se corrigió la separación de las filas DB-043 y DB-042 sin alterar su significado.
- docs/DECISION_LOG.md conserva el formato de registro y no inventa ADRs: todavía no hay decisiones formales de proyecto migradas a ese registro.
- docs/PLANNING_SYSTEM.md y la Wiki del estudio establecen el proceso transversal.

**Siguiente gate:** G1 — Visión e identidad. El cierre de G0 no aprueba la visión, el alcance de demo ni el inicio de producción.