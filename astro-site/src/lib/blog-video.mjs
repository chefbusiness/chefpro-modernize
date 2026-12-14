import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readTag } from '../components/sponsors/split-after-first-paragraph.mjs';

// Solo títulos editoriales de primer nivel. Nunca partir una figura, lista,
// tabla, bloque de código, anuncio o contenedor de un post importado.
function scan(html, part, headings) {
  const stack = [];
  for (let i = 0; i < html.length;) {
    const at = i;
    const tag = readTag(html, i);
    if (!tag) break;
    i = tag.end;
    if (tag.kind !== 'tag') continue;
    const name = tag.name;
    if (tag.closing) {
      const match = stack.lastIndexOf(name);
      if (match >= 0) stack.length = match;
      continue;
    }
    if (name === 'video' || (name === 'iframe' &&
        /youtube(?:-nocookie)?\.com|youtu\.be|vimeo\.com/i.test(tag.raw))) {
      throw new Error('El artículo ya tiene vídeo. Revisar el original antes de añadir otro.');
    }
    if (!stack.length && (name === 'h2' || name === 'h3')) {
      headings[name].push({ part, at });
    }
    if (!tag.selfClosing) stack.push(name);
  }
}

/**
 * Se mide el cuerpo ya partido por el patrocinio, manteniendo el orden de
 * ambos lados. Si faltan títulos, queda al final del cuerpo, antes de FAQ y CTA.
 */
export function videoPosition(split) {
  const headings = { h2: [], h3: [] };
  scan(split.before, 'before', headings);
  scan(split.after, 'after', headings);
  const target = headings.h2[1] ?? (!headings.h2.length ? headings.h3[1] : null);
  if (target) return target;
  const part = split.after.trim() ? 'after' : 'before';
  return { part, at: split[part].length };
}

/** No se heredan vídeo ni subtítulos a través de translations. */
export function blogVideo(video, lang, slug, pageUrl, split, publicDir = 'public') {
  if (!video) return null;
  const { inLanguage, durationSeconds, ...metadata } = video;
  if (inLanguage.split('-')[0] !== lang || !slug || /[/\\]/.test(slug)) {
    throw new Error('El vídeo no corresponde al idioma o slug de ' + pageUrl);
  }
  const position = videoPosition(split);
  const track = '/videos/blog/' + slug + '.' + inLanguage + '.vtt';
  const text = readFileSync(join(publicDir, track), 'utf8');
  if (!/^\uFEFF?WEBVTT(?:[ \t][^\r\n]*)?\r?\n/.test(text) ||
      !/^(?:\d{2,}:)?\d\d:\d\d\.\d{3}\s+-->\s+(?:\d{2,}:)?\d\d:\d\d\.\d{3}/m.test(text)) {
    throw new Error('WebVTT sin cabecera o sin tiempos válidos en ' + track);
  }
  return {
    ...position,
    track,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      '@id': pageUrl + '#video',
      ...metadata,
      inLanguage,
      duration: 'PT' + durationSeconds + 'S',
      isPartOf: { '@type': 'WebPage', '@id': pageUrl },
    },
  };
}
