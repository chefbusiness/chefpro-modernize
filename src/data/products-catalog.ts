export type ProductLang = 'es' | 'en' | 'fr' | 'de' | 'it' | 'pt' | 'nl';

export interface ProductCatalogEntry {
  id: string;
  name: string;
  url: string;
  price: string;
  description: string;
}

/**
 * Tienda internacional (2026-09-23, TIENDA-INTERNACIONAL.md §3.10): cuando un producto
 * tenga versión en otro idioma, su landing va en `urlByLang` (p. ej.
 * `{ en: '/en/digital-products/food-cost-templates' }`) y su precio en esa tienda en
 * `priceByLang` (p. ej. `{ en: '$19' }`, el que cobra su Payment Link). Los banners y las
 * tarjetas de ese idioma apuntan a ella con ese precio; sin entrada para el idioma, se cae
 * a `url` y `price` (la landing y el precio ES).
 * ⚠️ Colocarlos DESPUÉS de `description`: el parser de fase8c-libreria-assemble.py exige
 * `id`, `url`, `price` y `name` en líneas seguidas, y lee `urlByLang`/`priceByLang` aparte,
 * dentro del bloque de cada producto (sus banners del blog ya los usan).
 * `sync-product-prices.py --check` cruza `priceByLang` con el precio real del producto de
 * esa tienda (el productId es el último segmento de `urlByLang`).
 */
export type ProductUrlByLang = Partial<Record<ProductLang, string>>;
export type ProductPriceByLang = Partial<Record<ProductLang, string>>;

interface ProductCatalogRaw {
  id: string;
  url: string;
  price: string;
  name: { es: string } & Partial<Record<ProductLang, string>>;
  description: { es: string } & Partial<Record<ProductLang, string>>;
  urlByLang?: ProductUrlByLang;
  priceByLang?: ProductPriceByLang;
}

/** URL de la landing del producto en `lang`, o la ES (`url`) si no tiene versión propia. */
export function productUrl(entry: { url: string; urlByLang?: ProductUrlByLang }, lang: ProductLang = 'es'): string {
  return entry.urlByLang?.[lang] ?? entry.url;
}

/**
 * Precio del producto en `lang`. Solo cambia cuando `lang` tiene landing propia
 * (`urlByLang`): un precio en otra moneda junto a la landing ES sería un cargo que
 * no se cobra. Sin versión propia, el precio ES (`price`).
 */
export function productPrice(
  entry: { price: string; urlByLang?: ProductUrlByLang; priceByLang?: ProductPriceByLang },
  lang: ProductLang = 'es',
): string {
  return (entry.urlByLang?.[lang] && entry.priceByLang?.[lang]) || entry.price;
}

