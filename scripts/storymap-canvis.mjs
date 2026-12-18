// Canvis demanats pel client (desembre de 2026) que no són al StoryMap d'ArcGIS.
// sync-storymap.mjs els torna a aplicar cada vegada que se sincronitza.

// Fotos que ens ha passat el client (18/12/2026) i que substitueixen les del StoryMap.
// Són a public/images/storymap-web/, que la sincronització no esborra.
// `fill` és el punt de la foto que es manté visible quan es retalla (0-1).
const photo = (file, width, height) => ({ src: `/images/storymap-web/${file}`, width, height });
const webPhotos = {
  'n-anXrfn': { id: 'web-melia', ...photo('melia.jpg', 1600, 1071) },
  'n-C7H61V': { id: 'web-poda', ...photo('poda-i-manteniment-arbrat.jpg', 1148, 2040), fill: { x: 0.5, y: 0.3 } },
  'n-GGFhJD': { id: 'web-gespes', ...photo('cura-gespes-plantes-arbustos.jpg', 2048, 1536), fill: { x: 0.6, y: 0.5 } },
  'n-yQMqaw': { id: 'web-plantacio', ...photo('plantacio-arbres-vegetacio.jpg', 1530, 2040), fill: { x: 0.5, y: 0.45 } },
  'n-uoXe2x': { id: 'web-reg', ...photo('manteniment-sistemes-reg.jpg', 1148, 2040), fill: { x: 0.5, y: 0.25 } },
};

export const webImages = Object.fromEntries(
  Object.values(webPhotos).map(({ id, src, width, height }) => [id, { src, width, height }]),
);

export function applyChanges(nodes) {
  const node = (id) => {
    if (!nodes[id]) throw new Error(`El bloc ${id} ja no existeix al StoryMap: revisa scripts/storymap-canvis.mjs`);
    return nodes[id];
  };

  // Títol de l'apartat; l'índex l'agafa d'aquí si no té text propi.
  node('n-sFlkP4').data.text = "Cuidem l'arbrat";

  const labels = { 'n-7jQUr3': "Descobreix l'arbrat de Tarragona", 'n-sFlkP4': "Cuidem l'arbrat" };
  for (const link of node('n-UmS4rr').data.links) if (labels[link.nodeId]) link.customText = labels[link.nodeId];

  // Imatges que no s'amplien: la mèlia, les del passi «Què fem?» i les de la galeria «Els arbres: molt més que ombra».
  const slides = node('n-8jy2hD').children.map((slide) => node(slide).children[1]);
  for (const id of ['n-anXrfn', ...slides, ...node('n-JcqMQp').children]) node(id).data.isExpandable = false;

  for (const [id, { id: image, fill }] of Object.entries(webPhotos)) {
    const { data } = node(id);
    data.image = image;
    // L'atribució i la versió ajustada eren de la foto antiga.
    delete data.expressImage;
    delete data.attribution;
    if (fill) node(id).config = { ...node(id).config, placement: { type: 'fill', fill } };
  }
}
