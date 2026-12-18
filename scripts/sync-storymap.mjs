// Baixa el contingut publicat del StoryMap de la brigada (text i imatges) perquè /parcs-i-jardins
// el mostri com a web, sense iframe. Ús: node scripts/sync-storymap.mjs
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { applyChanges, webImages } from './storymap-canvis.mjs';

const ITEM = 'da113a2d32964206a895bf9a7676d411';
const BASE = `https://www.arcgis.com/sharing/rest/content/items/${ITEM}/resources`;
const IMAGES = new URL('../public/images/storymap/', import.meta.url);
const DATA = new URL('../src/data/storymap-brigada.json', import.meta.url);

const get = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
};

const story = await (await get(`${BASE}/published_data.json`)).json();
if (!story.root || !story.nodes || !story.resources) throw new Error("El JSON del StoryMap no té l'estructura esperada");

applyChanges(story.nodes);

// Només les imatges que es fan servir: la versió ajustada (expressImage) té prioritat sobre l'original.
const used = new Set();
for (const { type, data } of Object.values(story.nodes)) {
  const id = data.expressImage ?? data.image;
  if (type === 'image' && !webImages[id]) used.add(id);
}

await mkdir(IMAGES, { recursive: true });
const images = {};
for (const id of used) {
  const { resourceId, width, height } = story.resources[id].data;
  if (!/^[\w-]+\.\w+$/.test(resourceId)) throw new Error(`Nom de fitxer inesperat: ${resourceId}`);
  // ArcGIS serveix la imatge reduïda a l'amplada que se li demana.
  const query = width > 2048 ? '?w=2048' : '';
  await writeFile(new URL(resourceId, IMAGES), Buffer.from(await (await get(`${BASE}/${resourceId}${query}`)).arrayBuffer()));
  images[id] = { src: `/images/storymap/${resourceId}`, width, height };
}

const keep = new Set(Object.values(images).map(({ src }) => src.split('/').pop()));
for (const file of await readdir(IMAGES)) if (!keep.has(file)) await rm(new URL(file, IMAGES));

await writeFile(DATA, JSON.stringify({ root: story.root, nodes: story.nodes, images: { ...images, ...webImages } }, null, 2) + '\n');
console.log(`StoryMap sincronitzat: ${Object.keys(story.nodes).length} blocs i ${keep.size} imatges.`);
