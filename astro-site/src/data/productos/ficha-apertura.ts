import { PRODUCT_CHANGELOGS, formatFechaLarga } from '../../../../src/data/productos-changelog.ts';
import { aperturas } from './aperturas.ts';

export { edicionApertura, preguntaEdicion } from './aperturas.ts';

// Solo las fichas de Astro necesitan el historial. Los metadatos de redes
// sociales se pueden servir sin incluir los historiales en la función de borde.
export function fichaApertura(slug: keyof typeof aperturas) {
  const { version, updated } = PRODUCT_CHANGELOGS[slug];
  return {
    ...aperturas[slug],
    updateNote: `Versión ${version} · ${formatFechaLarga(updated)}`,
  };
}
