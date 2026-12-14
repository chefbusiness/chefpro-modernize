/**
 * Parte el HTML ya renderizado del cuerpo justo después del primer párrafo,
 * y deja los dos trozos equilibrados (las etiquetas que seguían abiertas se
 * cierran en el primero y se reabren en el segundo, sin copiar el id).
 *
 * El primer párrafo es el primer <p> con texto o imagen que es hijo directo
 * del fragmento. Si no hay ninguno (el cuerpo va dentro de un único bloque),
 * se usa el primer <p> que no esté dentro de lista, tabla, cita, figura,
 * aside, cabecera ni pre. Nunca se parte dentro de esos contenedores.
 */

const VOID = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
  'param', 'source', 'track', 'wbr',
]);

/** Un <p> abierto se cierra solo delante de estos bloques (como el parser HTML). */
const P_ENDERS = new Set([
  'address', 'article', 'aside', 'blockquote', 'div', 'dl', 'fieldset',
  'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'header', 'hr', 'main', 'nav', 'ol', 'p', 'pre', 'section', 'table', 'ul',
]);

/** No cuenta como párrafo del cuerpo si el <p> está dentro de uno de estos. */
const DENY = new Set([
  'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'td', 'th',
  'blockquote', 'figure', 'figcaption', 'pre', 'aside', 'header', 'footer',
  'nav', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
]);

/**
 * @param {string} html
 * @returns {{ before: string, after: string, found: boolean }}
 */
export function splitAfterFirstParagraph(html) {
  const source = typeof html === 'string' ? html : '';
  const hit = indexAfterFirstParagraph(source, true)
    ?? indexAfterFirstParagraph(source, false);
  if (hit == null) return { before: source, after: '', found: false };
  const closers = [...hit.ancestors].reverse().map((el) => `</${el.name}>`).join('');
  const reopen = hit.ancestors.map((el) => stripId(el.raw)).join('');
  return {
    before: source.slice(0, hit.index) + closers,
    after: reopen + source.slice(hit.index),
    found: true,
  };
}

/**
 * @param {string} html
 * @param {boolean} topLevelOnly
 * @returns {{ index: number, ancestors: { name: string, raw: string }[] } | null}
 */
function indexAfterFirstParagraph(html, topLevelOnly) {
  let i = 0;
  /** @type {{ name: string, raw: string }[]} */
  const stack = [];

  while (i < html.length) {
    const tag = readTag(html, i);
    if (tag == null) return null;
    if (tag.kind === 'text') {
      i = tag.end;
      continue;
    }
    if (tag.kind === 'skip') {
      i = tag.end;
      continue;
    }
    if (tag.kind === 'raw') {
      i = tag.end;
      continue;
    }

    if (tag.closing) {
      for (let s = stack.length - 1; s >= 0; s -= 1) {
        if (stack[s].name === tag.name) {
          stack.length = s;
          break;
        }
      }
      i = tag.end;
      continue;
    }

    const denied = stack.some((el) => DENY.has(el.name));
    const isTop = stack.length === 0;
    const opensParagraph = tag.name === 'p' && !tag.selfClosing && !denied
      && (topLevelOnly ? isTop : true);

    if (!tag.selfClosing) stack.push({ name: tag.name, raw: tag.raw });

    if (opensParagraph) {
      const end = endOfParagraph(html, tag.end, stack);
      if (end == null) return null;
      const inner = html.slice(tag.end, end.closeAt);
      if (paragraphHasContent(inner)) {
        return { index: end.splitAt, ancestors: stack.slice() };
      }
      stack.length = end.stackLength;
      i = end.splitAt;
      continue;
    }

    i = tag.end;
  }
  return null;
}

/**
 * @param {string} html
 * @param {number} from
 * @param {{ name: string, raw: string }[]} stack includes the open p
 * @returns {{ splitAt: number, closeAt: number, stackLength: number } | null}
 */
