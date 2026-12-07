# PSBits — PROJECT_CONTEXT

Versión 1.1 de especificación funcional y metodología de desarrollo · 2026-12-07
Coordinación: 00 CONTROL
Estado: diseño principal aprobado, recursos y estructura disponibles en el ZIP revisado, prompts por etapas preparados; implementación y pruebas de frontend pendientes. Esta versión actualiza v1.0 sin ampliar el alcance funcional V1.

## 1. Objetivo y alcance
PSBits (Planet System Bits) es una maqueta educativa interactiva del sistema solar en pixel art 2D para un portfolio Junior Full Stack Developer. Prioridad: publicar un MVP atractivo, funcional y simple, sin sobreingeniería.

Exactamente diez cuerpos en este orden: Sol (estrella), Mercurio, Venus, Tierra, Marte, Júpiter, Saturno, Urano, Neptuno (ocho planetas) y Plutón (planeta enano). Todos seleccionables por clic, toque y controles accesibles de teclado. Cada uno tiene un sprite y una ficha alimentada por JSON local. La interfaz incluye vista general, estado de selección y vista de detalle con regreso. No se requieren escalas ni órbitas científicas.

Fuera de alcance: lunas, asteroides, cometas, física gravitatoria, órbitas científicas o movimiento orbital real, 3D, sonidos, cuentas, autenticación, backend, administración, multijugador, comparaciones avanzadas y contenido enciclopédico extenso. No sumar funcionalidades sin autorización.

## 2. Identidad y recursos gráficos
- Nombre oficial aprobado: PSBits. Significado: Planet System Bits.
- Repositorio propuesto: `psbits`. Demo preferida: `psbits.vercel.app`; alternativa: `psbits-space.vercel.app`. Disponibilidad no confirmada. No comprar dominio.
- Favicon de Saturno y eslogan «Explore space in pixels»: propuestas, no requisitos aprobados. Los prompts de implementación establecen interfaz en español, coherente con las fichas; el eslogan permanece como propuesta.
- Diez sprites y fondo estrellado oscuro aprobados visualmente por el usuario y CONTROL a partir de las muestras compartidas. Arte pixel art 2D, sombras violetas, paleta vibrante y coherencia de iluminación. Usar los recursos definitivos sin rediseñarlos; preservar nitidez al ampliar (`image-rendering: pixelated` como opción CSS). En el ZIP revisado se comprobaron diez PNG RGBA de 1254 × 1254 px con píxeles transparentes y nombres coincidentes con los IDs. Fondo PNG RGB de 1672 × 941 px. Quedan por comprobar márgenes, nitidez y rendimiento en la interfaz real. Usar recursos originales o con permiso; no redistribuir la referencia de Google de licencia no verificada. Documentar asistencia de IA y créditos pertinentes en README.
- Fondo base estático PNG/WebP, oscuro, con estrellas; efectos superpuestos. Sin GIF.
- Fuente principal aprobada: Press Start 2P, local, para títulos, nombres, controles e indicador temporal. Fuente secundaria legible: pendiente de elección; se propone una pila de fuentes de sistema sin dependencia. Se inspeccionó el ZIP aportado: `PressStart2P.ttf`, `LICENSE.txt`, `FONTLOG.txt`; incluye licencia SIL OFL 1.1. Conservar avisos y licencia junto a la fuente al distribuir el proyecto.
- Interfaz pixelada aprobada: esquinas escalonadas, botones y paneles retro, bordes gris violáceo, texto blanco/gris claro, acento amarillo. Paleta de referencia de las maquetas: fondo `#090812`, panel `#171524`, borde `#77718F`, texto `#F4F2FF`, texto secundario `#A8A3BC`, selección `#FFDF45`. Ajustar contraste/tamaños durante pruebas; valores finos no son inmutables.

