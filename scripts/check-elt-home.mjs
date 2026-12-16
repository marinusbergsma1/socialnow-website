import { readFileSync } from 'node:fs';

// Houd de gecontroleerde vertalingen als één set bij. Een losse wijziging van
// de Engelse bron mag niet leiden tot een publicatie met verouderde koppen.
const koppen = {
  en: 'When it all comes together, a live moment can truly move people.',
  nl: 'Als alles samenkomt, kan een live moment mensen écht raken.',
  it: 'Quando tutto si unisce, un evento dal vivo può davvero emozionare le persone.',
  zh: '当一切恰到好处，现场的一刻就能真正打动人心。',
};
for (const [taal, verwacht] of Object.entries(koppen)) {
  const bron = new URL(`../public/showcase/elt-live/website/content/${taal}.json`, import.meta.url);
  if (JSON.parse(readFileSync(bron, 'utf8')).home.kop !== verwacht) {
    throw new Error(`ELT Live (${taal}): controleer de homepagekop in alle vier talen en werk samen de vertalingen en de controle bij.`);
  }
}
