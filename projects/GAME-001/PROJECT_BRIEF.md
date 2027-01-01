# GAME-001 — Cacería de dinosaurios

> **Documento de captura del concepto.** No es el GDD definitivo. Consolida las ideas conversadas hasta el 1 de enero de 2027 para evitar perder contexto mientras el diseño sigue evolucionando.

## Estado

- **ID:** GAME-001
- **Nombre de trabajo:** Cacería de dinosaurios
- **Nombre comercial:** Pendiente
- **Repositorio individual:** Pendiente de crear; falta definir un slug.
- **Etapa:** Design — concepto en definición
- **Tipo de proyecto:** Demo / prototipo, no juego completo.
- **Dirección visual conversada:** Pixel art.
- **Referencias:** Carnivores como inspiración general de fantasía de cacería y exploración; no se busca copiar sus sistemas ni identidad.

## Pitch provisional

Una persona común, cansada de su rutina en una gran ciudad, descubre en internet relatos sobre una región remota donde desaparecen barcos y aviones. Decide viajar por su cuenta para explorarla. Tras un accidente durante una tormenta, despierta en un territorio desconocido habitado por fauna moderna y prehistórica. Sin una organización que le dé órdenes ni una campaña que limite su libertad, tendrá que explorar, rastrear, cazar, recolectar, improvisar refugios y descubrir qué clase de lugar es ese.

La explicación del misterio no debe quedar resuelta de forma definitiva. El mundo contiene pistas ambientales que permiten distintas interpretaciones.

## Gancho principal

**Explorar para entender, cazar para avanzar.**

Esta es la frase rectora de trabajo expresada y aceptada por el usuario. El centro de GAME-001 es la relación recíproca entre exploración y cacería: explorar permite comprender el territorio, la fauna y sus amenazas, encontrar oportunidades y prepararse; cazar puede proporcionar recursos y oportunidades de progresión para mejorar equipo, armas y transporte, lo que facilita llegar a lugares más lejanos o peligrosos. La cacería no es un minijuego aislado de la exploración, ni explorar es solo desplazarse entre objetivos de caza.

## Fantasía del jugador

Ser un explorador y cazador independiente que se adentra en un territorio desconocido, aprende cómo funciona y decide hasta dónde aventurarse. Observa y comprende el comportamiento de los dinosaurios, interpreta rastros y amenazas, prepara expediciones y decide cuándo cazar, evitar un peligro o retirarse. La exploración abre conocimiento, rutas y oportunidades; la cacería aporta medios para progresar y afrontar expediciones más exigentes. El jugador construye su propia historia a través de encuentros, descubrimientos, cacerías y decisiones logísticas.

## Bucle principal — hipótesis de trabajo

Este ciclo es una primera síntesis para orientar el diseño; todavía no constituye una especificación cerrada:

1. **Preparar:** revisar equipo, munición, suministros y medio de transporte según la expedición.
2. **Elegir objetivo y zona:** decidir qué animal o actividad rastrear y dónde buscar.
3. **Localizar:** explorar el terreno y encontrar señales como huellas, sonidos, excrementos o vegetación alterada.
4. **Interpretar:** estimar especie, dirección, tamaño del grupo, estado y posibles riesgos a partir de indicios incompletos.
5. **Aproximarse y decidir:** observar, esperar, seguir, cambiar de posición, abandonar o intentar la cacería.
6. **Actuar y evaluar:** si se caza, observar el resultado físico y conductual; si no, la expedición también puede producir conocimiento.
7. **Aprovechar y registrar:** recuperar recursos cuando corresponda y añadir observaciones al diario.
8. **Regresar o continuar:** volver al campamento, comerciante o vehículo para reabastecerse, mantener el equipo y planear la siguiente salida.

No todas las expediciones tienen que recorrer todos los pasos ni terminar con una presa abatida.

## Pilares provisionales

1. **Exploración y cacería interdependientes:** comprender y recorrer el mundo mejora las decisiones de caza; cazar y obtener recursos facilita prepararse y alcanzar nuevas oportunidades de exploración. Ninguna de las dos actividades debe sentirse como un sistema accesorio.
2. **Comprender un mundo vivo:** dinosaurios y demás fauna tienen comportamientos propios; observar, rastrear e interpretar sus señales permite entender sus hábitos, riesgos y relaciones con el entorno.
3. **Amenazas humanas persistentes y legibles:** las patrullas son una amenaza organizada que también evoluciona con la progresión del jugador. Deben conservar relevancia sin volver inútiles las mejoras del jugador ni imponer una desventaja insuperable.
4. **Libertad de expedición:** el jugador decide qué investigar, dónde ir, qué cazar, cuánto prepararse y cuándo retirarse, sin una campaña obligatoria que dicte cada actividad.
5. **Preparación y logística con consecuencias:** equipo, armas, vehículos, combustible, carga, campamentos y embarcaciones condicionan qué expediciones son viables y cómo se afrontan.
6. **Historias emergentes y misterio ambiental:** los sistemas, encuentros y pistas generan experiencias memorables sin depender de una campaña lineal ni resolver completamente el misterio.

