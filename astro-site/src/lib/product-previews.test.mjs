import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { productPreviews } from '../data/product-previews.ts';

const source = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const list = dir => readdirSync(new URL('../pages/' + dir, import.meta.url))
  .filter(name => name.endsWith('.astro') && !name.endsWith('-access.astro') && !name.endsWith('-library.astro'))
  .map(name => name.replace(/\.astro$/, ''));
const slugs = [
  ...list('').filter(s => /^(?:guia-|kit-|plan-negocio-|plan-catering-|plan-chef-privado-|manual-|mega-pack-tareas$|pro-prompts-ebook$|pack-appcc$)/.test(s)
    && /LandingPage|ProductPreviewCarousel|ProPromptsEbookPage/.test(source('pages/' + s + '.astro'))),
  ...list('en/digital-products/'),
];

test('Cada producto tiene extractos locales con texto independiente de los descargables', () => {
  assert.ok(slugs.length >= 100);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.deepEqual(productPreviews('sin-producto'), []);
  assert.deepEqual(productPreviews('constructor'), []);
  for (const slug of slugs) {
    if (slug === 'pack-appcc') continue; // Kit con galería propia y pruebas de edición.
    const items = productPreviews(slug);
    assert.ok(items.length >= 3, slug);
    const hashes = new Set();
    for (const {src, title, alt, highlight, caption} of items) {
      assert.ok(src.startsWith('/images/productos-digitales/' + slug + '/muestras/'), src);
      assert.match(src, /\/\d{2}-[a-f0-9]{10}\.webp$/);
      for (const text of [title, alt, highlight, caption]) {
        assert.ok(text.trim().length, slug);
        assert.doesNotMatch(text, /\/dl\/|https?:|\.(xlsx|pdf|docx)\b/i, slug);
      }
      const data = readFileSync(new URL('../../public' + src, import.meta.url));
      assert.equal(data.toString('ascii', 8, 12), 'WEBP', src);
      const hash = createHash('sha256').update(data).digest('hex').slice(0, 10);
      assert.ok(src.endsWith('-' + hash + '.webp'), src);
      hashes.add(hash);
    }
    assert.equal(hashes.size, items.length, slug);
  }
});