## 3. Vista general y selección
- Distribución horizontal intercalada: Sol destacado, único centrado verticalmente a la izquierda; los nueve cuerpos restantes alternan alturas de izquierda a derecha en el orden aprobado.
- Líneas orbitales decorativas curvas/semiverticales, detrás de los sprites, finas, tenues, sin pretensión de precisión física. El boceto del usuario es la referencia conceptual. Se propone SVG/CSS; arquitectura por definir.
- Tamaños relativos representativos, no escala real. Dar espacio suficiente a Saturno y sus anillos; mantener áreas de interacción cómodas para Mercurio y Plutón. Posiciones, proporciones y grosor exactos se ajustarán con los recursos reales.
- Hover: mismo sprite y tamaño, aro amarillo pixelado alrededor, nombre del cuerpo, cursor de mano. No sustituir por brillo de color ni escalado continuo. Adaptar el aro a Saturno para que no corte los anillos (detalle técnico propuesto). Retirar indicador al salir; clic abre ficha. Propuesta de foco de teclado equivalente y activación mediante Enter/Espacio.
- En pantallas táctiles, toque abre directamente la ficha; nombres visibles como propuesta de usabilidad, no depender del hover.

## 4. Vista de detalle
- Escritorio: sprite ampliado a la izquierda, indicador temporal independiente debajo; panel informativo a la derecha con nombre, clasificación, descripción, datos y bloque de curiosidades. Botón Volver arriba a la izquierda (posición propuesta a partir del diseño conceptual). Fondo espacial compartido.
- Indicador estático, sin reloj en funcionamiento, cuenta regresiva ni contador. Mostrar duración del día usando `solarDayHours` en planetas rocosos y Plutón; en gigantes gaseosos/helados usar `rotationHours` con etiqueta «Período de rotación»; en el Sol mostrar «Rotación ecuatorial» aproximada. Formatear horas/minutos o días según magnitud, con unidades y aproximación cuando corresponda. No confundir día solar con rotación sideral.
- Tres curiosidades por cuerpo: mostrar una por vez, botón Siguiente, ciclo 1→2→3→1. Propuesta de contador 1/3 y reinicio a la primera al seleccionar otro cuerpo. No cambiar el archivo JSON para avanzar curiosidades.
- Ocultar campos nulos; no presentar el Sol como planeta. Usar etiquetas científicas adecuadas y hacer accesibles las aclaraciones y las fuentes; ubicación exacta de notas y fuentes queda por resolver con CÓDIGO.

## 5. Animaciones aprobadas
- Estrellas parpadeantes, estrellas fugaces ocasionales y flotación leve de los cuerpos. Órbitas y fondo base estáticos. No simular traslación orbital.
- Parámetros iniciales propuestos: flotación de 3–6 px, lenta y desincronizada; fugaces cada 8–15 s; ajustar intensidad/frecuencia durante las pruebas. No interceptar clics o toques con efectos decorativos.
- Zoom escalonado reversible aprobado: 6 saltos y duración inicial de 780 ms. Al seleccionar, desaparecer suavemente los demás cuerpos y órbitas, ampliar y desplazar sprite seleccionado a la izquierda (escritorio) o a su posición de detalle (móvil), mostrar ficha al finalizar. Volver oculta ficha, reproduce zoom inverso y recupera vista general. Evitar dobles activaciones durante la transición; restaurar estado/foco. Propuestas de implementación: CSS `steps()` y JS mínimo; respetar `prefers-reduced-motion`.

## 6. Responsive
- Aprobado: conservar distribución horizontal intercalada en celulares, con desplazamiento lateral táctil, sin convertir la vista general en galería vertical. Sol al inicio; todos los cuerpos accesibles, incluidos los extremos. Mantener el fondo, órbitas y estética.
- Escritorio: aprovechar ancho disponible; scroll lateral si hace falta para no comprimir demasiado. Tablets: adaptar sin sacrificar tamaño/legibilidad. Breakpoints exactos por definir; referencia previa de 768 y 1024 px, no obligación.
- Propuestas a validar en pruebas: ficha móvil vertical (sprite, indicador, panel) con scroll vertical si se necesita; botón Volver accesible; restaurar posición horizontal previa al regresar; nombres visibles en táctil y pista de deslizamiento; controles táctiles suficientes. Evitar desbordamientos no intencionales y recortes de Saturno.

## 7. Contrato de datos — entrega INFORMACIÓN
Archivo: `data/planets.json`. Informe de 02 INFORMACIÓN aportado por el usuario: completado y validado programáticamente, 10 registros, 16 campos por registro, 10 descripciones, 30 curiosidades y 29 URLs únicas de NASA, codificación UTF-8. CONTROL inspeccionó `data/planets.json` del ZIP: JSON UTF-8 parseable, diez registros en el orden esperado, dieciséis campos por registro, tres curiosidades por registro y 29 URLs únicas. No se repitió la verificación científica de valores ni la comprobación de las URLs. Quedan pendientes carga e integración en navegador.