## Premisa y apertura

- El protagonista es una persona común; no es un mercenario, científico ni profesional contratado.
- Vive en un departamento en una gran ciudad y está cansado de su rutina.
- El detonante personal exacto no está decidido; se han mencionado como posibilidades un despido o una ruptura.
- Encuentra un foro en internet que habla de una zona misteriosa, comparable en leyenda al Triángulo de las Bermudas, donde desaparecen embarcaciones y aviones.
- Decide viajar para convertirse en explorador y escapar de su rutina.
- Una tormenta, remolino o accidente provoca que termine en el territorio.
- No hay una organización que le asigne misiones ni compañeros que dirijan la aventura.
- Estar solo significa que la experiencia es individual y autónoma; no implica que necesariamente sea el único ser humano en el territorio.

## Mundo y geografía

La estructura general contempla dos grandes islas separadas por una región oceánica.

### Primera isla

- Región inicial, de carácter principalmente tropical y con una fantasía clásica de dinosaurios.
- Es comparativamente más accesible, pero no completamente segura.
- Incluye selvas, ríos, lagos, costas, montañas, pantanos y otros biomas.
- Introduce progresivamente movimiento, cacería, rastreo, supervivencia y vehículos.

### Región oceánica

- Espacio de exploración entre ambas islas, con otras islas, zonas profundas, fauna marina, restos y secretos.
- Botes pequeños no deberían poder cruzar de forma fiable debido a condiciones climáticas, autonomía y peligros marinos.
- La travesía requiere una embarcación grande y preparación logística.
- El océano no debe sentirse como una pantalla de transición vacía.

### Segunda isla

- También es un territorio variado, con selvas, bosques, pantanos, montañas, zonas volcánicas y áridas, entre otros biomas.
- Es más hostil por sus condiciones y terrenos, no porque esté limitada a un único bioma.
- Debe conservar oportunidades de exploración, secretos y ecosistemas completos.
- Ambas islas siguen siendo relevantes después de cruzar el océano.

### Exploración vertical y ambiental

Se contemplan cuevas, túneles, instalaciones subterráneas, ríos, cañones, barrancos y montañas. Las ruinas e instalaciones abandonadas pueden sugerir experimentos, compañías o fenómenos extraños, pero el juego no confirma una explicación definitiva.

## Introducción y tutorial

- El jugador aparece en un campamento inicial.
- Cuenta con equipo básico: rifle viejo, cuchillo de caza/supervivencia, ropa sencilla de explorador, pocas municiones y suministros.
- Comienza sin vehículo.
- Aprende a moverse, observar y cazar animales modernos pequeños o medianos, como jabalíes, cerdos y venados.
- Al regresar al campamento ocurre un ataque de una criatura grande. Se han mencionado T. rex o Spinosaurus como posibilidades, sin decidir especie ni convertirlo en el antagonista definitivo.
- El jugador escapa hacia una zona boscosa o remota con recursos limitados.
- A partir de ahí comienza la aventura abierta: recolectar recursos y construir un nuevo campamento.
- El evento de ataque no debe estar acoplado al sistema de guardado de manera que guardar partida castigue al jugador.

## Cacería, rastreo y fauna

La fauna debe sentirse viva y tener comportamientos propios. El jugador puede encontrar animales directamente o rastrearlos mediante huellas, excrementos, vegetación dañada, sonidos y otros indicios.

Se contemplan:
- Manadas, grupos y ejemplares separados.
- Alimentación, descanso, desplazamiento, migraciones y protección de crías.
- Depredación, competencia, intimidación, huida y carroñeo.
- Rutas variables que pueden cambiar por lluvia, depredadores, perturbaciones o disponibilidad de recursos.
- Cadáveres que atraen carroñeros y pueden generar actividad temporal.
- Ejemplares con rasgos distintivos: cicatrices, cuernos rotos, tamaño, edad o comportamiento territorial.
- Efectos temporales de la presión del jugador: la fauna puede evitar rutas o zonas donde ha habido cacería repetida.
- No se busca simular genética ni una ecología científica total, ni permitir extinciones literales por la actividad del jugador.

La simulación debe ser detallada cerca del jugador y resumida a distancia para controlar el coste de rendimiento.

### Estilos de cacería: profundidad opcional

El juego no busca ser un simulador estricto. La dirección aceptada es ofrecer un mismo mundo que admita tanto una cacería metódica como una experiencia arcade de acción directa.

