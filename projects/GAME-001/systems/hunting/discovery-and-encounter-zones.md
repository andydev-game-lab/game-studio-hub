# GAME-001 — Descubrimiento de presas y zonas de encuentro

> Documento de diseño en exploración. Registra la dirección acordada, no una especificación técnica final ni un compromiso de incluir todos los sistemas en la demo.

## Objetivo de diseño

Permitir que el jugador encuentre fauna de dos maneras complementarias: mediante exploración, observación y rastreo, o buscando encuentros directos para disfrutar de la acción. El juego debe ofrecer profundidad opcional sin convertirse en un simulador estricto ni exigir que todos los jugadores estudien cada presa.

**Principio central: el mundo ofrece oportunidades; el jugador decide cuánto quiere investigar antes de actuar.**

## Dos estilos válidos de cacería

### Cacería metódica

El jugador invierte tiempo en comprender el entorno y preparar el encuentro. Puede:

- Seguir huellas y otras señales.
- Identificar especies, grupos y ejemplares.
- Estudiar comportamiento y patrones de actividad.
- Preparar equipo, arma y munición.
- Usar rifles de cerrojo, silenciadores y disparos calculados.
- Considerar distancia, trayectoria, ángulo y regiones anatómicas.
- Elegir esperar, cambiar de posición o abandonar la oportunidad.

La recompensa principal es información que puede traducirse en mejores decisiones y oportunidades.

### Cacería arcade

El jugador prioriza la acción inmediata. Puede:

- Dirigirse a zonas conocidas por sus encuentros con fauna.
- Encontrar animales sin estudiar previamente sus rastros.
- Utilizar armas de disparo rápido, rifles de asalto o escopetas.
- Enfrentarse directamente a los animales y resolver el encuentro mediante reflejos y potencia de fuego.

Este estilo es válido y debe ser divertido. No debe recibir automáticamente el mismo conocimiento que una observación cuidadosa, pero tampoco debe ser castigado por no utilizar los sistemas profundos.

## Un solo mundo para ambos estilos

No se diseñan dos modos de juego aislados. Ambos estilos interactúan con las mismas especies, el mismo entorno y las mismas consecuencias generales.

La diferencia está en la cantidad de información que el jugador busca y utiliza:

- La acción directa puede permitir abatir una presa sin comprenderla.
- La observación y el rastreo pueden revelar vulnerabilidades, hábitos, rutas y señales.
- El conocimiento facilita futuras expediciones, pero no es requisito para participar en la cacería.

## Zonas de actividad y puntos de encuentro

Se propone combinar actividad ecológica dinámica con ubicaciones más predecibles.

### Zonas de actividad

Lugares donde determinadas especies tienden a aparecer por razones relacionadas con sus necesidades y el entorno:

- Ríos y lagos usados para beber.
- Claros y vegetación donde se alimentan herbívoros.
- Áreas de descanso o refugio.
- Corredores naturales de desplazamiento.
- Territorios o zonas de actividad de depredadores.

Estas zonas ofrecen probabilidades y patrones, no garantías. La presencia concreta de animales puede variar.

### Puntos de encuentro

Ubicaciones que facilitan encontrar fauna y permiten al jugador buscar acción sin realizar un rastreo prolongado. Pueden ser lugares reconocibles o conocidos por el jugador a través de exploración, mapas, rumores u observaciones previas.

No todos los puntos deben tener el mismo comportamiento ni revelar siempre la misma especie.

### Apariciones controladas

Se permite considerar encuentros generados o activados al aproximarse el jugador, siempre que respeten las reglas de diseño del lugar y no produzcan apariciones evidentemente artificiales.

Esta herramienta puede ayudar a garantizar oportunidades de acción y a controlar el ritmo de una demo. Sus reglas concretas siguen pendientes.

## Simulación y rendimiento

No es necesario mantener a todos los animales como entidades individuales con simulación completa en todo momento.

Dirección propuesta:

- Cerca del jugador: comportamiento y reacciones más detallados.
- A distancia: simulación resumida de actividad, presencia y desplazamiento.
- En zonas no observadas: actualización simplificada del estado del ecosistema, cuando sea necesario.

