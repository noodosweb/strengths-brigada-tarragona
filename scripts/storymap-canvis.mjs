// Canvis demanats pel client (desembre de 2026) que no són al StoryMap d'ArcGIS.
// sync-storymap.mjs els torna a aplicar cada vegada que se sincronitza.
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
}
