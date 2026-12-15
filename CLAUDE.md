# Brigades de Parcs i Jardins i arbrat de Tarragona

Rèplica en Astro del Experience Builder de ArcGIS "Tarragona Ambitec". ArcGIS es la fuente de verdad del contenido; este repo lo replica.

Instrucciones generales de desarrollo (servidor dev, documentación de Astro): @AGENTS.md

## Sincronizar cambios hechos en ArcGIS

Siempre que alguien diga que se ha editado algo en ArcGIS (textos, imágenes, enlaces, páginas, el Power BI...), no pidas que te describan el cambio ni lo apliques de memoria: conéctate tú a las URLs públicas de ArcGIS, compara con el repo y aplica las diferencias.

### Origen

- Experience ID: `84359429ad5541edb7b8c6e5c4dc71d5`
- Experiencia publicada: `https://experience.arcgis.com/experience/84359429ad5541edb7b8c6e5c4dc71d5/`
- Configuración publicada (JSON, pública, sin login):
  `https://www.arcgis.com/sharing/rest/content/items/84359429ad5541edb7b8c6e5c4dc71d5/data?f=json`
- Metadatos del item (fecha `modified`, estado de publicación):
  `https://www.arcgis.com/sharing/rest/content/items/84359429ad5541edb7b8c6e5c4dc71d5?f=json`

La experiencia se renderiza con JavaScript, así que descargar el HTML de la página no sirve: lee el JSON de configuración (con `curl`), que contiene `pages`, `layouts`, `widgets` (textos, imágenes, botones, embeds) y `publishTimestamp`.

Solo es visible lo **publicado**. Las URLs con `?draft=true` requieren login; si el cambio no aparece en el JSON, lo más probable es que en ArcGIS se haya guardado pero no publicado: avisa al usuario en lugar de inventar el cambio.

### Correspondencia de páginas

| Página en ArcGIS | ID | Archivo en el repo | URL final |
|---|---|---|---|
| Mapa de l'arbrat de Tarragona | `page_4` | `src/pages/parcs-i-jardins/mapa-arbrat.astro` | `/parcs-i-jardins/mapa-arbrat` |
| Beneficis de l'arbrat | `page_7` | `src/pages/parcs-i-jardins/beneficis-arbrat.astro` | `/parcs-i-jardins/beneficis-arbrat` |

Desde diciembre de 2026, `page_6` (portada) y `page_5` (brigada) de esa experiencia ya no se replican, por petición del cliente. Las otras páginas tienen su propio origen:

| Página | Origen en ArcGIS | Archivo en el repo | URL final |
|---|---|---|---|
| Brigada municipal de Parcs i Jardins | StoryMap `da113a2d32964206a895bf9a7676d411`, incrustado por iframe (se actualiza solo) | `src/pages/parcs-i-jardins/index.astro` | `/parcs-i-jardins` |
| Notícies | Experience `ef7b2ce9bea84374ba34a2cc6c3ac633` (mismas URLs de JSON cambiando el ID); imágenes en `.../items/<ID>/resources/images/<widget>/<fichero>` | `src/pages/parcs-i-jardins/noticies.astro` | `/parcs-i-jardins/noticies` |

**Provisional (diciembre de 2026):** la página de la brigada está en dos versiones para que el cliente elija, las dos en el menú: «(iframe)» en `/parcs-i-jardins` y «(clon)» en `/parcs-i-jardins/brigada-nova`. El clon pinta el mismo StoryMap sin iframe (`StoryBlock.astro`, `StoryImage.astro`, `storymap.css`) a partir de `src/data/storymap-brigada.json`. No se actualiza solo: si cambia el StoryMap, ejecuta `node scripts/sync-storymap.mjs`, revisa que no haya tipos de bloque nuevos y vuelve a publicar. Por petición del usuario, la política de cookies, el panel y el aviso legal ya están escritos como si solo existiera el clon (sin Esri). Si al final se queda el iframe, hay que volver a incluir ArcGIS StoryMaps en los tres (texto en el commit f19287d). Si se queda el clon, ponlo en `/parcs-i-jardins`, redirige `/brigada-nova` (astro.config y `.htaccess`) y quita el iframe y el «(clon)» del menú.

La cabecera replica la de tarragona.cat (sección «Neteja i medi ambient») y el menú tiene tres apartados: Brigada (ahora duplicado, ver arriba), Mapa arbrat y Notícies. `beneficis-arbrat` queda fuera del menú, enlazada desde el mapa. `/parcs-i-jardins/brigada` redirige a la portada.

Al hacer scroll aparece una barra fija con el lema, el menú y las redes. El pie también replica el de tarragona.cat, pero con los enlaces legales de este web.

La cabecera y la barra fija están en `src/components/Nav.astro` (menú en `NavMenu.astro`, redes en `SocialLinks.astro`), el pie en `Footer.astro` y los estilos en `src/styles/global.css`.

### Pasos

1. Descarga el JSON de configuración al scratchpad y revisa `publishTimestamp` / `modified` para confirmar que hay una publicación reciente.
2. Recorre cada página (`pages` → `layouts` → `widgets`) y compara textos, imágenes, enlaces y embeds con el archivo `.astro` correspondiente. Revisa todas las páginas replicadas (mapa, beneficis y notícies), no solo la que mencionen.
3. Aplica las diferencias al repo. Si hay imágenes nuevas, descárgalas a `public/images/`. Si aparece o desaparece una página, actualiza también `Nav.astro`, el `README.md` y la tabla de arriba.
4. Mantén lo que es propio de este repo y no viene de ArcGIS: las URLs finales de la tabla, la redirección de `/` a `/parcs-i-jardins` (en `astro.config.mjs`), el menú hamburguesa en móvil, el ajuste del Power BI en móvil, el footer (`src/components/Footer.astro`) las páginas legales (`avis-legal`, `politica-de-privacitat`, `politica-de-cookies`, adaptadas de tarragona.cat) y el consentimiento de cookies (sin banner: el Power BI y el StoryMap cargan por defecto y solo se bloquean si el usuario rechaza desde «Configuració de cookies», por petición del Ajuntament). En `mapa-arbrat.astro` se quitó a petición del cliente el subpunto «fent clic a "Fitxa tècnica"...» aunque siga en ArcGIS: no lo vuelvas a añadir. Si ArcGIS añade un embed nuevo (iframe de terceros), no lo pongas como `<iframe>` directo: usa `ConsentEmbed.astro`, añádelo a la política de cookies y sube `CONSENT_VERSION` en `src/lib/consent.ts`.
5. Ejecuta `npx astro build` y resume al usuario qué ha cambiado, página por página (o di que no hay diferencias).
