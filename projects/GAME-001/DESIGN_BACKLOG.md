# GAME-001 — Backlog de diseño

> Registro de ideas, preguntas y sistemas que ya surgieron en conversaciones y que necesitan profundización. Este documento no convierte cada idea en requisito de la primera demo.

## Estados

- **Captured:** idea registrada; falta profundizar.
- **Exploring:** se está discutiendo.
- **Defined:** concepto suficientemente descrito.
- **Validated:** probado mediante prototipo o evidencia.
- **Accepted:** decisión aprobada para el alcance del proyecto.
- **Deferred:** se conserva para después.
- **Dropped:** descartado.

## Prioridades provisionales

- **P0:** necesario para definir la experiencia mínima de la demo.
- **P1:** importante para la identidad del juego, pero puede quedar fuera del primer prototipo.
- **P2:** expansión o profundidad futura.
- **Unranked:** todavía no se ha priorizado.

## Experiencia, mundo y navegación

| ID | Tema | Ideas ya capturadas | Falta profundizar | Estado | Prioridad |
|---|---|---|---|---|---|
| DB-001 | Fantasía y bucle principal | Cacería profunda en un mundo vivo: rastrear, observar, interpretar y cazar por entender, no solo por disparar. Primer ciclo propuesto: preparar, localizar, interpretar, aproximarse/decidir, actuar/evaluar, registrar y regresar o continuar | Validar el ciclo con escenarios concretos y definir el objetivo de la primera demo | Exploring | P0 |
| DB-041 | Filosofía de objetivos y progresión libre | No existe campaña principal ni misiones obligatorias. El jugador plantea sus propios objetivos; el mundo ofrece descubrimientos orgánicos y los NPC pueden proponer encargos opcionales con recompensas, sin bloquear la progresión si se ignoran. Explorar tiene valor por sí mismo y no todo hallazgo debe convertirse en puntos o dinero. | Cómo presentar encargos sin convertirlos en una campaña disfrazada; frecuencia, recompensas y límites de interfaz; cómo sostener la curiosidad mediante lugares, fauna y acontecimientos del mundo | Accepted | P0 |

| DB-043 | Coexistencia de flora moderna y prehistórica | La vegetación de la isla combina especies modernas y prehistóricas. Desde algunas costas puede parecer convencional, con palmeras, pinos y plantas reconocibles. El primer indicio podría ser un arbusto, una planta pequeña o una flor que no encaja con lo conocido, antes de identificar la singularidad ecológica más amplia. | Definir distribución por bioma, especies representativas, rasgos que permitan reconocer la flora prehistórica y plausibilidad ecológica | Exploring | P1 |
| DB-042 | Misterio ambiental y primer contacto con la flora | Dirección realista y centrada en factores humanos, sin explicación sobrenatural. El misterio se construye con evidencias parciales: fotografías, equipo científico y documentos; pueden sugerirse distintas organizaciones mediante nombres, sellos e identificadores, evitando fechas explícitas. Como hipótesis inicial, los primeros visitantes detectan flora de características prehistóricas antes de observar dinosaurios claramente; esto motiva estudios botánicos/ecológicos y el establecimiento de un campamento, y los encuentros evidentes con fauna ocurren después. | Definir la plausibilidad y origen del ecosistema; diseñar la primera escena de descubrimiento botánico; decidir qué evidencias concretas aparecen y cómo se relacionan sin fijar una verdad única | Exploring | P1 |
| DB-002 | Apertura y premisa | Persona común; foro sobre zona misteriosa; viaje y accidente | Detonante personal, secuencia y duración del tutorial | Captured | Unranked |
| DB-003 | Estructura del mundo | Dos islas grandes y región oceánica | Escala, conectividad, distancias y límites de la demo | Captured | P1 |
| DB-004 | Biomas | Selvas, bosques, ríos, lagos, costas, montañas, pantanos, zonas áridas y volcánicas | Distribución y transiciones ecológicas | Captured | P1 |
| DB-005 | Mapa | Mostrar campamentos y apoyar navegación/exploración | Estilo, capas, marcadores, niebla, actualización y conocimiento del protagonista | Captured | P0 |
| DB-006 | Misterio ambiental | Ruinas, instalaciones abandonadas e indicios ambiguos | Lenguaje visual, frecuencia y límites de explicación | Captured | P1 |
| DB-007 | Exploración vertical | Cuevas, túneles, instalaciones subterráneas, cañones y barrancos | Accesos, navegación y recompensas | Captured | P2 |