- **Cacería metódica:** el jugador puede rastrear, estudiar animales, preparar equipo, elegir munición, calcular distancias y trayectoria, utilizar armas de cerrojo o silenciadores y buscar impactos precisos.
- **Cacería arcade:** el jugador puede priorizar encuentros rápidos, utilizar rifles de asalto o escopetas y enfrentarse directamente a los animales sin estudiar previamente cada señal.
- Ambos estilos deben ser viables, pero no tienen el mismo papel como orientación inicial: el juego impulsa y enseña primero la aproximación metódica, basada en observar, rastrear, interpretar y prepararse.
- El juego también debe comunicar de forma clara que existe una alternativa arcade: el jugador puede optar por buscar el encuentro y actuar directamente, incluso con fuerza, sin que el juego lo trate como una forma incorrecta de jugar. Esa posibilidad puede comunicarse mediante diálogos, consejos o señales contextuales; el recurso concreto todavía no está decidido.
- La profundidad de los sistemas es una posibilidad que el jugador puede aprovechar, no una obligación para poder divertirse o abatir una presa. El estilo directo debe seguir siendo funcional, aunque no proporcione automáticamente el mismo conocimiento ni las ventajas que se obtienen observando y estudiando.
- El conocimiento funciona como recompensa: puede ayudar a reconocer rastros, identificar vulnerabilidades anatómicas, anticipar comportamientos y encontrar mejores oportunidades. No debe convertirse en una barrera obligatoria.

### Combate y encuentros con fauna: tensión antes y durante el enfrentamiento

La emoción de la cacería debe existir tanto en la preparación como en el enfrentamiento directo. El combate no comienza únicamente cuando el jugador dispara: localizar al animal, decidir qué arma y técnica utilizar y preparar el terreno forman parte central de la experiencia.

- **Antes del contacto:** el jugador puede localizar al dinosaurio, estudiar la situación y decidir qué arma, técnica o estrategia emplear. Puede elegir el terreno y preparar una emboscada o intentar conducir al animal hacia una zona determinada.
- **Interacción entre especies:** se contempla la posibilidad de redirigir a un dinosaurio hacia el territorio o la zona de actividad de otra especie para provocar un enfrentamiento entre animales. El resultado puede debilitar a uno de ellos y crear una oportunidad posterior. Esta posibilidad debe surgir de comportamientos e interacciones coherentes, no de una secuencia garantizada ni de un botón que resuelva el encuentro.
- **Durante el enfrentamiento:** la planificación no elimina el peligro. El dinosaurio conserva autonomía y puede reaccionar de maneras difíciles de anticipar, presionar al jugador, desplazarlo o empujarlo hacia terrenos desfavorables, hacia su manada o hacia una zona que conoce y donde tiene ventaja.
- **Dos fuentes de tensión complementarias:** la preparación genera anticipación y satisfacción estratégica; el contacto directo genera incertidumbre, peligro y adaptación sobre la marcha.
- **Ambos estilos de juego se conservan:** el jugador metódico puede invertir más en observar y preparar el encuentro; el jugador arcade puede buscar una confrontación directa. Ninguno debe convertir a los animales en objetivos pasivos o simples enemigos de shooter: incluso en una partida directa, la fauna debe reaccionar de forma creíble y peligrosa.

Estos puntos expresan la dirección de diseño. Todavía no se han definido reglas concretas de conducción, territorialidad aplicada al combate, provocación de enfrentamientos entre especies, empujones/desplazamiento del jugador ni probabilidades de comportamiento.

### Zonas de actividad y puntos de encuentro

Se contempla una combinación de fauna dinámica y oportunidades de encuentro más predecibles:

- **Zonas de actividad:** áreas donde determinadas especies suelen aparecer por razones ambientales, como alimentación, agua, descanso o desplazamiento.
- **Puntos de encuentro:** lugares que facilitan encontrar fauna y ofrecen oportunidades de cacería más directas.
- **Apariciones controladas:** algunos encuentros pueden generar animales al aproximarse el jugador, sujetos a condiciones de diseño y coherencia del mundo.
- No todos los animales necesitan existir como entidades simuladas individualmente en todo momento. Se puede utilizar una simulación resumida a distancia y activar comportamientos detallados cerca del jugador.
- Los puntos de encuentro no deben eliminar la sensación de mundo vivo ni garantizar siempre el mismo animal o resultado.

Las reglas concretas de aparición, frecuencia y persistencia todavía están por diseñarse.

### Daño anatómico

- No se quieren barras de vida ni números de daño visibles.
- Los impactos tienen consecuencias según región anatómica, tejidos, protección de la especie, arma, munición y ángulo.
- Las señales se comunican mediante postura, cojera, sangrado, respiración, movilidad y comportamiento.
- Un animal puede seguir peleando herido o huir por miedo sin tener una lesión grave.
- Las lesiones pueden sanar, cicatrizar o dejar consecuencias duraderas.
- El jugador aprende observando las reacciones, no leyendo una etiqueta que revele el estado exacto.