const RAW: Record<string, ProductCatalogRaw> = {
  'pro-prompts-ebook': {
    id: 'pro-prompts-ebook',
    url: '/pro-prompts-ebook',
    price: '€9',
    name: { es: 'Pro Prompts eBook', en: 'Gastro Pro Prompts eBook' },
    description: {
      es: '200+ prompts profesionales probados para chefs y propietarios.',
      en: '300 professional prompts for chefs and owners.',
      nl: '200+ professionele prompts, getest voor chefs en eigenaren.',
    },
    // Tienda EN (3-oct-2026): producto propio, `ai-prompts-for-restaurants`, $14 USD.
    urlByLang: { en: '/en/digital-products/ai-prompts-for-restaurants' },
    priceByLang: { en: '$14' },
  },
  'kit-escandallos': {
    id: 'kit-escandallos',
    url: '/kit-escandallos',
    price: '€12',
    name: { es: 'Kit de Escandallos Pro', en: 'Food Cost Kit Pro' },
    description: {
      es: 'Plantillas Excel para escandallar en minutos con food cost real.',
      en: 'Excel templates that cost out recipes in minutes with real food cost.',
      nl: 'Excel-sjablonen voor de kostprijs, met de echte foodcost. De kok controleert het cijfer.',
    },
    // Tienda EN (24-sep-2026): producto propio, `food-cost-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/food-cost-templates' },
    priceByLang: { en: '$19' },
  },
  'pack-appcc': {
    id: 'pack-appcc',
    url: '/pack-appcc',
    price: '€14',
    name: { es: 'Pack Plantillas APPCC', en: 'HACCP Food Safety Kit Pro', nl: 'Pack HACCP' },
    description: {
      es: 'APPCC y trazabilidad listos para inspección.',
      en: 'HACCP and traceability templates ready for inspection.',
      nl: 'HACCP en traceerbaarheid, klaar voor een inspectie.',
    },
    // Tienda EN (3-oct-2026): producto propio, `haccp-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/haccp-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-gestion-personal': {
    id: 'kit-gestion-personal',
    url: '/kit-gestion-personal',
    price: '€14',
    name: { es: 'Kit Gestión de Personal y Turnos', en: 'Restaurant Staff Scheduling Kit Pro', nl: 'Kit personeel en roosters' },
    description: {
      // COM-22/RC-05/RD-25 · decía «ratios de productividad», que no existen
      // en ninguno de los 9 ficheros del kit: lo más cercano son los
      // cubiertos por empleado y servicio del BONUS-02, que son un ratio de
      // DIMENSIONAMIENTO y viven en el bonus. Y se omitían onboarding,
      // vacaciones y evaluación, que sí están. Este texto se sirve en producción (UseCasePageContent
      // y PSeoCityPageContent vía getProductsByIds).
      es: 'Cuadrantes de turnos, horas extra, coste laboral, onboarding, vacaciones y evaluación de equipo.',
      en: 'Shift schedules, overtime, labor cost, onboarding, PTO and team performance reviews.',
      nl: 'Roosters, overuren, loonkost, inwerking, verlof en beoordeling van het team.',
    },
    // Tienda EN (3-oct-2026): producto propio, `restaurant-schedule-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/restaurant-schedule-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-inventario': {
    id: 'kit-inventario',
    url: '/kit-inventario',
    price: '€14',
    name: { es: 'Kit Control de Inventario', en: 'Restaurant Inventory Kit Pro', nl: 'Kit voorraadbeheer' },
    description: {
      es: 'Inventario, compras, mermas y proveedores.',
      en: 'Inventory, purchasing, waste tracking, and supplier management.',
      nl: 'Voorraad, inkoop, verliezen en leveranciers.',
    },
    // Tienda EN (25-sep-2026): producto propio, `restaurant-inventory-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/restaurant-inventory-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-plan-financiero': {
    id: 'kit-plan-financiero',
    url: '/kit-plan-financiero',
    price: '€39',
    name: { es: 'Kit Plan Financiero', en: 'Restaurant Financial Plan Kit Pro', nl: 'Kit financieel plan voor restaurants' },
    description: {
      es: 'Cash flow, P&L, escenarios y dashboard de ratios financieros.',
      en: 'Cash flow, P&L, scenarios, and a financial ratios dashboard.',
      nl: 'Cashflow, resultatenrekening, scenario\'s en een dashboard met financiële ratio\'s.',
    },
    // Tienda EN (3-oct-2026): producto propio, `restaurant-financial-plan-templates`, $49 USD.
    urlByLang: { en: '/en/digital-products/restaurant-financial-plan-templates' },
    priceByLang: { en: '$49' },
  },
  'kit-tareas': {
    id: 'kit-tareas',
    url: '/kit-tareas',
    price: '€14',
    name: { es: 'Tareas: Restaurante Casual', en: 'Restaurant Checklists Kit Pro' },
    description: {
      es: 'Listas de turno, apertura, cierre, partidas en formato pro.',
      en: 'Opening, closing and cleaning checklists, kitchen stations, manager, side work and a cash drawer count: 491 tasks already written.',
    },
    // Tienda EN (17-oct-2026): producto propio, `restaurant-checklist-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/restaurant-checklist-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-tareas-cafeteria': {
    id: 'kit-tareas-cafeteria',
    url: '/kit-tareas-cafeteria',
    price: '€12',
    name: { es: 'Tareas: Cafetería / Brunch', en: 'Coffee Shop Checklists Kit Pro' },
    description: {
      es: 'Apertura, cierre, barra y sala con plantilla específica de cafetería.',
      en: 'Coffee shop opening and closing checklists, espresso bar, kitchen and pastry case, manager, barista duties by role, inventory and a cash drawer count: 500 tasks already written.',
    },
    // Tienda EN (18-oct-2026): producto propio, `coffee-shop-checklist-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/coffee-shop-checklist-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-tareas-pizzeria': {
    id: 'kit-tareas-pizzeria',
    url: '/kit-tareas-pizzeria',
    price: '€12',
    name: { es: 'Tareas: Pizzería', en: 'Pizza Shop Checklists Kit Pro' },
    description: {
      es: 'Listas de prep, mise, servicio y delivery específicas.',
      en: 'Pizza shop checklists for opening and closing, the pizza oven and dough, the make line, delivery and takeout, the manager, duties by role, cleaning and the cash drawer: 373 tasks already written.',
    },
    // Tienda EN (18-oct-2026): producto propio, `pizza-shop-checklist-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/pizza-shop-checklist-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-tareas-hamburgueseria': {
    id: 'kit-tareas-hamburgueseria',
    url: '/kit-tareas-hamburgueseria',
    price: '€12',
    name: { es: 'Tareas: Hamburguesería', en: 'Burger Joint Checklists Kit Pro' },
    description: {
      es: 'Listas de prep, montaje, servicio y delivery.',
      en: 'Burger joint checklists for opening and closing, the grill and smash burgers, the make line, the fry station, delivery and takeout, the manager, duties by role, cleaning and the cash drawer: 346 tasks already written.',
    },
    // Tienda EN (18-oct-2026): producto propio, `burger-joint-checklist-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/burger-joint-checklist-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-tareas-dark-kitchen': {
    id: 'kit-tareas-dark-kitchen',
    url: '/kit-tareas-dark-kitchen',
    price: '€12',
    name: { es: 'Tareas: Dark Kitchen', en: 'Ghost Kitchen Checklists Kit Pro' },
    description: {
      es: 'Operativa multi-marca y multi-plataforma.',
      en: 'Ghost kitchen checklists for opening and closing, the hot and cold stations, packing by brand, the delivery apps and driver pickup, the manager, duties by role, cleaning and the cash drawer: 331 tasks already written.',
    },
    // Tienda EN (18-oct-2026): producto propio, `ghost-kitchen-checklist-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/ghost-kitchen-checklist-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-tareas-pasteleria': {
    id: 'kit-tareas-pasteleria',
    url: '/kit-tareas-pasteleria',
    price: '€12',
    name: { es: 'Tareas: Pastelería / Obrador', en: 'Pastry Shop Checklists Kit Pro' },
    description: {
      es: 'Producción, conservación, vitrina, exposición.',
      en: 'Pastry shop checklists for the kitchen and the bakery case, production stations, the manager, duties by role, cleaning, holidays and celebration cakes, plus a production schedule and waste log, cake order form, bakery allergen chart and food temperature log.',
    },
    // Tienda EN (24-oct-2026): producto propio, `pastry-shop-checklist-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/pastry-shop-checklist-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-tareas-bar': {
    id: 'kit-tareas-bar',
    url: '/kit-tareas-bar',
    price: '€12',
    name: { es: 'Tareas: Bar / Cocktails', en: 'Bar Checklists Kit Pro' },
    description: {
      es: 'Apertura, cierre, mise y prep de garnishes.',
      en: 'Bar opening and closing checklists, cocktail, draft beer and wine stations, bar manager, bartender duties by role, inventory and a cash drawer count: 342 tasks already written.',
    },
    // Tienda EN (18-oct-2026): producto propio, `bar-checklist-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/bar-checklist-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-tareas-catering': {
    id: 'kit-tareas-catering',
    url: '/kit-tareas-catering',
    price: '€12',
    name: { es: 'Tareas: Catering / Eventos', en: 'Catering Checklists Kit Pro' },
    description: {
      es: 'Listas de evento, montaje, servicio, desmontaje, trazabilidad.',
      en: 'Catering checklists for off-site production, transport, setup and breakdown, the event manager, staff by role, the commissary and deposits and payments by event: 347 tasks already written.',
    },
    // Tienda EN (18-oct-2026): producto propio, `catering-checklist-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/catering-checklist-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-tareas-hotel': {
    id: 'kit-tareas-hotel',
    url: '/kit-tareas-hotel',
    price: '€18,50',
    name: { es: 'Tareas: Hotel Completo', en: 'Hotel Checklists Kit Pro' },
    description: {
      es: 'F&B, housekeeping, multi-punto de venta.',
      en: 'Hotel checklists for F&B, front desk and night audit, housekeeping, the pool, maintenance, back office and the spa, plus the cash drawer: 636 tasks already written in 19 Excel files.',
    },
    // Tienda EN (27-oct-2026): producto propio, `hotel-checklist-templates`, $29 USD.
    urlByLang: { en: '/en/digital-products/hotel-checklist-templates' },
    priceByLang: { en: '$29' },
  },
  'kit-tareas-heladeria': {
    id: 'kit-tareas-heladeria',
    url: '/kit-tareas-heladeria',
    price: '€12',
    name: { es: 'Tareas: Heladería', en: 'Ice Cream Shop Checklists Kit Pro' },
    description: {
      es: 'Obrador, vitrina, mantecadora, exposición.',
      en: 'Ice cream shop checklists for opening and closing, production (pasteurizing, aging and batch freezing), the manager, duties by role, cleaning, peak season and ice cream catering, and the cash drawer: 298 tasks already written.',
    },
    // Tienda EN (24-oct-2026): producto propio, `ice-cream-shop-checklist-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/ice-cream-shop-checklist-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-tareas-chocolateria': {
    id: 'kit-tareas-chocolateria',
    url: '/kit-tareas-chocolateria',
    price: '€12',
    name: { es: 'Tareas: Chocolatería', en: 'Chocolate Shop Checklists Kit Pro' },
    description: {
      es: 'Temperado, moldeado, ensamble, packaging.',
      en: 'Chocolate shop checklists for opening and closing, tempering and molding, the manager, duties by role, cleaning and inventory, seasonal campaigns from the holidays to Easter, and the cash drawer with sales by weight: 338 tasks already written.',
    },
    // Tienda EN (24-oct-2026): producto propio, `chocolate-shop-checklist-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/chocolate-shop-checklist-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-tareas-restaurante-creativo': {
    id: 'kit-tareas-restaurante-creativo',
    url: '/kit-tareas-restaurante-creativo',
    price: '€12',
    name: { es: 'Tareas: Restaurante Creativo', en: 'Fine Dining Checklists Kit Pro' },
    description: {
      es: 'Operativa para restaurantes de autor y creativos.',
      en: 'Fine dining checklists for opening and closing, tasting menu mise en place, R&D, the kitchen brigade, sommelier and pairing, chef\'s table and events, the whole restaurant and the cash drawer: 477 tasks already written.',
    },
    // Tienda EN (31-oct-2026): producto propio, `fine-dining-checklist-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/fine-dining-checklist-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-tareas-chef-privado': {
    id: 'kit-tareas-chef-privado',
    url: '/kit-tareas-chef-privado',
    price: '€18',
    name: { es: 'Tareas: Chef Privado', en: 'Tasks: Private Chef' },
    description: {
      es: 'Operativa para chef privado y personal chef.',
      en: 'Operations playbook for private chefs and personal chefs.',
    },
  },
  'guia-dark-kitchen': {
    id: 'guia-dark-kitchen',
    url: '/guia-dark-kitchen',
    price: '€24',
    name: { es: 'Guía Cómo Montar una Dark Kitchen', en: 'Guide: How to Open a Dark Kitchen' },
    description: {
      es: 'Roadmap completo para abrir una dark kitchen.',
      en: 'Complete roadmap to launch a dark kitchen.',
    },
  },
  'guia-restaurante-gastronomico': {
    id: 'guia-restaurante-gastronomico',
    url: '/guia-restaurante-gastronomico',
    price: '€85',
    name: { es: 'Guía Restaurante Gastronómico', en: 'Guide: Fine-Dining Restaurant' },
    description: {
      es: 'Edición 2027 · 22 capítulos en PDF y Word. 10 plantillas Excel y 8 listas de apertura.',
      en: '65 seats, Michelin-track, 20+ deliverables.',
    },
  },
  'guia-restaurante-casual': {
    id: 'guia-restaurante-casual',
    url: '/guia-restaurante-casual',
    price: '€65',
    name: { es: 'Guía Restaurante Casual', en: 'Guide: Casual Restaurant' },
    description: {
      es: 'Edición 2027 · 20 capítulos en PDF y Word. 9 plantillas Excel y 6 listas de apertura.',
      en: '80 seats, full roadmap to open a casual restaurant.',
    },
  },
  // ── Guías «Cómo Montar…» (línea de guías de apertura) ────────────────────
  'guia-panaderia-obrador': {
    id: 'guia-panaderia-obrador',
    url: '/guia-panaderia-obrador',
    price: '€65',
    name: { es: 'Guía Panadería con Obrador', en: 'Guide: Bakery with Production Room' },
    description: {
      es: 'Modelo artesanal con masa madre: 20 capítulos, 9 Excel y manual del obrador.',
      en: 'Artisan sourdough model: 20 chapters, 9 Excel files and a production-room manual.',
    },
  },
  'guia-restaurante-japones': {
    id: 'guia-restaurante-japones',
    url: '/guia-restaurante-japones',
    price: '€65',
    name: { es: 'Guía Restaurante Japonés', en: 'Guide: Japanese Restaurant' },
    description: {
      es: '60 plazas, todo el roadmap para abrir un japonés en España.',
      en: '60 seats, the full roadmap to open a Japanese restaurant in Spain.',
    },
  },
  'guia-restaurante-mexicano': {
    id: 'guia-restaurante-mexicano',
    url: '/guia-restaurante-mexicano',
    price: '€65',
    name: { es: 'Guía Restaurante Mexicano', en: 'Guide: Mexican Restaurant' },
    description: {
      es: '80 plazas: 20 capítulos, 8 plantillas Excel y business plan modelo.',
      en: '80 seats: 20 chapters, 8 Excel templates and a model business plan.',
    },
  },
  'guia-restaurante-nikkei': {
    id: 'guia-restaurante-nikkei',
    url: '/guia-restaurante-nikkei',
    price: '€65',
    name: { es: 'Guía Restaurante Nikkei', en: 'Guide: Nikkei Restaurant' },
    description: {
      es: '60 plazas, la fusión peruano-japonesa con su roadmap completo.',
      en: '60 seats, Peruvian-Japanese fusion with its full roadmap.',
    },
  },
  'guia-restaurante-peruano': {
    id: 'guia-restaurante-peruano',
    url: '/guia-restaurante-peruano',
    price: '€65',
    name: { es: 'Guía Restaurante Peruano', en: 'Guide: Peruvian Restaurant' },
    description: {
      es: '80 plazas: 20 capítulos, 8 plantillas Excel y manual de operaciones.',
      en: '80 seats: 20 chapters, 8 Excel templates and an operations manual.',
    },
  },
  'guia-food-cost-ingenieria-menu': {
    id: 'guia-food-cost-ingenieria-menu',
    url: '/guia-food-cost-ingenieria-menu',
    price: '€55',
    name: { es: 'Guía Food Cost + Ingeniería de Menú', en: 'Food Cost + Menu Engineering Guide' },
    description: {
      es: 'Escandallo, precios y rentabilidad de la carta: 20 capítulos y 8 Excel.',
      en: 'Recipe costing, menu pricing and menu engineering: 20 chapters, 8 Excel tools and 12 solved exercises.',
    },
    // Tienda EN (15-oct-2026): producto propio, `food-cost-menu-engineering-guide`, $59 USD.
    urlByLang: { en: '/en/digital-products/food-cost-menu-engineering-guide' },
    priceByLang: { en: '$59' },
  },
  'manual-manager-restaurante': {
    id: 'manual-manager-restaurante',
    url: '/manual-manager-restaurante',
    price: '€55',
    name: { es: 'Manual del Manager de Restaurante', en: 'Restaurant Manager Handbook' },
    description: {
      es: 'Operaciones, personas, números, servicio y ley: 20 capítulos y 7 Excel.',
      en: 'Operations, people, numbers, service and law: 20 chapters and 7 Excel tools.',
    },
  },
  'manual-chef-ejecutivo': {
    id: 'manual-chef-ejecutivo',
    url: '/manual-chef-ejecutivo',
    price: '€65',
    name: { es: 'Manual del Chef Ejecutivo', en: 'Executive Chef Handbook' },
    description: {
      es: 'Brigada, producción, fichas técnicas y estándares de cocina: 20 capítulos y 7 Excel.',
      en: 'Kitchen brigade, production, recipe standards and kitchen KPIs: 20 chapters and 7 Excel tools.',
    },
  },
  'guia-pasteleria-obrador': {
    id: 'guia-pasteleria-obrador',
    url: '/guia-pasteleria-obrador',
    price: '€65',
    name: { es: 'Cómo Montar una Pastelería', en: 'How to Open a Pastry Shop' },
    description: {
      es: 'Obrador, licencias y números: 20 capítulos, 8 Excel y 2 bonus para abrir con criterio.',
      en: 'Production kitchen, permits by state and startup costs: 20 chapters, 8 Excel tools and 2 bonuses to open with a plan.',
    },
    // Tienda EN (17-oct-2026): producto propio, `how-to-open-a-pastry-shop`, $69 USD.
    urlByLang: { en: '/en/digital-products/how-to-open-a-pastry-shop' },
    priceByLang: { en: '$69' },
  },
  'guia-chocolateria-obrador': {
    id: 'guia-chocolateria-obrador',
    url: '/guia-chocolateria-obrador',
    price: '€65',
    name: { es: 'Cómo Montar una Chocolatería Boutique & Atelier', en: 'Guide: How to Open a Chocolate Boutique & Atelier' },
    description: {
      es: 'Obrador, denominaciones legales, vitrina, campañas, licencias y proveedores de cobertura y cacao.',
      en: 'Workshop, legal designations, display case, seasonal campaigns, licences and couverture and cocoa suppliers.',
    },
  },
  'guia-churreria-chocolateria': {
    id: 'guia-churreria-chocolateria',
    url: '/guia-churreria-chocolateria',
    price: '€65',
    name: { es: 'Cómo Montar una Churrería-Chocolatería', en: 'Guide: How to Open a Churro & Hot Chocolate Shop' },
    description: {
      es: 'Local, freidora, carta, licencias y números: guía con 8 Excel y 2 bonus para abrir con criterio.',
      en: 'Premises, fryer, menu, licences and numbers: guide with 8 Excel tools and 2 bonuses to open with a plan.',
    },
  },
  // ── Planes de negocio (Excel financiero + checklist de apertura) ─────────
  'plan-negocio-cafeteria': {
    id: 'plan-negocio-cafeteria',
    url: '/plan-negocio-cafeteria',
    price: '€29',
    name: { es: 'Plan de Negocio: Cafetería', en: 'Coffee Shop Business Plan Kit' },
    description: {
      es: 'Edición 2027 · Plan financiero y tesorería a doce meses. Presupuesto de equipamiento y terraza.',
      en: 'Word business plan, Excel financial projections and opening checklist.',
    },
    // Tienda EN (4-oct-2026): producto propio, `coffee-shop-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/coffee-shop-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-food-truck': {
    id: 'plan-negocio-food-truck',
    url: '/plan-negocio-food-truck',
    price: '€29',
    name: { es: 'Plan de Negocio: Food Truck', en: 'Food Truck Business Plan Kit' },
    description: {
      es: 'Edición 2027 · Plan en Word y Excel de 9 hojas. Vehículo, cocina y fondo de maniobra.',
      en: 'Word business plan, Excel financial projections and startup checklist.',
    },
    // Tienda EN (4-oct-2026): producto propio, `food-truck-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/food-truck-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-bar-restaurante': {
    id: 'plan-negocio-bar-restaurante',
    url: '/plan-negocio-bar-restaurante',
    price: '€35',
    name: { es: 'Plan de Negocio: Bar-Restaurante', en: 'Restaurant Business Plan Kit' },
    description: {
      es: 'Edición 2027 · Previsión a tres años y tesorería mensual. Inversión y fondo de maniobra desglosados.',
      en: 'Word business plan, Excel financial projections and opening checklist.',
    },
    // Tienda EN (4-oct-2026): producto propio, `restaurant-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/restaurant-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-panaderia': {
    id: 'plan-negocio-panaderia',
    url: '/plan-negocio-panaderia',
    price: '€35',
    name: { es: 'Plan de Negocio: Panadería', en: 'Bakery Business Plan Kit' },
    description: {
      es: 'Edición 2027 · Plan financiero a tres años. Horno, maquinaria y fondo de maniobra.',
      en: 'Word business plan, Excel financial projections and opening checklist.',
    },
    // Tienda EN (4-oct-2026): producto propio, `bakery-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/bakery-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-heladeria': {
    id: 'plan-negocio-heladeria',
    url: '/plan-negocio-heladeria',
    price: '€35',
    name: { es: 'Plan de Negocio: Heladería Artesanal', en: 'Ice Cream Shop Business Plan Kit' },
    description: {
      es: 'Obrador y vitrina: plan financiero Excel, plan en Word y checklist de apertura.',
      en: 'Word business plan, Excel financial projections and startup checklist for an ice cream shop that makes its own ice cream.',
    },
    // Tienda EN (27-oct-2026): producto propio, `ice-cream-shop-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/ice-cream-shop-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-finca-eventos-bodas': {
    id: 'plan-negocio-finca-eventos-bodas',
    url: '/plan-negocio-finca-eventos-bodas',
    price: '€45',
    name: { es: 'Plan de Negocio: Finca de Eventos y Bodas', en: 'Wedding Venue Business Plan Kit' },
    description: {
      es: 'Finca arrendada con catering exclusivo: plan financiero Excel, plan en Word, checklist de apertura, calculadora y contratos.',
      en: 'Word business plan, Excel financial projections, pricing calculator, venue rental agreement templates and startup checklist for a leased wedding and event venue with an exclusive caterer.',
    },
    // Tienda EN (27-oct-2026): producto propio, `wedding-venue-business-plan`, $49 USD.
    urlByLang: { en: '/en/digital-products/wedding-venue-business-plan' },
    priceByLang: { en: '$49' },
  },
  'plan-negocio-cafeteria-movil-eventos': {
    id: 'plan-negocio-cafeteria-movil-eventos',
    url: '/plan-negocio-cafeteria-movil-eventos',
    price: '€45',
    name: { es: 'Plan de Negocio: Cafetería Móvil para Eventos', en: 'Coffee Cart Business Plan Kit' },
    description: {
      es: 'Cafetería móvil para bodas, empresas y ferias: plan financiero Excel, plan en Word, checklist de apertura, calculadora de escandallo y presupuesto, contrato y guía de equivalencias.',
      en: 'Word business plan, Excel financial projections, pricing calculator, service agreement template and startup checklist for a coffee cart and mobile espresso bar serving events.',
    },
    // Tienda EN (28-oct-2026): producto propio, `coffee-cart-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/coffee-cart-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-pizzeria': {
    id: 'plan-negocio-pizzeria',
    url: '/plan-negocio-pizzeria',
    price: '€35',
    name: { es: 'Plan de Negocio: Pizzería Napolitana', en: 'Pizza Shop Business Plan Kit' },
    description: {
      es: 'Pizzería con horno de leña: plan financiero Excel, plan en Word, checklist de apertura y calculadora de masa y escandallo.',
      en: 'Word business plan, Excel financial projections, pizza dough and food cost calculator and startup checklist.',
    },
    // Tienda EN (25-oct-2026): producto propio, `pizza-shop-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/pizza-shop-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-taqueria': {
    id: 'plan-negocio-taqueria',
    url: '/plan-negocio-taqueria',
    price: '€35',
    name: { es: 'Plan de Negocio: Taquería', en: 'Taco Shop Business Plan Kit' },
    description: {
      es: 'Taquería con trompo al pastor: plan financiero Excel, plan en Word, checklist de apertura y calculadora del trompo y escandallo por taco.',
      en: 'Word business plan, Excel financial projections, taco cost and trompo yield calculator and startup checklist.',
    },
    // Tienda EN (29-oct-2026): producto propio, `taco-shop-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/taco-shop-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-polleria': {
    id: 'plan-negocio-polleria',
    url: '/plan-negocio-polleria',
    price: '€35',
    name: { es: 'Plan de Negocio: Pollería y Asador de Pollos', en: 'Rotisserie Chicken Restaurant Business Plan Kit' },
    description: {
      es: 'Pollería y asador de pollos: plan financiero Excel, plan en Word, checklist de apertura y calculadora del pollo, el asador y el escandallo.',
      en: 'Word business plan, Excel financial projections, chicken yield, rotisserie and costing calculator and startup checklist.',
    },
    // Tienda EN (29-oct-2026): producto propio, `rotisserie-chicken-restaurant-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/rotisserie-chicken-restaurant-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-sushi-bar': {
    id: 'plan-negocio-sushi-bar',
    url: '/plan-negocio-sushi-bar',
    price: '€35',
    name: { es: 'Plan de Negocio: Sushi Bar', en: 'Sushi Restaurant Business Plan Kit' },
    description: {
      es: 'Sushi bar y restaurante de sushi: plan financiero Excel, plan en Word, checklist de apertura y calculadora del pescado, el arroz y el escandallo.',
      en: 'Word business plan, Excel financial projections, fish, sushi rice and costing calculator and startup checklist.',
    },
    // Tienda EN (31-oct-2026): producto propio, `sushi-restaurant-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/sushi-restaurant-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-hamburgueseria': {
    id: 'plan-negocio-hamburgueseria',
    url: '/plan-negocio-hamburgueseria',
    price: '€35',
    name: { es: 'Plan de Negocio: Hamburguesería Smash', en: 'Burger Restaurant Business Plan Kit' },
    description: {
      es: 'Hamburguesería smash: plan financiero Excel, plan en Word, checklist de apertura y calculadora de la carne, las patatas y el escandallo.',
      en: 'Word business plan, Excel financial projections, smash burger patty, fries and costing calculator and startup checklist.',
    },
    // Tienda EN (31-oct-2026): producto propio, `burger-restaurant-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/burger-restaurant-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-tapas-bar': {
    id: 'plan-negocio-tapas-bar',
    url: '/plan-negocio-tapas-bar',
    price: '€35',
    name: { es: 'Plan de Negocio: Tapas Bar', en: 'Bar Business Plan Kit' },
    description: {
      es: 'Edición 2027 · Plan en Word y Excel de 9 hojas. Inversión y fondo de maniobra.',
      en: 'Word business plan, Excel financial projections and opening checklist.',
    },
    // Tienda EN (11-oct-2026): producto propio, `bar-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/bar-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-catering-tematico-eventos': {
    id: 'plan-catering-tematico-eventos',
    url: '/plan-catering-tematico-eventos',
    price: '€45',
    name: { es: 'Plan de Negocio: Catering Temático', en: 'Catering Business Plan Kit' },
    description: {
      es: 'Edición 2027 · Plan de negocio en Word y Excel de 9 hojas. 82 tareas de apertura en 6 fases.',
      en: 'Word business plan, Excel financial projections, pricing calculator and startup checklist.',
    },
    // Tienda EN (11-oct-2026): producto propio, `catering-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/catering-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-chef-privado-showcooking-eventos': {
    id: 'plan-chef-privado-showcooking-eventos',
    url: '/plan-chef-privado-showcooking-eventos',
    price: '€45',
    name: { es: 'Plan de Negocio: Chef Privado', en: 'Business Plan: Private Chef' },
    description: {
      es: 'Edición 2027 · Plan en Word y Excel de 6 hojas. Tres presupuestos de equipamiento.',
      en: 'At-home showcooking and events, with 11 deliverables.',
    },
  },
  'plan-negocio-paellero-eventos': {
    id: 'plan-negocio-paellero-eventos',
    url: '/plan-negocio-paellero-eventos',
    price: '€45',
    name: { es: 'Plan de Negocio: Paellero para Eventos', en: 'Paella Catering Business Plan Kit' },
    description: {
      es: 'Edición 2027 · Plan en Word y Excel de 9 hojas. 83 tareas para preparar el primer servicio.',
      en: 'Word business plan, Excel financial projections, pricing calculator and startup checklist.',
    },
    // Tienda EN (24-oct-2026): producto propio, `paella-catering-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/paella-catering-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-parrillero-asador-eventos': {
    id: 'plan-negocio-parrillero-asador-eventos',
    url: '/plan-negocio-parrillero-asador-eventos',
    price: '€45',
    name: { es: 'Plan de Negocio: Parrillero para Eventos', en: 'BBQ Catering Business Plan Kit' },
    description: {
      es: 'Edición 2027 · Plan en Word y Excel de 9 hojas. 83 tareas de apertura en 6 fases.',
      en: 'Word business plan, Excel financial projections, pricing calculator and startup checklist.',
    },
    // Tienda EN (24-oct-2026): producto propio, `bbq-catering-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/bbq-catering-business-plan' },
    priceByLang: { en: '$39' },
  },
  'plan-negocio-cocteleria-eventos': {
    id: 'plan-negocio-cocteleria-eventos',
    url: '/plan-negocio-cocteleria-eventos',
    price: '€55',
    name: { es: 'Plan de Negocio: Coctelería de Eventos', en: 'Mobile Bar Business Plan Kit' },
    description: {
      es: 'Edición 2027 · Plan en Word y Excel de 6 hojas. 71 tareas para preparar la apertura.',
      en: 'Word business plan, Excel financial projections, pricing calculator and startup checklist.',
    },
    // Tienda EN (13-oct-2026): producto propio, `mobile-bar-business-plan`, $39 USD.
    urlByLang: { en: '/en/digital-products/mobile-bar-business-plan' },
    priceByLang: { en: '$39' },
  },
  // ── Kits de tareas recurrentes por concepto ─────────────────────────────
  'kit-tareas-food-truck': {
    id: 'kit-tareas-food-truck',
    url: '/kit-tareas-food-truck',
    price: '€12',
    name: { es: 'Tareas: Food Truck', en: 'Food Truck Checklists Kit Pro' },
    description: {
      es: 'Setup y teardown, APPCC móvil, permisos y eventos.',
      en: 'Food truck checklists for setup and teardown, the pre-trip and vehicle check, health inspection prep, permits and events, the manager, duties by role and cleaning: 141 tasks already written.',
    },
    // Tienda EN (31-oct-2026): producto propio, `food-truck-checklist-templates`, $15 USD.
    urlByLang: { en: '/en/digital-products/food-truck-checklist-templates' },
    priceByLang: { en: '$15' },
  },
  'kit-tareas-panaderia': {
    id: 'kit-tareas-panaderia',
    url: '/kit-tareas-panaderia',
    price: '€12',
    name: { es: 'Tareas: Panadería / Obrador', en: 'Bakery Checklists Kit Pro' },
    description: {
      es: 'Turno de madrugada, masa madre, hornos y expositor.',
      en: 'Bread bakery checklists for opening and closing on the overnight bake shift, the sourdough starter, deck and rack ovens, the display case and labels, the manager, duties by role and cleaning: 135 tasks already written.',
    },
    // Tienda EN (31-oct-2026): producto propio, `bakery-checklist-templates`, $15 USD.
    urlByLang: { en: '/en/digital-products/bakery-checklist-templates' },
    priceByLang: { en: '$15' },
  },
  'kit-tareas-asador': {
    id: 'kit-tareas-asador',
    url: '/kit-tareas-asador',
    price: '€14',
    name: { es: 'Tareas: Asador / Parrilla', en: 'Tasks: Grill House' },
    description: {
      es: 'Encendido de brasas, protocolo Josper, maduración y despiece.',
      en: 'Lighting the embers, Josper protocol, ageing and butchery.',
    },
  },
  'kit-tareas-marisqueria': {
    id: 'kit-tareas-marisqueria',
    url: '/kit-tareas-marisqueria',
    price: '€14',
    name: { es: 'Tareas: Marisquería', en: 'Seafood Restaurant Checklists Kit Pro' },
    description: {
      es: 'Vivero, cadena de frío y APPCC de producto vivo.',
      en: 'Seafood restaurant checklists for opening and closing, the live tank and receiving, shellfish tags and HACCP, the raw bar and ice display, the manager, duties by role and cleaning: 165 tasks already written.',
    },
    // Tienda EN (31-oct-2026): producto propio, `seafood-restaurant-checklist-templates`, $15 USD.
    urlByLang: { en: '/en/digital-products/seafood-restaurant-checklist-templates' },
    priceByLang: { en: '$15' },
  },
  'kit-tareas-sushi-bar': {
    id: 'kit-tareas-sushi-bar',
    url: '/kit-tareas-sushi-bar',
    price: '€14',
    name: { es: 'Tareas: Sushi Bar', en: 'Tasks: Sushi Bar' },
    description: {
      es: 'Arroz y corte de pescado, barra, y protocolo anisakis.',
      en: 'Rice and fish cutting, counter service, and anisakis protocol.',
    },
  },
  'kit-tareas-taqueria': {
    id: 'kit-tareas-taqueria',
    url: '/kit-tareas-taqueria',
    price: '€14',
    name: { es: 'Tareas: Taquería Mexicana', en: 'Taco Shop Checklists Kit Pro' },
    description: {
      es: 'Trompo al pastor, nixtamal y tortillería, barra de salsas y APPCC.',
      en: 'Taco shop checklists for opening and closing, the trompo, griddle and comal, food safety with the salsa bar and allergens, nixtamal, masa, tortillas and guisados, the manager, duties by role and cleaning: 298 tasks already written.',
    },
    // Tienda EN (31-oct-2026): producto propio, `taco-shop-checklist-templates`, $19 USD.
    urlByLang: { en: '/en/digital-products/taco-shop-checklist-templates' },
    priceByLang: { en: '$19' },
  },
  'kit-tareas-tapas-bar': {
    id: 'kit-tareas-tapas-bar',
    url: '/kit-tareas-tapas-bar',
    price: '€14',
    name: { es: 'Tareas: Tapas Bar / Gastrobar', en: 'Tasks: Tapas Bar' },
    description: {
      es: 'Barra, vitrina de tapas y rotación en servicio continuo.',
      en: 'Counter, tapas display and turnover in continuous service.',
    },
  },
  // ── Bundle ───────────────────────────────────────────────────────────────
  'mega-pack-tareas': {
    id: 'mega-pack-tareas',
    url: '/mega-pack-tareas',
    price: '€89',
    name: { es: 'Mega Pack Tareas Recurrentes', en: 'Mega Pack: Recurring Tasks' },
    description: {
      es: 'Los 13 kits de tareas de hostelería en un solo pack.',
      en: 'All 13 hospitality task kits in a single bundle.',
    },
  },
};

function localize(entry: ProductCatalogRaw, lang: ProductLang): ProductCatalogEntry {
  return {
    id: entry.id,
    url: productUrl(entry, lang),
    price: productPrice(entry, lang),
    name: entry.name[lang] ?? entry.name.es,
    description: entry.description[lang] ?? entry.description.es,
  };
}

// Backwards-compatible: returns ES entries by default. Pass lang for localized output.
export const PRODUCTS_CATALOG: Record<string, ProductCatalogEntry> = Object.fromEntries(
  Object.entries(RAW).map(([id, raw]) => [id, localize(raw, 'es')])
);

export function getProductsByIds(ids: string[], lang: ProductLang = 'es'): ProductCatalogEntry[] {
  return ids.map(id => RAW[id]).filter(Boolean).map(raw => localize(raw, lang));
}
