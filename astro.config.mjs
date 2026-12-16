// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // La portada vive en /parcs-i-jardins; la raíz solo redirige.
  redirects: {
    '/': '/parcs-i-jardins',
    // Pàgina retirada el desembre de 2026: el seu contingut ara és a la portada.
    '/parcs-i-jardins/brigada': '/parcs-i-jardins',
    '/parcs-i-jardins/brigada-nova': '/parcs-i-jardins',
    '/parcs-i-jardins/beneficis-arbrat': '/parcs-i-jardins',
  },
});