### Memoria individual de fauna

Se propone memoria básica para todos los animales y seguimiento profundo para determinados ejemplares. La memoria profunda puede conservar rasgos físicos, lesiones, experiencias y cambios conductuales. No debe convertirse en un sistema de venganza ni hacer que los animales busquen al jugador. Ver el documento [Memoria individual de fauna](systems/fauna/individual-memory.md).

## Diario del explorador

El diario registra automáticamente aquello que el protagonista observa durante sus expediciones:
- Animales, huellas, rastros y comportamientos.
- Lesiones y rasgos físicos.
- Territorios, desplazamientos y relaciones entre especies.
- Materiales, lugares, estructuras y misterios.
- Recorridos y acontecimientos importantes de expediciones.

El diario es la bitácora personal del protagonista, el personaje que controla el jugador. Escribe sobre lo que vivió, observó y sintió; no es una guía técnica ni una enciclopedia omnisciente. Su voz puede expresar miedo, frustración, alivio, orgullo, curiosidad o incertidumbre. Las anotaciones se limitan a lo que el protagonista pudo percibir o deducir, por lo que pueden contener hipótesis, dudas, errores de identificación y correcciones posteriores. En encuentros memorables, la entrada aparece una vez que termina el peligro y transmite la experiencia personal del personaje, sin revelar estadísticas ocultas ni informar directamente sobre etiquetas internas del sistema.

## Campamentos

- Refugios improvisados con lonas y palos.
- Evolución hacia estructuras más resistentes con cercas, paredes de madera y construcciones sencillas.
- La finalidad es ofrecer seguridad razonable, no crear fortalezas de concreto ni bases de lujo.
- Se podrán construir varios campamentos y consultarlos en el mapa.

## Vehículos y logística

Los vehículos son herramientas de transporte, exploración y carga; no simples desbloqueos de velocidad. Su uso depende de combustible, piezas, mantenimiento, terreno, ruido y capacidad de carga.

### Terrestres conversados

- Bicicleta: silenciosa, sin combustible, útil en distancias cortas.
- Motocicleta.
- Jeep ligero abierto, estilo Willys.
- Jeep grande cerrado, con mayor protección y almacenamiento.
- Pick-up todoterreno, carga y remolques.
- Camión de expedición o carga pesada.
- Remolques para carga, restos grandes, combustible o vehículos pequeños.

No se contemplan sedanes convencionales como parte de la identidad principal de vehículos.

### Acuáticos conversados

- Bote inflable.
- Lancha pequeña.
- Velero.
- Barco pesquero grande de vapor, concebido como plataforma de expedición y campamento móvil.

El barco grande puede repararse y modularse con espacios para dormir, almacenar, trabajar, procesar recursos, transportar carga y navegar. Los módulos compiten por espacio disponible. El barco se encuentra deteriorado y requiere reparación y mejoras.

Vehículos anfibios y de oruga se mencionaron como posibilidades secundarias, no como requisitos.

### Progresión

Se busca libertad con progresión guiada: el jugador podría encontrar temprano un vehículo avanzado, pero no necesariamente podrá operarlo de forma efectiva sin piezas, combustible, conocimiento o preparación. La progresión no debe depender únicamente del dinero.

## Comerciantes y puntos de intercambio

- Comerciantes fijos con ubicaciones permanentes y especialidades.
- Inventarios rotatorios dentro de su categoría.
- Especialidades posibles: armas, equipamiento, mecánica, supervivencia y fauna/rastreo.
- Comerciantes itinerantes u ocultos que aparecen ocasionalmente y ofrecen artículos raros o especializados.
- Armas y vehículos especiales también pueden encontrarse en ubicaciones únicas o mediante exploración, no solamente comprarse.
- Se imaginan puestos aislados, talleres y estaciones de intercambio, no ciudades convencionales.
- El origen de estos comerciantes y puestos puede permanecer misterioso.

## Patrullas humanas hostiles

- Grupos humanos que parecen mercenarios o patrullas organizadas.
- Son encuentros poco frecuentes pero intensos; puede pasar mucho tiempo sin ver personas y luego escucharse motores o voces.
- Al detectar al jugador pueden intentar matarlo.
- Su identidad, organización y propósito no se explican de forma definitiva.
- Pueden estar protegiendo instalaciones o buscando algo, pero son interpretaciones, no hechos confirmados.
- El botín debe ser moderado y no entregar equipo excepcional con tanta frecuencia que rompa la progresión.

### Señales, ruido e investigación

Las patrullas pueden reaccionar a señales como disparos, vehículos, fogatas, humo, construcción y explosiones. La distancia, el terreno, la vegetación, el clima y el ruido ambiental influyen.