function endOfParagraph(html, from, stack) {
  const depth = stack.length;
  let i = from;
  while (i < html.length) {
    const tag = readTag(html, i);
    if (tag == null) return null;
    if (tag.kind === 'text' || tag.kind === 'skip') {
      i = tag.end;
      continue;
    }
    if (tag.kind === 'raw') {
      i = tag.end;
      continue;
    }

    if (!tag.closing && P_ENDERS.has(tag.name)) {
      stack.length = depth - 1;
      return { splitAt: i, closeAt: i, stackLength: stack.length };
    }

    if (tag.closing) {
      for (let s = stack.length - 1; s >= 0; s -= 1) {
        if (stack[s].name === tag.name) {
          stack.length = s;
          break;
        }
      }
      if (stack.length < depth) {
        return { splitAt: tag.end, closeAt: i, stackLength: stack.length };
      }
      i = tag.end;
      continue;
    }

    if (!tag.selfClosing) stack.push({ name: tag.name, raw: tag.raw });
    i = tag.end;
  }
  stack.length = depth - 1;
  return { splitAt: html.length, closeAt: html.length, stackLength: stack.length };
}

/**
 * @param {string} html
 * @param {number} i
 * @returns {null | { kind: 'text' | 'skip' | 'raw' | 'tag', end: number, name?: string, raw?: string, closing?: boolean, selfClosing?: boolean }}
 */
export function readTag(html, i) {
  if (i >= html.length) return null;
  if (html.charCodeAt(i) !== 60) {
    let j = i + 1;
    while (j < html.length && html.charCodeAt(j) !== 60) j += 1;
    return { kind: 'text', end: j };
  }
  if (html.startsWith('<!--', i)) {
    const end = html.indexOf('-->', i + 4);
    return { kind: 'skip', end: end === -1 ? html.length : end + 3 };
  }
  if (html.startsWith('<!', i) || html.startsWith('<?', i)) {
    const end = html.indexOf('>', i + 2);
    return { kind: 'skip', end: end === -1 ? html.length : end + 1 };
  }

  const isClose = html[i + 1] === '/';
  const nameStart = i + (isClose ? 2 : 1);
  let j = nameStart;
  while (j < html.length && isNameChar(html[j])) j += 1;
  if (j === nameStart) return { kind: 'text', end: i + 1 };

  const name = html.slice(nameStart, j).toLowerCase();
  const gt = html.indexOf('>', j);
  if (gt === -1) return null;
  const raw = html.slice(i, gt + 1);
  const selfClosing = /\/\s*>$/.test(raw) || VOID.has(name);
  const end = gt + 1;

  if ((name === 'script' || name === 'style') && !isClose && !selfClosing) {
    const closeRe = new RegExp(`</${name}\\s*>`, 'i');
    const rest = html.slice(end);
    const match = closeRe.exec(rest);
    return { kind: 'raw', end: match ? end + match.index + match[0].length : html.length };
  }

  return { kind: 'tag', end, name, raw, closing: isClose, selfClosing };
}

/** @param {string} inner */
function paragraphHasContent(inner) {
  const cleaned = inner
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');
  if (/<img\b/i.test(cleaned)) return true;
  const text = cleaned
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .trim();
  return text.length > 0;
}

/** @param {string} raw */
function stripId(raw) {
  return raw.replace(/\sid\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi, '');
}

/** @param {string} ch */
function isNameChar(ch) {
  const c = ch.charCodeAt(0);
  return (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || (c >= 48 && c <= 57);
}


/**
 * Como splitAfterFirstParagraph, pero si justo detrás del primer párrafo viene
 * un bloque promocional del CMS (un <aside>, p. ej. «Cocina con agentes de IA»),
 * el megabanner no se pega a él: baja al final del primer párrafo que sigue a
 * ese bloque. Nunca dos banners seguidos.
 *
 * @param {string} html
 * @returns {{ before: string, after: string, found: boolean }}
 */
export function splitIntroAwayFromPromo(html) {
  const first = splitAfterFirstParagraph(html);
  if (!first.found) return first;
  const promo = first.after.match(/^\s*<aside\b[\s\S]*?<\/aside>/i);
  if (!promo) return first;
  const rest = first.after.slice(promo[0].length);
  const next = splitAfterFirstParagraph(rest);
  if (!next.found) return first;
  return { before: first.before + promo[0] + next.before, after: next.after, found: true };
}