Campos aprobados:
| Campo | Tipo/uso |
|---|---|
| `id` | string único, inglés, minúsculas |
| `name` | string, español |
| `classification` | string |
| `diameterKm` | número, km |
| `distanceFromSunKm` | número o null, km |
| `gravityMs2` | número, m/s² |
| `rotationHours` | número, horas terrestres |
| `solarDayHours` | número o null, horas terrestres |
| `orbitalPeriodDays` | número o null, días terrestres |
| `temperatureC` | número, °C de referencia |
| `ageYears` | número o null, años |
| `coreTemperatureC` | número o null, °C |
| `description` | string |
| `curiosities` | array de exactamente tres strings |
| `notes` | string de aclaraciones |
| `sources` | array de URLs |

IDs esperados, a verificar con archivo: `sun`, `mercury`, `venus`, `earth`, `mars`, `jupiter`, `saturn`, `uranus`, `neptune`, `pluto`. No usar propiedades `curiosities1/2/3`. Mantener números sin unidades en los datos; formatear para la UI en español. Conservar notas y referencias. El informe indica diámetros medios volumétricos, distancias basadas en semieje mayor, referencias atmosféricas a 1 bar para temperatura/gravedad de gigantes, rotaciones retrógradas aclaradas, Saturno basado en Cassini y Urano actualizado con Hubble 2025. No reinterpretar ni cambiar valores sin revisión de INFORMACIÓN.

## 8. Stack y estructura del proyecto
Aprobado: HTML5, CSS3, JavaScript, JSON, PNG/WebP, Git/GitHub, Vercel. Vite opcional; preferencia por web estática sin build ni dependencias. No React, Three.js, Express, bases de datos, APIs obligatorias o frameworks complejos. CÓDIGO debe justificar cualquier dependencia y consultar cambios importantes. Una página con dos estados de UI (general/detalle), sin cámara ni enrutamiento complejo, es la propuesta inicial.

Estructura real según PSBits.zip, a conservar en VS Code:
```
PSBits/
  index.html
  style.css
  main.js
  data/planets.json
  assets/
    planets/         # sun.png, mercury.png, venus.png, earth.png, mars.png,
                     # jupiter.png, saturn.png, uranus.png, neptune.png, pluto.png
    bg/Cielo estrellado pixelado profundo.png
    fonts/PressStart2P.ttf
    fonts/LICENSE.txt
    fonts/FONTLOG.txt
  PROJECT_CONTEXT.md # incorporar este documento en la raíz
  .gitignore         # crear si falta
  README.md          # etapa 05
```
No reorganizar carpetas ni renombrar recursos innecesariamente. Inspeccionar los nombres reales en VS Code y usar las rutas existentes; el ZIP es una referencia, no prueba del estado local actual. En el ZIP, HTML es inicial y CSS/JS están vacíos. Utilizar una única página, dos estados de UI, sin build ni dependencias. Ejecutar mediante servidor HTTP local (por ejemplo Live Server), no mediante file://. Integrar `lang="es"` y carga correcta de JavaScript. No modificar datos astronómicos ni sprites aprobados.

## 9. Estado y metodología de desarrollo
| Área | Estado |
|---|---|
| CONTROL | Alcance, identidad y diseño principal aprobados |
| SPRITES | Diez cuerpos y fondo aprobados; formato y transparencia comprobados en ZIP |
| INFORMACIÓN | Completada según informe; estructura del JSON comprobada en ZIP |
| CÓDIGO | Apoyo técnico y correcciones |
| PROMPTS | Cinco etapas de implementación y prompts de corrección, merge y publicación preparados |
| Codex en VS Code | Responsable de implementación; inicio autorizado para etapa 01, ejecución aún no acreditada |
| Pruebas y publicación | Pendientes |