Pueden investigar sin encontrar al jugador. Este puede esconderse y evitar el contacto. Las patrullas también pueden interactuar con la fauna: disparar a dinosaurios, alterar manadas, asustar animales o atraer depredadores.

No deben aparecer automáticamente como castigo por cada acción del jugador.

### Equilibrio y progresión de las patrullas

El usuario ha establecido como requisito de diseño que las patrullas mejoren a la par que el jugador para conservar una amenaza relevante durante toda la progresión. Los ejemplos conversados ilustran escalones de equipamiento: al inicio, el jugador puede tener un rifle viejo frente a patrullas con pistolas; más adelante, el jugador desbloquea un rifle de asalto mientras las patrullas utilizan fusiles; en etapas avanzadas, el jugador puede conseguir un rifle de precisión mientras las patrullas disponen de vehículos como un Jeep con ametralladora. Son ejemplos de la intención de balance, no un catálogo aprobado.

La intención no es igualar literalmente el equipo ni las estadísticas. Las patrullas suelen ser más numerosas, por lo que su número, coordinación, armamento, movilidad y control del terreno forman parte de su amenaza. El jugador debe conservar opciones reales para responder mediante preparación, conocimiento, equipo, posicionamiento, evasión o combate. Las mejoras del jugador deben seguir siendo valiosas y perceptibles: la evolución de las patrullas no debe anularlas mediante un escalado arbitrario.

Quedan por definir los escalones, composición, capacidades y criterios medibles de equilibrio del escalado. La dirección elegida para explorar es que la capacidad general de las patrullas aumente conforme progresa el jugador; la forma concreta de medir esa progresión sigue abierta.

### Presencia territorial y puntos de interés

Además del escalado general, la aparición de patrullas tendrá una dimensión territorial:

- **Presencia ordinaria:** fuera de puntos especiales, las patrullas pueden aparecer de manera poco frecuente y responder a señales del jugador, sin convertirse en un castigo automático por cada acción.
- **Áreas de interés:** la proximidad a ruinas, instalaciones abandonadas u otros lugares explorables puede elevar considerablemente la probabilidad de encontrar patrullas. Su presencia funciona como una señal indirecta de que el lugar podría ocultar algo importante.
- **Sitios de interés vigilados:** algunos puntos seleccionados pueden tener presencia de patrullas garantizada o prácticamente garantizada. En estos casos, la patrulla ya se encuentra establecida en el lugar cuando el jugador llega; no aparece únicamente como respuesta a su proximidad o a una acción que haya realizado. No se establece que todas las ruinas o puntos explorables deban tener guardias: la garantía se reserva para lugares cuyo contexto justifique vigilancia o actividad humana.
- **Dificultad localizada:** las patrullas de estos sitios especiales serán más difíciles que un encuentro ordinario. La razón debe estar vinculada a la importancia, protección o actividad del lugar, no ser simplemente una subida arbitraria de estadísticas.

La presencia establecida implica que el lugar tiene una actividad o vigilancia previa, independiente de que el jugador la haya activado. La llegada de refuerzos después de un enfrentamiento puede existir como comportamiento adicional, pero no sustituye esta condición inicial y todavía no está definida.

La vigilancia no siempre tiene que ser visible de inmediato. Según el lugar y su disposición, el jugador puede observar directamente a los guardias, detectar solo indicios parciales o no verlos hasta acercarse o investigar. Vehículos estacionados, luces, humo, voces, movimiento o actividad reciente pueden advertirle de una presencia humana sin revelar necesariamente cuántos guardias hay, dónde están exactamente ni qué protegen. La visibilidad y el ocultamiento se consideran parte del mismo diseño de presencia territorial, no un sistema independiente.

La combinación de progresión del jugador y categoría del lugar determina el nivel de amenaza: el escalado general mantiene la relevancia de las patrullas a lo largo de la partida, mientras que los sitios de interés pueden presentar un desafío adicional. Falta definir categorías de lugares, qué justifica una presencia garantizada, cómo se comunica el riesgo y cómo evitar que la vigilancia revele demasiado o vuelva predecibles todos los descubrimientos.

### Información obtenida de patrullas

Se propone que, después de un enfrentamiento, el jugador pueda dejar vivo a un último integrante de la patrulla y sobornarlo para obtener información sobre ubicaciones donde se ha observado fauna, como una manada o una zona de actividad.

- El informante debe sobrevivir para que el intercambio sea posible.
- La información puede ofrecer una ubicación útil para encontrar animales sin rastrearlos personalmente.
- Dejarlo vivo tiene una consecuencia: puede alertar a sus refuerzos sobre la última posición conocida del jugador.
- El jugador obtiene una ventaja de navegación/cacería, pero debe escapar antes de que lleguen los refuerzos.
- No se plantea por ahora un sistema elaborado de secuestro, interrogatorio o sigilo; la interacción se mantiene sencilla y centrada en el intercambio de información.