La abstracción debe conservar continuidad suficiente para que el mundo no parezca arbitrario cuando el jugador regrese a un lugar.

## Evidencias de presencia

El jugador puede descubrir fauna por una combinación de:

- Huellas.
- Excrementos.
- Vegetación aplastada o arrancada.
- Ramas partidas.
- Sonidos y llamados.
- Movimiento de vegetación.
- Aves u otros animales reaccionando.
- Cadáveres, marcas de mordidas y actividad de carroñeros.

Las evidencias sugieren información, pero no entregan respuestas absolutas. Una huella grande puede sugerir un animal grande sin identificar su especie. Un sonido indica actividad, pero no necesariamente la ubicación exacta.

## Ejemplos de encuentros

### Una manada estuvo aquí

El jugador encuentra hierba aplastada, ramas partidas, excrementos y huellas profundas. Puede inferir que pasó un grupo de herbívoros grandes, pero desconoce su número exacto, especie y antigüedad precisa. Seguir las señales podría conducirlo a una zona de agua o descanso.

### Algo está cerca, pero no puede verlo

El jugador escucha vegetación en movimiento, ramas crujiendo y llamados. Puede detenerse, agacharse y observar, pero todavía no sabe si se trata de una presa, un depredador o varios animales.

### Un cadáver cuenta una historia

El jugador encuentra un cadáver con huellas de distintos tamaños, marcas de mordidas y carroñeros. Puede investigar o esperar a distancia para ver si otros animales regresan. La presencia del depredador no está garantizada.

## Información obtenida de patrullas humanas

El jugador también puede conseguir información sobre fauna a través de humanos hostiles, sin tener que rastrear personalmente cada objetivo.

Escenario propuesto:

1. El jugador se enfrenta a una patrulla y deja vivo a un último integrante.
2. Puede ofrecerle un soborno a cambio de una ubicación donde se haya observado fauna, por ejemplo una manada o una zona de actividad.
3. Para obtener la información debe dejar vivo al informante.
4. El superviviente puede alertar a sus refuerzos sobre la última posición conocida del jugador.
5. El jugador debe abandonar la zona y escapar antes de que lleguen los refuerzos.

La ubicación revelada funciona como una pista útil para llegar a una oportunidad de cacería, no necesariamente como una coordenada exacta ni como garantía de que los animales sigan allí. La información podría variar en precisión o antigüedad, pero esos parámetros todavía no están definidos.

La interacción debe mantenerse sencilla. No se está proponiendo por ahora un sistema complejo de secuestro, interrogatorio o sigilo: el núcleo es intercambiar dinero por información y asumir el riesgo de haber dejado vivo a un enemigo.

Este canal complementa los métodos orgánicos de descubrimiento y los puntos de encuentro: permite al jugador que busca acción conseguir una dirección rápidamente, mientras que el mundo y la fauna conservan su comportamiento dinámico.

## Información comprada a vendedores

Las patrullas son esporádicas, por lo que no deben ser la única fuente de información rápida. El jugador también puede acudir a vendedores y pagar o entregar bienes de valor a cambio de información sobre lugares donde se haya observado fauna.

- El vendedor no proporciona información gratis: exige dinero o trueque.
- Esta vía evita el riesgo táctico de dejar vivo a un enemigo, pero consume recursos que el jugador podría necesitar para equipo, munición, combustible u otros suministros.
- La información debe ser útil, pero no garantizar que los animales continúen exactamente en el lugar indicado.
- El tipo de bienes aceptados, los precios y la fiabilidad de cada vendedor quedan pendientes de diseño.

## Perfiles de vendedores como fuentes de información

Los vendedores no tienen que ofrecer el mismo tipo ni la misma calidad de información. Su conocimiento depende de su oficio, sus contactos y los lugares que frecuentan. Estos perfiles son propuestas iniciales, no clases definitivas de NPC.

### Comerciante generalista

- Puede compartir rumores baratos o comentarios sobre actividad reciente en los alrededores.
- La información suele ser amplia: una zona, un río o un valle donde se han visto animales.
- Puede estar incompleta, ser antigua o proceder de terceros.
- Es una primera opción accesible para quien quiere una pista sin gastar demasiado.

