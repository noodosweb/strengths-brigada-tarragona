# Brigades de Parcs i Jardins i arbrat de Tarragona

Rèplica en Astro de l'Experience Builder d'ArcGIS "Tarragona Ambitec".

| Ruta | Pestanya |
|---|---|
| `/` | Redirigeix a `/parcs-i-jardins` |
| `/parcs-i-jardins` | Brigades de Parcs i Jardins i arbrat de Tarragona (portada) |
| `/parcs-i-jardins/brigada` | Brigades de Parcs i Jardins |
| `/parcs-i-jardins/mapa-arbrat` | Mapa de l'arbrat de Tarragona (Power BI incrustat) |
| `/parcs-i-jardins/beneficis-arbrat` | Beneficis de l'arbrat |
| `/avis-legal` | Avís legal (peu de pàgina) |
| `/politica-de-privacitat` | Política de privacitat (peu de pàgina) |
| `/politica-de-cookies` | Política de cookies (peu de pàgina) |

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

Les pàgines legals no vénen d'ArcGIS: estan adaptades de les de tarragona.cat (avis-legal, politica-de-privacitat, politica-de-cookies) al domini www.brigadadetarragona.cat. El peu de pàgina és a `src/components/Footer.astro`.

Cookies: per decisió de l'Ajuntament no hi ha bàner; el Power BI es carrega per defecte i només es bloqueja si l'usuari el rebutja des de «Configuració de cookies» (peu de pàgina). El panell és a `src/components/CookieConsent.astro`, la lògica a `src/lib/consent.ts` i el Power BI es carrega amb `src/components/ConsentEmbed.astro`. Si s'afegeix qualsevol contingut de tercers que instal·li cookies (vídeos, mapes, analítica...), cal passar-lo per `ConsentEmbed`, afegir-lo a `/politica-de-cookies` i incrementar `CONSENT_VERSION`.

L'URL del Power BI és a `src/pages/parcs-i-jardins/mapa-arbrat.astro` (`POWERBI_URL`).
