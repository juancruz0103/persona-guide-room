# Persona Guide Room

Guía interactiva de la saga **Persona**: calculadoras de fusiones, guías de confidentes y vínculos, respuestas de clase y builds de Personas armadas por la comunidad. Cubre seis juegos, y cada uno tiene una estética inspirada en sus menús.

> Proyecto fan, no oficial. Persona es propiedad de ATLUS / SEGA.

🔗 **Sitio:** https://personaguy.personaguide.workers.dev/

---

## Juegos

| Juego | Calculadora | Confidentes / vínculos | Clases | Builds | Extra |
|---|---|---|---|---|---|
| **Persona 5 Royal** | 232 Personas | 23 confidentes | ✅ | ✅ | Skill cards, silla eléctrica, Treasure Demons |
| **Persona 5** (original) | 210 Personas | 21 confidentes | ✅ | ✅ | Sin lo que agregó Royal |
| **Persona 3 Reload** | 194 Personas | 22 vínculos | ✅ | ✅ | Objetos de corazón, compañeros |
| **Persona 4 Golden** | 205 Personas | Vínculos | ✅ | ✅ | Pronóstico de fusiones, skill cards |
| **Persona 5 Strikers** | 67 Personas | Habilidades de VÍNCULO | — | ✅ | Dónde encontrar cada Persona |
| **Persona 5 Tactica** | 206 Personas | — | — | — | Ladrones Fantasma: árboles de habilidades y armas |

**En preparación:** Persona 4 Revival (sale el 18 de febrero de 2027). La sección ya está armada con su propia paleta (amarillo, naranja y gris) y se publica cuando salga el juego, con los datos oficiales.

## Qué tiene

### Calculadoras de fusiones
- Fusión de dos Personas, búsqueda inversa («¿Cómo la consigo?») y fusiones especiales y avanzadas.
- Las combinaciones se pueden ordenar por ingrediente (A-Z) o por nivel sin separar los pares.
- Fichas de cada Persona: estadísticas, afinidades, habilidades y, según el juego, rasgo, skill card u objeto de la silla eléctrica.
- Opciones para incluir o excluir DLC y Treasure Demons.

### Confidentes y vínculos
- Las mejores respuestas rango por rango, con los diálogos oficiales del juego cuando están disponibles.
- Dónde y cuándo encontrar a cada personaje, rutas de romance, fechas límite y recompensas.
- Seguimiento de progreso, guardado en el navegador o en la cuenta.

### Respuestas de clase
- Preguntas de profesores, ayudas a los amigos y exámenes, filtrables por mes, día y tipo.

### Builds de la comunidad
- Rutas de fusión paso a paso con fotos, herencia de habilidades, skill cards y notas por paso.
- Panel automático de requisitos: confidentes al máximo, DLC y avance de la historia (con aviso de spoiler).
- Editor guiado que verifica cada combinación con el motor de fusiones.
- **Borrador automático:** si la página se recarga sin querer, lo que estabas armando se recupera (se guarda 30 minutos en el navegador).
- Comentarios, «me gusta» y reportes.

### Cuentas y moderación
- Entrada con Google (la cuenta se crea sola la primera vez).
- «Mi perfil» con el progreso de confidentes, Personas favoritas y builds propias de todos los juegos.
- Filtro de palabras prohibidas (detecta variantes con puntos, espacios y números), límites anti-spam, reportes y panel de administración.

### Español e inglés
- Detecta el idioma del navegador y tiene un botón para cambiarlo.
- Donde el juego trae español oficial se usan sus nombres. Persona 5 original no tiene traducción oficial al español y la web lo aclara.

## Rendimiento

- **Login bajo demanda:** la librería de Supabase solo se descarga si hay una sesión abierta o una página la necesita. La portada pasó de 263 KB a 98 KB.
- **Portadas sin datos:** los números de cada portada están fijos (un test avisa si dejan de coincidir con los datos), así no se descargan todas las Personas para contarlas.
- **Caché de un año** para los archivos con versión en el nombre (`public/_headers`).
- Imágenes con carga diferida y páginas separadas por sección.

## Tecnologías

- **React 18 + TypeScript**: interfaz por componentes, tipada.
- **Vite**: servidor de desarrollo y build.
- **React Router (HashRouter)**: rutas que funcionan en cualquier hosting estático.
- **CSS Modules + variables CSS**: estilos por componente y paleta centralizada por juego.
- **Supabase**: autenticación con Google y base de datos Postgres.
  - Las reglas de seguridad viven en la base: políticas RLS, el filtro de palabras, los límites anti-spam y la protección de campos de administrador.
- **Vitest**: 171 tests del motor de fusiones de cada juego, los filtros, los borradores y los datos.
- **Cloudflare Workers** (archivos estáticos): hosting principal, que se publica solo con cada push a `main`.
- **GitHub Actions + GitHub Pages**: copia de respaldo que redirige al sitio principal.

La clave de Supabase que usa la web es la pública (publishable). Los permisos los controla la base de datos, no el navegador.

## Cómo ejecutarlo

