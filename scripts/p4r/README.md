# Persona 4 Revival · plan para el día del lanzamiento (18/2/2027)

La sección ya está armada en `src/games/p4r` (copia de Golden, colores de Revival). En la web se ve la página
**«Muy pronto»** (`components/ComingSoon.tsx`) y las rutas de las secciones en preparación vuelven a ella.
La versión completa solo aparece con `npm run dev` o abriendo la web con `?preview=p4r` (se apaga con `?preview=off`).
Mientras tanto usa los datos de Golden como provisorios.

## Qué sabemos del juego
- Unreal Engine (como P3 Reload). Texto en español de España y Latinoamérica.
- Afinidades: **un solo Físico** + Fuego, Hielo, Eléctrico, Viento, Luz y Oscuridad (+ Todopoderoso). Igual que Golden.
- Colores: amarillo `#ffe600`, naranja `#ff9a00`, crema `#fff8dc` y el gris de los recuadros del juego `#6d6c5d` (en lugar del negro).
- Colores del juego: PS `#51aae1 → #28d6e6`, PE `#6bdb1e → #92e71c` (en la web solo se usan en textos, sin barras).
- Personas DLC: Set 1 y 2 de P3R (Orpheus, Thanatos, Messiah / Athena, Psyche, Orpheus Telos) y Set 1 y 2 de P5R
  (Arsène, Raoul, Satanael / el set 2 se confirma el día 1). Juan tiene la edición con los DLC.

## Día 1 (en este orden)

1. **Fusiones (lo más rápido).** aqiu384/megaten-fusion-tool tuvo P3 Reload completo al día siguiente del lanzamiento.
   Cuando aparezca la carpeta de Revival en `src/app/`:
   ```
   git clone --depth 1 https://github.com/aqiu384/megaten-fusion-tool /tmp/aqiu
   node scripts/import-p4r/import.mjs /tmp/aqiu/src/app/<carpeta>/data $(git -C /tmp/aqiu rev-parse HEAD) --probar
   ```
   Con `--probar` solo muestra el resultado; si está bien, repetir sin eso para escribir los archivos.
   Entiende el formato de Golden y el de P3 Reload. Si aparece algo que no conoce, avisa y no escribe nada.
   Correr los tests del motor (`src/games/p4r/fusion/engine.test.ts`) y probar 3 o 4 fusiones en el juego.

2. **Nombres oficiales en español, descripciones e imágenes (FModel).** Mismo proceso que P3 Reload (`scripts/p3r-extract`):
   - Abrir la carpeta `Content/Paks` del juego en FModel (solo lectura, no se toca la instalación).
   - Cargar la clave AES que publique la comunidad (Discord de Persona Modding). No se saca del programa.
   - Si FModel pide "mappings" (.usmap), usar el que comparta la comunidad.
   - Exportar como "Properties (.json)" las carpetas de nombres y textos (`L10N/es`, `L10N/en`) a `Desktop\P4R-datos`.
   - (Las imágenes no salen de acá: ver el paso 3.)

3. **Imágenes (las saca Juan).** Revival usa modelos 3D, así que las ilustraciones de Golden se reemplazan:
   - Personas y retratos de los vínculos: capturas del juego que pasa Juan, en pose normal.
   - Se recortan, se pasa el fondo a transparente y se guardan como WebP en `src/games/p4r/assets/personas`
     y `src/games/p4r/assets/links` (mismo nombre que el id: `izanagi.webp`, `magician.webp` para Yosuke…).
   - No hay que cambiar rutas: cada captura reemplaza sola a la imagen de Golden con el mismo nombre.
   - Correr `python3 scripts/make-thumbs.py` para generar las miniaturas de las Personas.
   - La ficha de cada Persona espeja la imagen (clase `p4g-art--flip`): revisar si con las capturas hace falta.

4. **Vínculos y clases.** Empezar con los de Golden (ya están en `src/games/p4r/data`) y corregir con lo que cambió en Revival
   (guías de Game8, RPG Site, etc. y los textos exportados). Revisar el pronóstico y las skill cards: eran del Golden.

5. **Publicar.**
   - Sumar cada sección ya comprobada a `P4R_READY` (`src/games/p4r/config.ts`): pasa a «Disponible» y aparece en el menú.
     Con las cuatro vuelve la portada completa. Ahí se borran `src/core/preview.ts`, `ComingSoon` y `PreviewBanner`.
   - Supabase: aplicar `supabase/migrations/20270218_builds_game_p4r.sql` antes de abrir las builds.
   - Actualizar `HOME_STATS.p4r` (el test avisa) y la imagen para redes (`public/og-saga.png`).
