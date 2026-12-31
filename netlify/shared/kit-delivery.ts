import { createHash } from 'node:crypto';
import type Stripe from 'stripe';
import type { KitId } from '../../src/data/kit-items';
import { validKitOrder } from './kit-orders';

type Send = (email: string, token: string, product: string, extraHtml: string, key: string) => Promise<void>;

// Un marcador sin información personal para los reintentos de Stripe posteriores
// a las 24 horas cubiertas por la clave de idempotencia de Resend.
async function receipts(event: unknown) {
  const { getStore, connectLambda } = await import('@netlify/blobs');
  try {
    connectLambda(event as Parameters<typeof connectLambda>[0]);
  } catch { /* En algunos entornos getStore ya tiene el contexto. */ }
  return getStore('kit-deliveries');
}

export async function deliverKit(
  stripe: Stripe, event: unknown, sessionId: string, kit: KitId, send: Send,
) {
  const key = createHash('sha256').update(sessionId).digest('hex');
  let store: Awaited<ReturnType<typeof receipts>> | undefined;
  try {
    store = await receipts(event);
    if (await store.get(key)) return { duplicate: true, product: kit };
  } catch {
    // Una incidencia del registro auxiliar no debe impedir el primer envío.
    // La clave de Resend sigue protegiendo los reintentos inmediatos.
    console.warn('[stripe-webhook] registro de entrega no disponible', kit);
  }
  const order = await stripe.checkout.sessions.retrieve(sessionId, {
    expand: ['payment_intent.latest_charge'],
  });
  if (!validKitOrder(order, kit)) return { ignored: 'invalid_order' };

  const email = (order.customer_details?.email || order.customer_email)!.trim();
  const jwt = (await import('jsonwebtoken')).default;
  // Mismo contenido y clave en los reintentos, aunque cambie el evento.
  const token = jwt.sign({ email, product: kit, iat: order.created }, process.env.JWT_SECRET!, { expiresIn: '365d' });
  await send(email, token, kit, '', 'kit-order/' + key);
  try {
    await store?.set(key, kit);
  } catch {
    console.warn('[stripe-webhook] envío aceptado sin registro de entrega', kit);
  }
  return { sent: true, product: kit };
}