Siguen pendientes las condiciones para que haya un superviviente, el coste del soborno, la precisión y antigüedad de la información, y el tiempo de respuesta de los refuerzos.

### Información comprada a vendedores

Las patrullas son encuentros esporádicos, así que no deben ser la única vía para conseguir información rápida sobre fauna. El jugador también puede acudir a vendedores y pagar o entregar algo de valor a cambio de datos sobre zonas donde se hayan visto animales.

- La información nunca se entrega gratis: puede costar dinero o bienes mediante trueque.
- El vendedor ofrece una alternativa más segura que negociar con un enemigo superviviente, pero exige gastar recursos.
- La información debe ser útil sin garantizar que los animales sigan exactamente en el lugar indicado.
- Los bienes aceptados, el precio y la precisión de los datos todavía están por definir.
- Los vendedores pueden tener perfiles de información distintos: un comerciante generalista ofrece rumores amplios y baratos; un cazador/rastreador puede vender avistamientos más recientes y específicos; un comerciante itinerante o informante especializado puede ofrecer datos raros y costosos.
- La calidad de una pista puede comunicarse mediante zona, especie probable, antigüedad y origen del testimonio (directo, de terceros o rumor), sin convertirla en una garantía de encontrar animales.

### Regla general de acceso a información

El jugador puede obtener pistas de ubicación por tres vías complementarias:

1. **Observación y rastreo:** invierte tiempo y esfuerzo en leer el entorno.
2. **Compra o trueque:** entrega dinero o bienes a un vendedor.
3. **Soborno a una patrulla:** obtiene información a cambio de asumir el riesgo de alertar a los refuerzos.

La información tiene un coste en todos los casos: tiempo/esfuerzo, recursos o exposición táctica. Ninguna vía debe ser obligatoria.

## Filosofía de interfaz y comunicación diegética — propuesta en exploración

La dirección expresada por el usuario es una interfaz mínima, posiblemente casi nula. La información relevante debe comunicarse principalmente mediante el mundo, la observación y las acciones del propio jugador, en lugar de depender de indicadores permanentes, alertas o marcadores que expliquen lo que ocurre.

Ejemplos de esta dirección:
- No mostrar un contador permanente de munición mientras el jugador utiliza el arma. La munición se gestiona de forma convencional desde el inventario: recoger munición la incorpora automáticamente a las reservas, sin exigir preparar ni administrar cada cargador individualmente. Durante el uso, el jugador lleva la cuenta de los disparos y puede ejecutar una animación para inspeccionar el cargador actualmente colocado y comprobar la munición que queda. La recarga también sigue un funcionamiento convencional, consumiendo munición de las reservas; no se simula la gestión individual de cada cargador guardado.
- Las patrullas no se anuncian con iconos o etiquetas de peligro; su presencia se deduce de señales ambientales, actividad y observación directa.
- El estado de animales y amenazas se comunica mediante comportamiento, postura, sonidos, rastros y consecuencias físicas, no mediante barras o números.
- El diario y los objetos/herramientas del jugador pueden servir para consultar información registrada, sin convertirse en una capa omnisciente que revele automáticamente el mundo.

Recomendación de diseño: adoptar una interfaz diegética como principio rector, pero no confundir minimalismo con ocultar información injustamente. La información debe seguir siendo accesible mediante una acción deliberada, una señal perceptible o una herramienta coherente con el mundo. Por ejemplo, revisar el arma debe ser rápido, claro y fiable; no debería convertirse en una secuencia tediosa ni castigar al jugador por no recordar un dato invisible.

La propuesta no implica eliminar toda interfaz. Elementos básicos de orientación o estado podrán mantenerse si son necesarios para la comprensión, accesibilidad o control. Tampoco se han definido todavía las excepciones, controles, animaciones ni el grado de realismo de cada inspección.

Estado: dirección expresada por el usuario; principio general en exploración. La revisión manual de munición es un ejemplo explícito que debe conservarse, pero el diseño detallado aún está pendiente.

## Estado físico del jugador — lesiones (dirección inicial)

El usuario decidió que el diseño del estado físico se enfoque primero en las heridas y lesiones del protagonista, y que esta área tenga profundidad. Las necesidades generales de supervivencia —hambre, sed, temperatura y fatiga— quedan fuera de este primer foco y podrán tratarse por separado, sin asumir que ya forman parte del sistema de lesiones.

