import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { splitIntroAwayFromPromo } from '../components/sponsors/split-after-first-paragraph.mjs';
import { blogVideo, videoPosition } from './blog-video.mjs';

const meta = {
  name: 'Fumet',
  description: 'Prueba',
  contentUrl: 'https://media.example.org/fumet.mp4',
  thumbnailUrl: 'https://media.example.org/fumet.jpg',
  uploadDate: '2026-12-14T11:00:00+01:00',
  durationSeconds: 68,
  inLanguage: 'es-ES',
};
const page = 'https://aichef.pro/blog/fumet';
const split = { before: '<p>Intro</p>', after: '<h2>A</h2><p>Texto</p><h2>B</h2>' };

test('sin video no se procesa el contenido ni se busca una pista', () => {
  assert.equal(blogVideo(undefined, 'es', 'fumet', page, null), null);
});

test('segundo h2 a través del corte de patrocinio sin contar anuncios ni figuras', () => {
  const html = '<p>Intro</p><aside><h2>CTA</h2></aside><h2>Uno</h2><p>Definición</p>' +
    '<figure><h2>Otro</h2></figure><!-- <h2> -->' +
    '<pre><code>&lt;h2&gt;</code></pre><script>"<h2>"</script><p>B</p><h2 id="dos">Dos</h2>';
  const pieces = splitIntroAwayFromPromo(html);
  const marker = videoPosition(pieces);
  assert.equal(marker.part, 'after');
  assert.equal(pieces.after.slice(marker.at), '<h2 id="dos">Dos</h2>');
  assert.equal(pieces.before + pieces.after, html);
});

test('sin patrocinio y con mayúsculas se conserva el punto de inserción', () => {
  const before = '<h2>A</h2><p>Texto</p><H2 id="b">B</H2>';
  assert.deepEqual(videoPosition({ before, after: '' }), { part: 'before', at: before.indexOf('<H2') });
});

test('el cuerpo heredado sin h2 usa el segundo h3 editorial y conserva el audio', () => {
  const intro = '<figure><audio controls></audio></figure><h3>Uno</h3><aside><h3>Oferta</h3></aside>';
  const before = intro + '<h3>Dos</h3>';
  assert.deepEqual(videoPosition({ before, after: '' }), { part: 'before', at: intro.length });
});

test('sin dos títulos queda al final del cuerpo sin cortar tablas o listas', () => {
  const after = '<h2>Único</h2><table><tr><td><h2>X</h2></td></tr></table><ul><li>A</li></ul>';
  assert.deepEqual(videoPosition({ ...split, after }), { part: 'after', at: after.length });
});

test('bloquea un segundo reproductor y una variante de otra lengua', () => {
  for (const before of ['<iframe src="https://www.youtube.com/embed/a"></iframe>', '<video></video>']) {
    assert.throws(() => videoPosition({ ...split, before }), /ya tiene vídeo/);
  }
  assert.throws(() => blogVideo(meta, 'en', 'fumet', page, split), /idioma/);
});

test('pista real, idioma exacto y metadatos de la ficha', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'acp-vtt-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, 'videos/blog'), { recursive: true });
  const render = () => blogVideo(meta, 'es', 'fumet', page, split, dir);
  assert.throws(render, /ENOENT/);
  const file = join(dir, 'videos/blog/fumet.es-ES.vtt');
  writeFileSync(file, 'WEBVTT\n');
  assert.throws(render, /WebVTT/);
  writeFileSync(file, 'WEBVTT\n\n00:00:00.000 --> 00:00:02.500\nFumet\n');
  const { schema, track } = render();
  assert.equal(track, '/videos/blog/fumet.es-ES.vtt');
  assert.equal(schema['@type'], 'VideoObject');
  assert.equal(schema['@id'], page + '#video');
  assert.equal(schema.contentUrl, meta.contentUrl);
  assert.equal(schema.thumbnailUrl, meta.thumbnailUrl);
  assert.equal(schema.inLanguage, 'es-ES');
  assert.equal(schema.duration, 'PT68S');
  assert.equal('durationSeconds' in schema, false);
});