## Fauna, cacería y rastreo

| ID | Tema | Ideas ya capturadas | Falta profundizar | Estado | Prioridad |
|---|---|---|---|---|---|
| DB-008 | Ecosistema | Manadas, territorios, migraciones, alimentación, descanso y relaciones entre especies | Modelo ecológico mínimo y reglas de simulación | Exploring | P0 |
| DB-009 | Rastreo | Huellas, excrementos, vegetación dañada, sonidos y cadáveres; evidencias que sugieren información sin revelar respuestas exactas. La descripción que recibe el jugador mejora conforme el personaje acumula conocimiento observado y registrado en el diario; al principio comunica rasgos evidentes y después puede relacionar pistas con especies, patrones o experiencias conocidas. | Lectura, fiabilidad, degradación por clima, UX y cómo se representa el conocimiento aprendido sin convertirlo en un nivel numérico | Exploring | P1 |
| DB-010 | Daño anatómico | Consecuencias físicas sin barras de vida ni daño numérico | Anatomía por especie, tejidos, armas, munición y feedback | Defined | P1 |
| DB-011 | Memoria individual | Memoria básica para todos; seguimiento profundo selectivo; lesiones y conducta persistentes; sin venganza | Criterios exactos, duración, persistencia y rendimiento | Defined | P1 |
| DB-012 | Diario del explorador | Registro automático, dibujos, mapas, notas subjetivas e hipótesis imperfectas | Interfaz, organización, correcciones y progresión del conocimiento | Captured | P1 |
| DB-013 | Ejemplares distintivos | Cicatrices, cuernos rotos, tamaño, edad y rasgos territoriales | Frecuencia, reconocimiento y variedad visual | Captured | P2 |
| DB-014 | Efectos de la cacería | Fauna puede evitar rutas o zonas perturbadas; cambios temporales, sin extinción literal | Escala temporal y recuperación de zonas | Captured | P2 |
| DB-015 | Cadáveres y carroñeros | Cadáveres pueden atraer fauna y generar actividad temporal | Descomposición, duración y riesgo | Captured | P2 |
| DB-038 | Estilos de cacería y puntos de actividad | Un mismo mundo admite cacería metódica y arcade. La orientación principal del juego impulsa primero la aproximación metódica (observar, rastrear, interpretar y prepararse), pero debe comunicar que la acción directa/arcade también es una opción válida. Puede sugerirse mediante diálogos, consejos o señales contextuales; el recurso concreto está pendiente. Las zonas de actividad y algunos puntos de encuentro facilitan encontrar fauna. El conocimiento es una recompensa opcional, no un requisito para abatir animales, aunque sí aporta ventajas que la acción directa no entrega automáticamente. | Reglas de aparición, frecuencia, consistencia de encuentros, ventajas del conocimiento y equilibrio entre estilos | Exploring | P0 |
| DB-047 | Combate y encuentros dinámicos con fauna | La tensión debe estar tanto en la preparación como en el enfrentamiento. Antes del contacto, el jugador localiza al animal y decide armas, técnica, estrategia y terreno; puede intentar conducirlo hacia otra zona o provocar una interacción con otra especie para que se enfrenten y uno resulte debilitado. Durante el combate, el animal conserva autonomía y puede presionar o desplazar al jugador hacia terreno desfavorable, su manada o una zona que conoce. La planificación no elimina la incertidumbre. Incluso el estilo arcade debe conservar fauna creíble y peligrosa. | Definir comportamientos de combate, señales de intención, territorialidad, conducción/atracción, interacciones entre especies, desplazamiento del jugador, oportunidades y límites de las tácticas, balance y legibilidad | Exploring | P0 |
| DB-039 | Información sobre fauna: riesgo, compra u observación | El jugador puede obtener ubicaciones mediante tres vías: observar y rastrear; pagar o intercambiar algo con vendedores; o sobornar a un superviviente de patrulla, asumiendo el riesgo de que alerte a sus refuerzos. Los vendedores pueden ofrecer rumores generales baratos, avistamientos más precisos o información rara y costosa según su perfil y fuentes. | Costes y bienes aceptados, perfiles y fuentes de vendedores, fiabilidad/antigüedad de datos, condiciones del soborno, ventana de alerta y respuesta de refuerzos | Exploring | P1 |

