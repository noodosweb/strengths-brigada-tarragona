# Brigades de Parcs i Jardins i arbrat de Tarragona

Web en Astro amb contingut d'ArcGIS (Experience Builder i StoryMaps) i la capçalera de tarragona.cat.

| Ruta | Pestanya |
|---|---|
| `/` | Redirigeix a `/parcs-i-jardins` |
| `/parcs-i-jardins` | Brigada municipal de Parcs i Jardins (StoryMap incrustat) |
| `/parcs-i-jardins/brigada-nova` | La mateixa pàgina sense iframe (provisional, fins que el client triï). S'actualitza amb `node scripts/sync-storymap.mjs` |
| `/parcs-i-jardins/brigada` | Redirigeix a `/parcs-i-jardins` |
| `/parcs-i-jardins/mapa-arbrat` | Mapa de l'arbrat de Tarragona (Power BI incrustat) |
| `/parcs-i-jardins/beneficis-arbrat` | Beneficis de l'arbrat (fora del menú, enllaçada des del mapa) |
| `/parcs-i-jardins/noticies` | Notícies |
| `/avis-legal` | Avís legal (peu de pàgina) |
| `/politica-de-privacitat` | Política de privacitat (peu de pàgina) |
| `/politica-de-cookies` | Política de cookies (peu de pàgina) |

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

Les pàgines legals no vénen d'ArcGIS: estan adaptades de les de tarragona.cat (avis-legal, politica-de-privacitat, politica-de-cookies) al domini www.brigadadetarragona.cat. El peu de pàgina és a `src/components/Footer.astro`.

Cookies: per decisió de l'Ajuntament no hi ha bàner; el Power BI i el StoryMap es carreguen per defecte i només es bloquegen si l'usuari els rebutja des de «Configuració de cookies» (peu de pàgina). El panell és a `src/components/CookieConsent.astro`, la lògica a `src/lib/consent.ts` i tots dos es carreguen amb `src/components/ConsentEmbed.astro`. Si s'afegeix qualsevol contingut de tercers que instal·li cookies (vídeos, mapes, analítica...), cal passar-lo per `ConsentEmbed`, afegir-lo a `/politica-de-cookies` i incrementar `CONSENT_VERSION`.

L'URL del Power BI és a `src/pages/parcs-i-jardins/mapa-arbrat.astro` (`POWERBI_URL`) i la del StoryMap a `src/pages/parcs-i-jardins/index.astro` (`STORYMAP_URL`).
