# PSBits · Planet System Bits

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

PSBits es un explorador interactivo del sistema solar en pixel art. Permite recorrer el Sol, los ocho planetas y Plutón, comparar sus características y descubrir tres curiosidades por cuerpo.

El proyecto combina divulgación astronómica y desarrollo frontend. La idea es hacer que la exploración invite a consultar los datos y sus fuentes, y demostrar cómo una aplicación estática puede ofrecer navegación, animaciones y controles accesibles.

![Captura de PSBits con el mapa estrellado y los diez cuerpos celestes en pixel art](assets/social-preview.png)

## Qué se puede explorar

- Un mapa horizontal con diez sprites y nueve órbitas decorativas. En pantallas estrechas, el mapa se recorre con desplazamiento lateral y la ficha se reorganiza en una columna.
- Una ficha dinámica por cuerpo, con clasificación, descripción, datos astronómicos, notas, referencias de NASA y un ciclo de tres curiosidades. Hay 30 curiosidades en total.
- Un indicador temporal que distingue el día solar, el período de rotación y la rotación ecuatorial aproximada del Sol.
- Un zoom escalonado reversible, estrellas parpadeantes, estrellas fugaces y flotación suave. El modo de movimiento reducido desactiva las animaciones y cambia de vista de inmediato.
- Selección por clic, toque o teclado. Con **Tab** se recorre el mapa y con **Enter** o **Espacio** se abre la ficha. **Volver** devuelve el foco y recupera la posición del mapa.

## Tecnologías

| Tecnología | Responsabilidad |
| --- | --- |
| HTML5 | Estructura semántica, botones nativos, bloques desplegables y plantillas para cuerpos y órbitas. |
| CSS3 | Identidad visual, fuente local, mapa, fichas adaptables y animaciones ambientales con keyframes. |
| JavaScript | Carga y validación de los datos, renderizado, eventos, estado de navegación y transiciones. |
| JSON | Datos, notas, curiosidades y fuentes astronómicas organizados por cuerpo. |
| SVG | Curvas orbitales decorativas y aro pixelado de selección. |
| Git y GitHub | Historial de desarrollo y alojamiento del repositorio. |
| Vercel | Alojamiento previsto para el sitio estático, después de aprobar el despliegue. |

La aplicación se puede servir directamente desde la raíz del repositorio. Los datos y recursos son archivos locales y el navegador se encarga del renderizado. Esto permite usar JavaScript puro y desplegar sin framework, backend, base de datos, variables de entorno ni compilación.

## Estructura

```text
.
├── index.html             # Estructura, metadatos y plantillas
├── style.css              # Identidad visual, layout y animaciones
├── main.js                # Datos, interacción y estados
├── data/
│   └── planets.json       # Datos, notas, curiosidades y fuentes
├── assets/
│   ├── bg/
│   │   └── space.png      # Fondo común a ambas vistas
│   ├── fonts/
│   │   ├── PressStart2P.ttf
│   │   ├── FONTLOG.txt
│   │   └── LICENSE.txt
│   ├── planets/           # Diez sprites PNG identificados por cuerpo
│   ├── favicon.ico        # Favicon derivado del sprite de la Tierra
│   └── social-preview.png # Captura real del mapa para el README y redes
├── .gitignore
└── README.md
```

## Cómo funciona

```mermaid
flowchart LR
  JSON["planets.json"] --> Validacion["fetch y validación"]
  Validacion --> Datos["Registros válidos por ID"]
  Datos --> Mapa["Mapa con sprites y órbitas SVG"]
  Mapa -->|Seleccionar| Entrada["Zoom de entrada"]
  Datos --> Ficha["Ficha, indicador y curiosidades"]
  Entrada --> Ficha
  Ficha -->|Volver| Regreso["Zoom inverso"]
  Regreso --> Mapa
```

