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