La dirección elegida es un sistema de daño anatómico localizado, inspirado parcialmente en *Project Zomboid*, pero deliberadamente reducido en complejidad. El jugador podrá sufrir heridas, mordidas, golpes y posiblemente infecciones. No habrá desmembramiento ni lesiones incapacitantes permanentes que hagan inviable continuar jugando. El tratamiento podrá incluir lavar, desinfectar y vendar las heridas. El dolor tendrá consecuencias funcionales: por ejemplo, puede dificultar apuntar u otras acciones.

El jugador debe poder morir como consecuencia de no atender adecuadamente situaciones físicas graves. La muerte es, por tanto, un resultado posible del sistema de lesiones y sus complicaciones, no un estado excluido por la simplificación. La evolución y los riesgos deberán comunicarse de manera legible y dar oportunidades razonables de actuar; evitar muertes arbitrarias o consecuencias inevitables que el jugador no pudiera comprender ni prevenir.

La condición física general contará con una barra discreta y visible, que represente el deterioro acumulado por heridas y daño físico. Esta barra coexistirá con la información localizada de las lesiones; no sustituye la inspección ni explica por sí sola qué le ocurre al personaje.

El sistema debe respetar la filosofía general de GAME-001: permitir tanto una aproximación detallada y metódica como una forma de jugar más directa y arcade. No se debe obligar a todos los jugadores a detenerse constantemente, realizar inspecciones prolongadas o seguir procedimientos lentos. Las señales físicas y consecuencias deben existir, pero consultar el detalle y atenderse debe ser ágil; el nivel de detalle puede ser aprovechado por quien quiera jugar de forma más cuidadosa. Las lesiones graves sí pueden imponer consecuencias reales, pero no se debe convertir la lentitud en requisito universal.

La intención es que las lesiones tengan consecuencias físicas significativas y legibles, coherentes con la filosofía de interfaz mínima, sin reducirlas a una barra de vida. Todavía no están definidos el catálogo completo de lesiones, su localización y gravedad, las reglas de infección, los tratamientos exactos, la persistencia, la recuperación, las condiciones concretas de muerte ni el balance. Los ejemplos anteriores expresan la dirección del usuario, no una especificación cerrada.

## Alcance y límites actuales

- El objetivo es una demo/prototipo, no diseñar de entrada un juego completo.
- La idea todavía no tiene nombre definitivo.
- No hay motor, plataforma, perspectiva final, duración de demo ni alcance de contenido aprobados en este documento.
- No se ha definido una historia principal que explique el misterio.
- No se debe asumir que todas las ideas enumeradas entrarán en la primera demo.
- La selección de sistemas para el prototipo deberá hacerse después de definir la experiencia mínima jugable.

## Principales preguntas abiertas

1. ¿Cuál será el nombre definitivo y el slug del repositorio?
2. ¿Qué experiencia concreta debe demostrar la primera demo?
3. ¿Cuál es el bucle principal de juego y cuánto dura una expedición típica?
4. ¿Qué parte del mundo se construirá para el prototipo?
5. ¿Qué especies y comportamientos son imprescindibles para probar la fantasía?
6. ¿Qué sistemas se simulan realmente y cuáles se abstraen?
7. ¿Cómo se organiza el mapa y qué información revela?
8. ¿Cómo se implementan inventario, crafting, economía y progresión?
9. ¿Qué límites y costes tendrá el barco modular?
10. ¿Cómo se eligen y distribuyen los comerciantes?
11. ¿Cómo se detectan, investigan y abandonan señales las patrullas?
12. ¿Cómo se equilibra la progresión de vehículos?
13. ¿Cómo se combinan el escalado de patrullas con su presencia territorial y los puntos de interés vigilados?
14. ¿Qué sistemas se excluyen explícitamente de la primera demo?

## Relación con documentación futura

Este brief captura el concepto existente. No reemplaza:
- El GDD, que se redactará cuando el alcance de la demo esté suficientemente definido.
- El mapa de sistemas, que describirá dependencias y flujos.
- Los documentos detallados de cada sistema.
- El registro de decisiones aceptadas.
- El plan de prototipado y validación.


## Filosofía de objetivos y progresión

GAME-001 no tiene una campaña principal ni una línea de misiones que dicte qué debe hacer el jugador. La experiencia se construye alrededor de la libertad de explorar y cazar, descubrir el territorio y perseguir objetivos propios. El mundo no presenta una lista permanente de tareas, flechas ni instrucciones que conviertan la aventura en una secuencia obligatoria.

**Principio rector de trabajo: «Explorar para entender, cazar para avanzar».** La exploración y la cacería se refuerzan mutuamente. Explorar permite comprender el territorio, localizar oportunidades, interpretar el comportamiento de la fauna y reconocer amenazas como las patrullas. Cazar puede proporcionar recursos y medios para mejorar armas, equipo y vehículos, haciendo más viables expediciones posteriores y el acceso a lugares más exigentes.

