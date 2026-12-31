import { PRODUCTS_CONFIG } from '../../src/data/productos-digitales-config';
import type { KitId } from '../../src/data/kit-items';

export function kitEmail(id: KitId, kind: 'order' | 'recovery') {
  const product = PRODUCTS_CONFIG[id];
  return {
    accessPath: product.accessPath,
    emailSubject: product.emailSubject,
    emailCta: product.emailCta,
    emailTitle: kind === 'order' ? product.emailTitle : product.emailTitleResend,
    emailBody: kind === 'order' ? product.emailBodyPostPurchase : product.emailBodyResend,
  };
}