### Flujo Git y aprobación obligatoria
La metodología de un único prompt integral queda reemplazada por cinco etapas secuenciales, cada una en su propia rama. `main` conserva la última versión aprobada. Verificar repositorio, historial y estado del directorio antes de comenzar; si falta un repositorio o un commit base en `main`, informar y preparar esa base con autorización del usuario. No descartar cambios ni sobrescribir historial. Cada etapa nace desde `main` con la anterior ya integrada y el directorio limpio. Codex implementa únicamente la etapa autorizada, ejecuta las pruebas disponibles, registra cambios mediante commits descriptivos y entrega un informe de archivos, resultados, limitaciones y estado Git. CONTROL y el usuario revisan manualmente; las correcciones permanecen en la misma rama. Solo después de aprobación expresa se autoriza el merge a `main`, preferentemente conservando commit de merge y rama. No avanzar automáticamente, no publicar ni crear tags sin autorización.

| Etapa | Rama | Entrega a verificar antes del merge |
|---|---|---|
| 01 — Vista general | `feature/01-solar-system` | HTML/CSS, diez sprites, fondo, tipografía, disposición intercalada, órbitas, hover/foco. Sin fichas ni animaciones todavía. |
| 02 — Información e interactividad | `feature/02-planet-details` | JSON local, selección de los diez cuerpos, ficha reutilizable, indicador temporal, curiosidades, retorno y errores básicos. Cambio de vista inmediato provisional. |
| 03 — Animaciones | `feature/03-animations` | Estrellas parpadeantes, fugaces, flotación, zoom escalonado reversible de seis pasos, estados y movimiento reducido. |
| 04 — Responsive y accesibilidad | `feature/04-responsive` | Scroll horizontal táctil, ficha móvil vertical, restauración de posición, foco y teclado, pruebas en resoluciones representativas. |
| 05 — Preparación V1 | `release/05-v1` | Auditoría, pruebas integrales, README, propuesta de favicon, revisión de rendimiento y preparación de sitio estático para Vercel. |

Publicación: tras aprobar e integrar etapa 05, solicitar autorización explícita para publicar en GitHub y Vercel, verificar demo real, actualizar README y etiquetar `v1.0.0` en el commit final aprobado. No comprar dominio ni contratar servicios pagos. No declarar pruebas, merges o despliegues no realizados.

Pendientes menores: detalles finos de UI y animaciones, fuente secundaria de sistema, validación de ficha móvil vertical y restauración de scroll, ubicación de fuentes/notas, favicon, eslogan y disponibilidad del dominio. Resolver con la alternativa más simple dentro del alcance y distinguir propuesto, aprobado, implementado y verificado. Los prompts de cada etapa complementan este documento; respetar la versión más reciente aprobada por CONTROL.

## 10. Criterios de aceptación V1
- [ ] Diez cuerpos visibles o alcanzables con scroll, orden correcto, sprites nítidos/coherentes y sin recortes; Sol estrella y Plutón planeta enano.
- [ ] Vista general horizontal intercalada, órbitas decorativas, fondo aprobado, aro amarillo y nombre al hover; selección por clic/toque y teclado.
- [ ] Zoom escalonado reversible, ficha correcta, indicador estático según tipo de cuerpo y regreso funcional para cada uno de los diez.
- [ ] JSON cargado localmente y validado: diez registros, 16 campos, tres curiosidades por registro; ciclo 1→2→3→1; valores nulos ocultos, fuentes/notas disponibles, errores básicos de carga, datos incompletos y sprite ausente controlados.
- [ ] Estrellas parpadeantes/fugaces y flotación sutil; controles accesibles, movimiento reducido respetado; sin animación orbital física.
- [ ] Escritorio y celular utilizables, scroll horizontal táctil en vista general, detalle legible; sin errores evidentes de consola durante uso normal.
- [ ] README claro con instrucciones, créditos/licencias y enlace de demo; GitHub público y demo gratuita Vercel publicados y comprobados.

## Historial
- 2026-12-07 — v0.1: planificación inicial SOLAR SYSTEM, alcance de diez cuerpos y stack.
- 2026-12-07 — v1.0: nombre PSBits, recursos visuales aprobados, diseño funcional y animaciones consolidados; informe de INFORMACIÓN recibido. Sin implementación ni pruebas de frontend acreditadas. Parámetros no confirmados se distinguen como propuestas.

- 2026-12-07 — v1.1: estructura real del ZIP, comprobación estructural de JSON y recursos, regreso a Codex y metodología de cinco etapas con ramas Git y aprobación previa a cada merge. Sin modificaciones de alcance funcional.
