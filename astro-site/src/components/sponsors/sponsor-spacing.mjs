/**
 * The intro megabanner and the closing banner share a page only when the
 * HTML between them is more than about one phone screen. A short remainder
 * (few words or few blocks) would stack the two banners.
 *
 * @param {string} html
 * @returns {boolean}
 */
export function remainderIsShort(html) {
  const source = typeof html === 'string' ? html : '';
  const blocks = (source.match(/<(p|h2|h3|h4|ul|ol|table|figure|blockquote)\b/gi) || []).length;
  const text = source
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:nbsp|#160|[a-z]+);/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = text ? text.split(' ').length : 0;
  return words < 180 || blocks < 4;
}