1. **Carga de datos.** `index.html` carga `main.js` con `defer`. El script lee `data/planets.json` mediante `fetch`. Comprueba el estado HTTP, el formato JSON y la estructura de los registros. Verifica los identificadores esperados y únicos, los 16 campos, los tipos de los datos, las tres curiosidades y los enlaces HTTPS de NASA. Si un registro es inválido, los demás pueden seguir apareciendo.
2. **Construcción del mapa.** El script clona las plantillas HTML y agrupa los nodos en fragmentos antes de insertarlos. Cada ID se vincula con `assets/planets/<id>.png`. La capa SVG contiene una curva por cuerpo, salvo el Sol. El cuerpo y su curva comparten las coordenadas CSS de base. Solo la ilustración, el aro y el rótulo flotan.
3. **Selección y ficha.** Un evento delegado escucha la activación de los botones. El estado distingue mapa, entrada, ficha y regreso. Durante las transiciones, la vista correspondiente se bloquea con `inert` y los eventos de activación repetida se descartan. La misma ficha muestra los datos del cuerpo seleccionado. Los valores se formatean en español con `Intl.NumberFormat`, los campos nulos se omiten y las notas y fuentes quedan en un desplegable.
4. **Tiempo y curiosidades.** El indicador usa el día solar para los planetas rocosos y Plutón, el período de rotación para los gigantes y la rotación ecuatorial aproximada para el Sol. Es un valor estático. El botón **Siguiente** recorre las tres curiosidades en ciclo. Cada selección vuelve a la primera y la región activa anuncia el cambio.
5. **Transiciones y regreso.** La Web Animations API mide la posición real del sprite y lo acerca a la ficha en seis pasos de 780 ms. Una copia temporal se mueve mientras el sprite original se oculta y el mapa se desvanece. Al volver, se invierte el recorrido, se recupera el desplazamiento y se restaura el foco. Si cambia el tamaño de la ventana durante el zoom, la vista se ajusta a la nueva distribución.
6. **Animaciones ambientales.** Los keyframes de CSS controlan el parpadeo y la flotación. Una única estrella fugaz se reutiliza con un temporizador que espera entre 8 y 15 segundos. `visibilitychange` suspende el temporizador en pestañas ocultas y `matchMedia` aplica la preferencia de movimiento reducido.
7. **Adaptación y errores.** Las media queries reorganizan la ficha y muestran los nombres cuando el dispositivo carece de hover. El mapa conserva el orden horizontal y desplaza al cuerpo enfocado dentro del área visible. Los problemas de carga se informan en pantalla. Si falta un PNG, el cuerpo conserva su botón y se muestra un marcador o un aviso en su ficha.

## Decisiones técnicas

- **Separar estructura, presentación, lógica y datos.** Las fichas se actualizan desde un único JSON. Esto evita duplicar contenido astronómico en el HTML.
- **Reutilizar plantillas y elementos nativos.** Los botones reciben activación de teclado y toque del navegador. Las plantillas evitan repetir el marcado de los cuerpos y las órbitas.
- **Servir los recursos localmente.** Sprites, fondo, fuente y datos se entregan con la aplicación. Los enlaces de NASA son referencias de lectura.
- **Mantener una arquitectura estática.** La carpeta raíz se puede servir desde un host estático. El despliegue no necesita scripts de instalación, compilación ni credenciales de la aplicación.

## Ejecución local

```sh
git clone https://github.com/Martocarp/SOLAR-SYSTEM-WEB.git
cd SOLAR-SYSTEM-WEB
code .
```

En VS Code, abrí `index.html` con **Live Server** si ya lo tenés. También podés usar cualquier servidor HTTP local. Por ejemplo, si Python está disponible:

```sh
python -m http.server 8000
```

Abrí [http://localhost:8000](http://localhost:8000) en el navegador. Usá HTTP porque, al abrir `index.html` mediante `file://`, el navegador puede bloquear el `fetch` del JSON local por sus reglas de origen.

## Despliegue

El sitio está preparado para servir `index.html` y los archivos estáticos desde la raíz en Vercel, sin paso de compilación. Cuando se confirme el dominio, agregá la URL canónica y `og:url`, actualizá las etiquetas de imagen social a URLs absolutas y publicá `robots.txt` y `sitemap.xml` con las rutas definitivas.

## Historial de desarrollo

El proyecto avanzó por etapas con ramas de trabajo, commits descriptivos y revisión antes de integrar. El historial registra el mapa, las fichas, las animaciones y el ajuste responsive. `main` reúne las entregas aprobadas.

## Fuentes y créditos

- Los registros enlazan las referencias específicas consultadas para cada cuerpo. Se pueden abrir desde **Notas y fuentes de NASA**. [NASA Solar System Exploration](https://science.nasa.gov/solar-system/) · [NASA Planetary Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/)
- Los sprites y el fondo pixel art se crearon con asistencia de inteligencia artificial para PSBits. Los tamaños, posiciones y órbitas ilustran la composición del mapa y se muestran fuera de escala astronómica.
- **Press Start 2P**, de Cody «CodeMan38» Boisclair, se distribuye bajo la **SIL Open Font License 1.1**. [Licencia de la fuente](assets/fonts/LICENSE.txt) · [Avisos y cambios](assets/fonts/FONTLOG.txt)