El jugador puede dedicar una salida principalmente a explorar o principalmente a cazar, pero especializarse exclusivamente en una de las dos actividades debe implicar dificultades o menor eficiencia a largo plazo. No se pretende imponer una secuencia rígida ni bloquear artificialmente el mundo: se busca que ambas actividades tengan valor y que progresar en una ayude a progresar en la otra.

Se distinguen tres fuentes de objetivos:

1. **Objetivos personales:** metas que el jugador se plantea por iniciativa propia, como construir un campamento, recorrer una isla en jeep, fotografiar especies, seguir una manada, conseguir una embarcación o investigar un lugar que encontró.
2. **Encargos opcionales:** comerciantes u otros NPC pueden proponer actividades concretas, como fotografiar un dinosaurio o una manada, conseguir una muestra o localizar rastros. Pueden ofrecer dinero, materiales u objetos, pero aceptarlos, ignorarlos o abandonarlos nunca debe bloquear la progresión ni el acceso a la experiencia principal.
3. **Descubrimientos por curiosidad:** lugares, especies, comportamientos, estructuras y acontecimientos que el jugador encuentra sin que nadie se los haya encargado. El valor puede estar en el hallazgo, el registro en el diario o las nuevas posibilidades que abre, sin que todo descubrimiento tenga que convertirse en una recompensa cuantificable.

No hay campaña, objetivos principales, lista obligatoria de misiones ni un objetivo final que marque el cierre de la aventura. Los encargos opcionales no deben convertirse en una campaña disfrazada ni dominar la interfaz. El jugador puede ignorarlos y continuar explorando, cazando, construyendo, fotografiando o simplemente recorriendo el mundo.

La exploración debe tener valor por sí misma. No todo paisaje, cueva, especie o hallazgo necesita entregar dinero, puntos, experiencia o un logro. El mundo debe ofrecer motivos para moverse y descubrir, pero sin ordenar al jugador cómo ni cuándo hacerlo.


## Misterio ambiental y primeros indicios de la isla

La dirección narrativa preferida es **realista y centrada en la intervención humana**, no sobrenatural. No se busca recurrir a dimensiones alternas, portales ni explicaciones mágicas. La historia de la isla debe construirse mediante evidencias dispersas que permitan al jugador formular teorías, sin que necesariamente exista una explicación única, completa y explícitamente confirmada.

La posible explicación de la presencia de fauna prehistórica sigue abierta. Se consideran, sin decidir todavía, factores naturales propios de un territorio remoto, intervención humana mediante investigación genética u otras actividades, o una combinación de ambos. No se ha aprobado una explicación canónica.

### Evidencias y vestigios narrativos

Se quieren combinar distintos tipos de hallazgos:
- Fotografías de equipos de trabajo, especímenes, instalaciones o expediciones.
- Equipamiento científico, incluyendo como posibilidad cámaras de incubación o tecnología relacionada con investigación genética.
- Documentos, registros y fragmentos de información.

Pueden aparecer nombres de organizaciones, sellos, iniciales, números de archivo y referencias vagas a ubicaciones o instalaciones. Se prefiere no utilizar fechas explícitas que fijen una cronología cerrada. La pertenencia de los hallazgos a organizaciones diferentes puede sugerirse y, en ocasiones, hacerse algo más explícita mediante sus identificadores, sin explicar necesariamente todas sus relaciones.

Los vestigios pueden corresponder a organizaciones, grupos o periodos distintos. Algunas pistas podrán conectarse y otras podrán contradecirse o quedar incompletas. El objetivo es que el jugador reconstruya posibles historias a partir de lo que encuentra, no que siga una campaña ni reciba una explicación definitiva.

### Primer contacto humano con la flora

Como hipótesis narrativa inicial, la flora de la isla combina especies modernas y prehistóricas, igual que la fauna. Desde algunas costas, el paisaje puede parecer convencional, con palmeras, pinos y vegetación reconocible. El primer indicio humano no tiene por qué ser un bosque entero: podría ser un arbusto, una planta pequeña o una flor cuyas características no encajan con lo conocido. Ese hallazgo habría motivado estudios botánicos y ecológicos y, posteriormente, el establecimiento de un primer campamento de investigación.

Durante la permanencia y el trabajo de campo, los exploradores habrían encontrado posteriormente fauna inusual y, con el tiempo, un dinosaurio de manera inequívoca. Esta secuencia se inspira en la idea de descubrir primero señales vegetales de un ecosistema antiguo, antes del primer encuentro evidente con grandes animales prehistóricos.

Esta secuencia es una **hipótesis conceptual en desarrollo**, no una cronología definitiva ni una escena ya diseñada. Quedan pendientes la especie concreta, sus rasgos distintivos, el lugar del primer hallazgo, la reacción de los investigadores y cómo se comunica esa evidencia al jugador.

