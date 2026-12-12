import assert from 'node:assert/strict';
import test from 'node:test';
import { remainderIsShort } from './sponsor-spacing.mjs';

test('un resto vacío o de pocas palabras es corto', () => {
  assert.equal(remainderIsShort(''), true);
  assert.equal(remainderIsShort('<p>Solo un párrafo breve.</p>'), true);
});

test('pocos bloques, aunque sean largos, acercan los dos banners', () => {
  const p = '<p>' + 'palabra '.repeat(80) + '</p>';
  assert.equal(remainderIsShort(p + p + p), true);
});

test('un artículo con varios bloques y más de una pantalla no es corto', () => {
  const blocks = ['p', 'h2', 'p', 'ul', 'p'].map((tag) => `<${tag}>${'palabra '.repeat(40)}</${tag}>`).join('');
  assert.equal(remainderIsShort(blocks), false);
});

import { splitIntroAwayFromPromo } from './split-after-first-paragraph.mjs';

test('el megabanner no se pega a un aside del CMS tras el primer párrafo', () => {
  const html = '<p>Uno.</p>\n<aside class="not-prose">Promo</aside>\n<h2>Título</h2>\n<p>Dos.</p>\n<p>Tres.</p>';
  const s = splitIntroAwayFromPromo(html);
  assert.equal(s.found, true);
  assert.match(s.before, /<aside[\s\S]*<\/aside>[\s\S]*<p>Dos\.<\/p>$/);
  assert.match(s.after, /^\s*<p>Tres\.<\/p>/);
});

test('sin aside detrás del primer párrafo, el corte no cambia', () => {
  const s = splitIntroAwayFromPromo('<p>Uno.</p><p>Dos.</p>');
  assert.equal(s.before, '<p>Uno.</p>');
});