### Cazador, rastreador o guía local

- Tiene experiencia observando fauna y leyendo rastros.
- Puede ofrecer avistamientos más recientes, especies probables, tamaño aproximado de grupos o señales de actividad.
- Sus datos suelen ser más útiles y específicos, por lo que cuestan más.
- No garantiza que la presa permanezca en el lugar cuando llegue el jugador.

### Comerciante itinerante o informante especializado

- Aparece ocasionalmente y puede tener contactos o información difícil de conseguir.
- Puede ofrecer rumores sobre especies poco comunes, depredadores grandes o zonas remotas.
- Su información puede ser exclusiva, pero también cara y no necesariamente perfecta.
- Su disponibilidad limitada hace que encontrarlo sea una oportunidad, no un servicio permanente.

### Cómo presentar la información

La compra debe comunicar qué está pagando el jugador sin revelar certezas que el vendedor no puede tener. Una oferta puede indicar:

- **Zona:** región general o punto aproximado.
- **Avistamiento:** especie o tipo de animal observado, si se conoce.
- **Antigüedad:** reciente, de hace un tiempo o desconocida.
- **Confianza:** testimonio directo, información de terceros o simple rumor.

La interfaz no necesita mostrar porcentajes de probabilidad. Puede expresar la calidad mediante texto y contexto: “lo vi ayer”, “un viajero me lo contó” o “suelen pasar por ese valle”.

Los perfiles pueden compartir información si tienen la misma fuente; no se debe inventar conocimiento omnisciente para diferenciar inventarios.

## Regla general: información por riesgo, compra u observación

El jugador dispone de tres vías complementarias para encontrar ubicaciones de fauna:

1. **Observación y rastreo:** obtiene información leyendo señales y dedicando tiempo y esfuerzo.
2. **Compra o trueque:** paga a un vendedor con dinero o bienes.
3. **Soborno a una patrulla:** deja vivo a un enemigo y le paga por información, asumiendo el riesgo de que alerte a sus refuerzos.

La información nunca es gratuita ni automática: siempre implica un coste en tiempo/esfuerzo, recursos o exposición táctica. Ninguna vía es obligatoria; cada una permite un ritmo y un estilo de juego distinto.

## Conocimiento como recompensa opcional

El conocimiento acumulado puede ayudar a:

- Reconocer rastros con mayor facilidad.
- Estimar qué especies frecuentan una zona.
- Comprender patrones de actividad.
- Identificar regiones anatómicas vulnerables.
- Reconocer ejemplares distintivos.
- Anticipar reacciones y preparar mejores encuentros.

No se debe convertir el conocimiento en una lista obligatoria de desbloqueos para poder cazar.

## Principios que deben preservarse

1. El juego no es un simulador estricto; debe conservar elementos arcade y acción accesible.
2. La cacería metódica debe ofrecer profundidad real, no ser una serie de mediciones decorativas.
3. La cacería arcade debe ser una alternativa válida, no un estilo penalizado artificialmente.
4. Los puntos de encuentro pueden ofrecer fauna de forma predecible, pero no deben destruir la sensación de mundo vivo.
5. Las señales ambientales ofrecen evidencias, no certezas absolutas.
6. El conocimiento mejora las decisiones, pero no es obligatorio para disfrutar.
7. La simulación debe abstraerse cuando sea necesario para controlar complejidad y rendimiento.

## Preguntas pendientes

- ¿Los puntos de encuentro tienen especies fijas, grupos variables o una selección contextual?
- ¿Cómo se renuevan los animales en una zona después de una cacería?
- ¿El jugador conoce los puntos de encuentro desde el mapa o debe descubrirlos?
- ¿Qué información concreta se registra en el diario?
- ¿Qué ventajas jugables obtiene el jugador por estudiar una especie?
- ¿Cómo se evita que los puntos de encuentro se conviertan en granjas repetitivas de animales?
- ¿Qué reglas mínimas se implementarán en la demo para validar ambos estilos?
