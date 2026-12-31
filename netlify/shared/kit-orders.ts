import type Stripe from 'stripe';
import type { KitId } from '../../src/data/kit-items';

// Identificadores públicos del mismo comercio. El precio no identifica la compra.
// Los dos históricos dan derecho a la misma edición, incluso tras el cambio de tienda.
export const KIT_LINK_IDS = {
  'pack-appcc': { ai: 'plink_1TCTmx4CcdRGidmE81AKx1Ae', cb: 'plink_1TEeHc4CcdRGidmENi8Dp3YL' },
  'kit-escandallos': { ai: 'plink_1TCRQm4CcdRGidmETZQVdKbP', cb: 'plink_1TEcK54CcdRGidmEld6an85J' },
  'kit-gestion-personal': { ai: 'plink_1TImfD4CcdRGidmEOfqWY1r6', cb: 'plink_1TWkj04CcdRGidmEkECTr89H' },
} as const satisfies Record<KitId, { ai: string; cb: string }>;

export function isKit(id: unknown): id is KitId {
  return typeof id === 'string' && Object.hasOwn(KIT_LINK_IDS, id);
}

const byLink = new Map<string, KitId>();
for (const [id, links] of Object.entries(KIT_LINK_IDS)) {
  for (const link of Object.values(links)) byLink.set(link, id as KitId);
}

export function kitByLink(link: Stripe.Checkout.Session['payment_link']): KitId | undefined {
  const id = typeof link === 'string' ? link : link?.id;
  return id ? byLink.get(id) : undefined;
}

export const orderEmail = (session: Stripe.Checkout.Session) =>
  (session.customer_details?.email || session.customer_email || '').trim().toLowerCase();

// Pago único ya capturado. Las consultas de acceso y recuperación expanden el cargo.
// El webhook obtiene la misma información antes de enviar el enlace.
export function validKitOrder(session: Stripe.Checkout.Session, id: KitId): boolean {
  const payment = session.payment_intent;
  const charge = typeof payment === 'object' && payment?.latest_charge;
  return session.status === 'complete' && session.mode === 'payment' && session.payment_status === 'paid' &&
    kitByLink(session.payment_link) === id && !!orderEmail(session) &&
    !!charge && typeof charge === 'object' && charge.paid && charge.captured &&
    !charge.refunded && !charge.disputed;
}

export async function findKitOrder(stripe: Stripe, id: KitId, email: string): Promise<string | null> {
  const original = email.trim();
  const normalized = original.toLowerCase();
  // El destinatario sale del pedido, nunca del formulario. También se incluyen
  // invitados y compras anteriores a la consolidación de ambas tiendas.
  async function lookup(filter: Stripe.Checkout.SessionListParams) {
    const sessions = stripe.checkout.sessions.list({
      ...filter, status: 'complete', limit: 50, expand: ['data.payment_intent.latest_charge'],
    });
    for await (const session of sessions) {
      if (orderEmail(session) === normalized && validKitOrder(session, id)) {
        return (session.customer_details?.email || session.customer_email)!.trim();
      }
    }
    return null;
  }

  for (const address of new Set([normalized, original])) {
    const found = await lookup({ customer_details: { email: address } });
    if (found) return found;
  }
  // Stripe distingue mayúsculas en algunas direcciones históricas. El filtro
  // por enlace es incompatible con customer_details. Limitar a estos dos enlaces.
  for (const link of Object.values(KIT_LINK_IDS[id])) {
    const found = await lookup({ payment_link: link });
    if (found) return found;
  }
  return null;
}