Requisitos: [Node.js](https://nodejs.org/) 20 o superior.

```bash
npm install       # instala dependencias (solo la primera vez)
npm run dev       # abre la web en modo desarrollo
npm test          # corre los tests
npm run build     # genera la versión final en /dist
npm run preview   # sirve la versión final localmente
```

**Actualizar los datos de Personas (ejemplo con Royal):**

```bash
git clone --depth 1 https://github.com/aqiu384/megaten-fusion-tool /tmp/aqiu
node scripts/import-aqiu384/import.mjs /tmp/aqiu/src/app/p5/data $(git -C /tmp/aqiu rev-parse HEAD)
npm test
```

Cada juego tiene su importador en `scripts/` con su propio README (`import-p3r`, `import-p4g`, `p5s-data`, `p5t-data`…).

## Publicación

- **Cloudflare:** la configuración está en `wrangler.jsonc`. Cloudflare corre `npm run build` y después `npx wrangler deploy`. En Cloudflare el sitio vive en la raíz del dominio (`base: '/'`).
- **GitHub Pages:** lo publica `.github/workflows/`. Ahí el sitio vive en `/persona-guide-room/`, y un script en `index.html` redirige al dominio de Cloudflare conservando la sección abierta.
- **Base de datos:** los cambios de esquema están en `supabase/migrations/`.

## Organización de carpetas

```
src/
├─ app/                 Router, layout por juego, cuenta, perfil, admin, «Sobre nosotros», 404
├─ core/
│  ├─ account/          Cliente de Supabase, sesión, progreso, favoritas, builds y borradores
│  ├─ games.ts          Registro de juegos
│  ├─ homeStats.ts      Números de las portadas (+ test)
│  └─ types.ts          Tipos compartidos
├─ i18n/                Idioma: L(es, en) para la interfaz y data-en.json para los datos
├─ shared/
│  ├─ components/       Header, footer, botón de cuenta, selector de idioma, orden de combinaciones...
│  └─ styles/           tokens.css (paleta por juego) y estilos globales
└─ games/
   ├─ p5r/              Persona 5 Royal
   ├─ p5/               Persona 5 (reusa el motor de Royal con sus propios datos)
   ├─ p3r/              Persona 3 Reload
   ├─ p4g/              Persona 4 Golden
   ├─ p4r/              Persona 4 Revival (en preparación)
   ├─ p5s/              Persona 5 Strikers
   └─ p5t/              Persona 5 Tactica
      cada uno con:
      ├─ data/          Tablas propias + generated/ (datos importados)
      ├─ fusion/        Motor de fusiones (TypeScript puro + tests)
      ├─ services/      Lógica separada de la interfaz (+ tests)
      ├─ components/    Componentes propios
      └─ pages/         Pantallas
public/                 Favicon, _headers e imagen de vista previa para redes (og-saga.png)
scripts/                Importadores y extractores de datos de cada juego
supabase/migrations/    Esquema de la base de datos
docs/                   Informe y decisiones del proyecto
```

**Sumar un juego:** crear `src/games/<id>/`, registrarlo en `src/core/games.ts` y definir su paleta en `tokens.css` con `[data-game="<id>"]`.

## Datos

- **Personas, habilidades y reglas de fusión:** [aqiu384/megaten-fusion-tool](https://github.com/aqiu384/megaten-fusion-tool) (Unlicense, dominio público), importadas con los scripts de `scripts/`.
- **Textos oficiales en español e inglés** (nombres, descripciones y diálogos de confidentes y vínculos): extraídos de copias propias de los juegos, sin modificar la instalación ni las partidas.
  - Royal y Golden con CriFsLib, P3 Reload con FModel y Tactica con AssetStudio. Cada proceso está documentado en su carpeta de `scripts/`.
- **Imágenes:** capturas propias de los juegos e ilustraciones oficiales.
- **Persona 5 original y Strikers:** datos de la comunidad y guías verificadas, porque el original solo salió en PlayStation.
- El resto de los textos de la guía están redactados con palabras propias y verificados jugando.

## Roadmap

- ~~**v1:** compendio completo, motor de fusiones, guía de confidentes~~ ✅
- ~~**v2:** cuentas, progreso de confidentes, favoritas, builds de la comunidad, moderación, versión en inglés~~ ✅
- ~~**v3:** Persona 3 Reload con su propia paleta~~ ✅
- ~~**v4:** Persona 4 Golden, Persona 5 Strikers, Persona 5 Tactica y Persona 5 original~~ ✅
- ~~**v5:** rendimiento, orden de combinaciones, borrador automático de builds y vista previa para redes de toda la saga~~ ✅
- **Persona 4 Revival** (18/2/2027): calculadora, vínculos, clases y builds con los datos oficiales del juego, el día del lanzamiento.

## Licencia

Código bajo licencia [MIT](LICENSE). Persona y todo su contenido pertenecen a ATLUS / SEGA.

---

Hecho por **Juan** · [Contacto y donaciones](https://personaguy.personaguide.workers.dev/#/p5r/sobre-nosotros)