| DB-040 | Conocimiento progresivo al interpretar rastros | La descripción de una pista depende de lo que el personaje ya conoce por observación y registros del diario. Al inicio comunica únicamente lo evidente; con experiencia documentada puede relacionar nuevas pistas con especies, comportamientos o rastros conocidos. No depende de un nivel numérico ni entrega certezas que el personaje no haya aprendido. | Qué conocimientos se registran, cómo se relacionan las observaciones, cómo se evita confundir individuos/especies y cómo se comunica la incertidumbre | Exploring | P1 |

## Supervivencia, campamentos y fabricación

| ID | Tema | Ideas ya capturadas | Falta profundizar | Estado | Prioridad |
|---|---|---|---|---|---|
| DB-016 | Tutorial de supervivencia | Equipo básico, caza de fauna moderna y escape tras ataque | Recursos iniciales y ritmo de aprendizaje | Captured | P0 |
| DB-017 | Recolección y crafting | Recolectar recursos tras escapar y construir un campamento | Recetas, categorías, herramientas y límites | Captured | P1 |
| DB-018 | Campamentos | Refugios de lona/palos que evolucionan a estructuras de madera y cercas | Construcción, defensa, mantenimiento y guardado | Captured | P1 |
| DB-019 | Múltiples campamentos | Construir varios y verlos en el mapa | Gestión, almacenamiento y viaje entre ellos | Captured | P2 |

## Vehículos y expediciones

| ID | Tema | Ideas ya capturadas | Falta profundizar | Estado | Prioridad |
|---|---|---|---|---|---|
| DB-020 | Progresión de vehículos | Libertad con requisitos de piezas, combustible, conocimiento y preparación | Reglas que eviten saltarse la progresión | Exploring | P1 |
| DB-021 | Bicicleta y motocicleta | Movilidad ligera; bicicleta silenciosa y sin combustible | Terreno, ruido, velocidad y mantenimiento | Captured | P2 |
| DB-022 | Jeeps | Jeep ligero abierto y jeep grande cerrado | Protección, capacidad, consumo y diferencias | Captured | P2 |
| DB-023 | Pick-up y camión | Carga, expedición y transporte pesado | Capacidades, remolques y restricciones | Captured | P2 |
| DB-024 | Remolques | Carga, cadáveres/restos grandes, combustible y vehículos pequeños | Enganche, peso, estabilidad y uso | Captured | P2 |
| DB-025 | Vehículos acuáticos | Bote inflable, lancha, velero y barco pesquero de vapor | Roles, autonomía, clima y navegación | Captured | P1 |
| DB-026 | Barco como campamento móvil | Embarcación grande deteriorada, reparable y modular; dormir, almacenar, taller, procesamiento y carga | Módulos, espacio, energía, mantenimiento y bucle de expedición | Exploring | P1 |
| DB-027 | Vehículos especiales | Anfibios y de oruga mencionados como posibilidades | Determinar si aportan algo a la demo o se difieren | Deferred | P3 |

## Humanos, economía y puntos de interés

