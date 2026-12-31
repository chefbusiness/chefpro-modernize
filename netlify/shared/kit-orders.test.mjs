import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { KIT_LINK_IDS, isKit, kitByLink, validKitOrder, findKitOrder } from './kit-orders.ts';
import { KIT_ITEMS, kitCounts, kitCopyrightYear } from '../../src/data/kit-items.ts';
import { PRODUCTS_CONFIG } from '../../src/data/productos-digitales-config.ts';
import { PRODUCT_CHANGELOGS } from '../../src/data/productos-changelog.ts';
import { PAYMENT_LINKS } from './payment-links.ts';

const ids = Object.keys(KIT_LINK_IDS);
const root = fileURLToPath(new URL('../../', import.meta.url));
const order = (link) => ({
  id: 'cs_test_example', payment_link: link, status: 'complete', mode: 'payment',
  customer: null, customer_details: { email: 'cliente@example.test' }, payment_status: 'paid',
  payment_intent: { latest_charge: { captured: true, paid: true, refunded: false, disputed: false } },
});

test('la tienda y los tres paneles utilizan los 48 recursos de la edición vigente', () => {
  const cases = { 'pack-appcc': [19, 3], 'kit-escandallos': [13, 3], 'kit-gestion-personal': [7, 3] };
  assert.deepEqual(ids.sort(), Object.keys(cases).sort());
  assert.equal(new Set(ids.flatMap(id => Object.values(KIT_LINK_IDS[id]))).size, 6);
  assert.equal(new Set(ids.map(id => PAYMENT_LINKS[id])).size, 3);
  const resources = [];
  for (const id of ids) {
    const { files, emailBodyPostPurchase, emailBodyResend } = PRODUCTS_CONFIG[id];
    const { entries, version, updated } = PRODUCT_CHANGELOGS[id];
    const { main, bonus, total } = kitCounts(id);
    assert.deepEqual([main, bonus], cases[id]);
    assert.equal(version, entries[0].version);
    assert.equal(updated, entries[0].date);
    assert.equal(total, Object.keys(files).length);
    assert.deepEqual(KIT_ITEMS[id].map(item => item.key).sort(), Object.keys(files).sort());
    for (const { key, format } of KIT_ITEMS[id]) {
      assert.ok(files[key].startsWith('/dl/' + id + '/') && files[key].endsWith('.' + format));
      resources.push('astro-site/public' + files[key]);
    }
    for (const email of [emailBodyPostPurchase, emailBodyResend]) {
      assert.ok(email.includes(String(main)) && email.includes(bonus + ' bonus'));
    }
  }
  assert.equal(new Set(resources).size, 48);
  if (existsSync(root + '/.git')) {
    const tree = execFileSync('git', ['ls-files', '-z', '--', ...ids.map(id => 'astro-site/public/dl/' + id + '/')],
      { cwd: root, encoding: 'utf8' }).split('\0').filter(Boolean);
    assert.ok(tree.length === resources.length && resources.every(path => tree.includes(path)));
  }
});

test('las fichas toman la edición del registro y el calendario solo cambia el copyright', async () => {
  assert.equal(kitCopyrightYear(new Date('2026-12-31T22:59:59Z')), '2026');
  assert.equal(kitCopyrightYear(new Date('2026-12-31T23:00:00Z')), '2027');
  for (const id of ids) {
    const { default: landing } = await import('../../astro-site/src/data/productos/kits/' + id + '.ts');
    const { version, updated } = PRODUCT_CHANGELOGS[id];
    const [year, month] = updated.split('-');
    const monthName = new Intl.DateTimeFormat('es-ES', { month: 'long', timeZone: 'UTC' })
      .format(new Date(year + '-' + month + '-01T12:00Z'));
    assert.equal(landing.updateNote, 'Producto actualizado · Versión ' + version + ' · ' + monthName + ' ' + year);
    assert.equal(landing.schema.price, id === 'kit-escandallos' ? '12.00' : '14.00');
    assert.equal(landing.schema.priceValidUntil, undefined);
  }
});

test('cada enlace antiguo y actual solo da acceso a su kit, independientemente del precio', () => {
  for (const id of ids) for (const link of Object.values(KIT_LINK_IDS[id])) {
    assert.equal(kitByLink(link), id);
    assert.equal(kitByLink({ id: link }), id);
    const session = order(link);
    for (const requested of ids) assert.equal(validKitOrder(session, requested), requested === id);
    for (const changes of [
      { payment_status: 'unpaid' }, { payment_link: null }, { payment_link: 'plink_unrelated' },
      { status: 'expired' }, { mode: 'subscription' }, { customer_details: null }, { payment_intent: null },
      ...[{ refunded: true }, { disputed: true }, { paid: false }, { captured: false }].map(change =>
        ({ payment_intent: { latest_charge: { ...session.payment_intent.latest_charge, ...change } } })),
    ]) assert.equal(validKitOrder({ ...session, ...changes }, id), false);
  }
  assert.ok(!isKit('__proto__') && !isKit('constructor') && !isKit('kit-tareas'));
});

test('la recuperación sigue páginas, conserva invitados y comprueba el correo y el kit', async () => {
  const valid = order(KIT_LINK_IDS['kit-escandallos'].cb);
  const other = order(KIT_LINK_IDS['kit-gestion-personal'].ai);
  const queries = [];
  const stripe = { checkout: { sessions: { list: async function* (query) {
    queries.push(query);
    for (let i = 0; i < 105; i++) yield other;
    if (query.customer_details?.email === 'Cliente@example.test') yield valid;
  } } } };
  assert.equal(await findKitOrder(stripe, 'kit-escandallos', ' Cliente@example.test '), 'cliente@example.test');
  assert.deepEqual(queries.map(q => q.customer_details.email), ['cliente@example.test', 'Cliente@example.test']);
  assert.ok(queries.every(q => q.status === 'complete' && q.expand.includes('data.payment_intent.latest_charge')));
  assert.equal(await findKitOrder(stripe, 'pack-appcc', 'Cliente@example.test'), null);
  assert.equal(await findKitOrder(stripe, 'kit-gestion-personal', 'otra@example.test'), null);
});

test('la dirección en minúsculas recupera un pedido con mayúsculas y el enlace se envía al correo original', async () => {
  const id = 'kit-escandallos';
  const original = 'CliEnTe@example.test';
  const valid = { ...order(KIT_LINK_IDS[id].cb), customer_details: { email: original } };
  const searches = [];
  const stripe = { checkout: { sessions: { list: async function* (query) {
    searches.push(query);
    if (query.payment_link === valid.payment_link) yield valid;
  } } } };
  assert.equal(await findKitOrder(stripe, id, original.toLowerCase()), original);
  assert.deepEqual(searches.slice(1).map(q => q.payment_link), Object.values(KIT_LINK_IDS[id]));
  assert.ok(searches.every(query => !query.payment_link || !query.customer_details));
});