| ID | Tema | Ideas ya capturadas | Falta profundizar | Estado | Prioridad |
|---|---|---|---|---|---|
| DB-028 | Comerciantes fijos | Ubicaciones permanentes y especialidades con inventario rotatorio | Economía, abastecimiento, precios y descubrimiento | Captured | P2 |
| DB-029 | Comerciantes itinerantes | Apariciones ocasionales y artículos raros/especializados | Frecuencia, señales y reglas de aparición | Captured | P3 |
| DB-030 | Hallazgos únicos | Armas y vehículos pueden encontrarse en el mundo | Diseño de recompensas y equilibrio | Captured | P2 |
| DB-031 | Patrullas humanas | Encuentros raros, hostiles y de origen ambiguo; un superviviente puede ser fuente de información sobre fauna a cambio de un soborno, con riesgo de alerta a refuerzos. Su capacidad general debe progresar junto con el jugador para conservar relevancia sin anular sus mejoras. | Composición, escalones de progresión, frecuencia ordinaria, negociación, fiabilidad de información y respuesta de refuerzos | Exploring | P1 |
| DB-032 | Sistema de señales | Disparos, vehículos, fogatas, humo, construcción y explosiones pueden atraer investigación | Propagación, percepción, clima, terreno y ruido ambiental | Exploring | P1 |
| DB-033 | Interacción patrullas-fauna | Patrullas pueden disparar a animales, alterar manadas o atraer depredadores | Reglas y consecuencias sistémicas | Captured | P2 |
| DB-044 | Presencia territorial de patrullas en puntos de interés | La cercanía a ruinas, instalaciones u otros lugares explorables aumenta mucho la probabilidad de patrullas. En sitios seleccionados, la patrulla ya está establecida allí antes de que llegue el jugador y el encuentro presenta una dificultad superior a la ordinaria, como señal de que hay algo que descubrir o proteger. No todas las ruinas deben tener guardias. Los refuerzos posteriores pueden existir como comportamiento adicional, pero no sustituyen la presencia inicial. La vigilancia puede ser visible, parcialmente visible u oculta: señales como vehículos, luces, humo, voces, movimiento o actividad permiten sospechar que hay personas sin revelar necesariamente su número, posición ni propósito. | Categorías de puntos de interés, criterios para presencia garantizada, dificultad relativa, señales que anticipan el riesgo, grados de visibilidad/ocultamiento y coherencia narrativa de la vigilancia | Exploring | P1 |
| DB-045 | Interfaz mínima y comunicación diegética | El usuario prefiere una interfaz básica o casi nula. Durante el uso del arma no hay contador permanente de munición: el jugador lleva la cuenta de los disparos y puede ejecutar una animación para inspeccionar el cargador actualmente colocado. La munición se gestiona de forma convencional desde el inventario: recogerla la suma automáticamente a las reservas, sin preparar ni administrar cada cargador individualmente. La presencia de patrullas y el estado de fauna se comunican mediante señales, comportamiento y consecuencias, no mediante indicadores permanentes. | Definir qué información se muestra siempre y qué requiere inspección; presentación visual de la munición restante durante la inspección; estados de salud/lesiones, orientación e inventario; accesibilidad, ritmo y excepciones justificadas | Exploring | P1 |
| DB-046 | Lesiones y estado físico del jugador | Sistema anatómico localizado, inspirado parcialmente en Project Zomboid pero menos profundo. Se contemplan heridas, mordidas, golpes y posiblemente infecciones; sin desmembramiento ni incapacitación permanente que impida jugar. Tratamientos contemplados: lavar, desinfectar y vendar. El dolor puede dificultar acciones como apuntar. El jugador puede morir si no atiende situaciones físicas graves. La condición general tendrá una barra discreta y visible, complementaria a la inspección localizada. El sistema debe permitir un estilo detallado/metódico y otro más directo/arcade, sin obligar a todos a detenerse o realizar procedimientos prolongados; inspección y atención deben ser ágiles. Hambre, sed, temperatura y fatiga quedan fuera del primer foco. | Definir zonas anatómicas, catálogo y gravedad de lesiones, consecuencias funcionales, hemorragia e infección, tratamientos y recursos, persistencia y recuperación, feedback diegético y límites de complejidad para la demo | Exploring | P1 |

## Producción y dirección

| ID | Tema | Ideas ya capturadas | Falta profundizar | Estado | Prioridad |
|---|---|---|---|---|---|
| DB-034 | Dirección visual | Pixel art | Resolución, escala, cámara, paleta y referencias | Captured | P1 |
| DB-035 | Audio | Importancia de sonidos de fauna, rastros y señales humanas implícita en el diseño | Paisajes sonoros, audio espacial y feedback | Captured | P2 |
| DB-036 | Arquitectura de simulación | Simulación detallada cerca y resumida lejos | Niveles de simulación, persistencia y presupuestos | Captured | P1 |
| DB-037 | Alcance de demo | Se quiere una demo, no un juego completo | Elegir un slice pequeño que valide la fantasía principal | Todo | P0 |

## Próximos temas recomendados

1. Definir cómo se distribuyen y aparecen los animales en zonas de actividad y puntos de encuentro.
2. Diseñar cómo el jugador obtiene y aprovecha conocimiento sobre especies y ejemplares.
3. Definir el bucle principal y la experiencia mínima de la demo.
4. Diseñar el mapa: qué representa, cómo se descubre y qué información conoce el protagonista.
5. Delimitar un ecosistema pequeño pero convincente para validar fauna, rastreo y cacería.

## Regla de mantenimiento

Cuando una conversación produzca una idea duradera:
1. Añadirla aquí si todavía necesita profundización.
2. Actualizar el brief si cambia la visión general.
3. Crear o actualizar un documento de sistema cuando alcance suficiente definición.
4. Registrar en el decision log únicamente las decisiones relevantes que hayan sido aceptadas.
5. No convertir automáticamente una idea capturada en requisito de la demo.
