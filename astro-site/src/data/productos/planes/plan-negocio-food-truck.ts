// astro-site/src/data/productos/planes/plan-negocio-food-truck.ts
// LÍNEA PLANES (sub-línea A "planes de negocio") — copy VERBATIM de la SPA:
//   · src/pages/PlanNegocioFoodTruck.tsx (Helmet: SEO + 3 JSON-LD, orden de secciones, footer, AlreadyBought)
//   · src/components/plan-negocio-food-truck/*  (HeroSection, ContentGrid, WhySection, AuthorSection,
//     BonusSection, BuyBox, GuaranteeSection, FaqAccordion, CtaFinal, StickyBar)
//   · src/data/testimonials-plan-food-truck.ts (8 testimonios)
//   · CompatibleAppsMarquee variant="tareas" (título/subtítulo constantes de línea, hardcodeados en el template)
// DINERO: stripeEnvKey = VITE_STRIPE_PAYMENT_LINK_PLAN_FOOD_TRUCK (resuelto en el wrapper .astro).
//
// Divergencias vs. constantes de línea (ver types.ts):
//   · cta.headingPre = 'Es Hora de Hacer Realidad tu ' (patrón de la sub-línea A).
//   · authorBadges se OMITE → cae en el default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'],
//     que es EXACTAMENTE el par de este producto.
//   · hero.titlePost se omite (Forma B: titlePre + gold + titleSubtitle en bloque).
//   · images.gridGallery se declara explícito: el ContentGrid de la SPA usa un set DISTINTO al hero
//     (sustituye "hero.jpg" por "setup.jpg" y reordena mercado/cola) — no cae en el default `gallery`.
//
import type { PlanNegocioData } from './types';
import { fichaApertura, edicionApertura, preguntaEdicion } from '../ficha-apertura.ts';

const apertura = fichaApertura('plan-negocio-food-truck');
const faqs = [
  preguntaEdicion,
  {
    q: '¿Qué permisos necesito para operar un food truck en España?',
    a: 'Consulta con el ayuntamiento y el organizador las autorizaciones para la ubicación concreta. Revisa también los requisitos sanitarios de preparación, transporte y venta con la autoridad competente.',
  },
  {
    q: '¿Qué requisitos debe cumplir el vehículo del food truck?',
    a: 'Antes de comprar el vehículo, pide al instalador el detalle de las reformas previstas y consulta con la estación de ITV qué documentación tendrás que presentar.',
  },
  {
    q: '¿Cuánto cuesta montar un food truck en España?',
    a: apertura.ejemplo,
  },
  {
    q: '¿Cuál es la diferencia con planes de negocio gratuitos?',
    a: 'El modelo relaciona el precio por pedido y los días de servicio con la cuenta de resultados y la tesorería. La lista de apertura ordena las 68 tareas que tendrás que revisar.',
  },
  {
    q: '¿Puedo presentar este plan al banco o a inversores?',
    a: 'Puedes usar la previsión a tres años y el desglose de la inversión para explicar el proyecto. Completa el modelo con presupuestos actuales y pregunta a tu entidad qué justificantes necesita.',
  },
  {
    q: '¿Cómo funciona la garantía?',
    a: '30 días. Si el plan de negocio no cumple tus expectativas, te devolvemos el 100 % de tu dinero. Sin preguntas, sin complicaciones. Queremos que montes tu food truck con total confianza.',
  },
  {
    q: '¿Sirve en México, Colombia, Argentina y el resto de Latinoamérica?',
    a: 'Sí. Su contenido parte del marco profesional de España, que aporta rigor, y se adapta con facilidad. Con «Plan de Negocio Food Truck» recibes la Guía de Equivalencias para tu país, con 20 países: vocabulario, impuestos, normas sanitarias, aspectos laborales, licencias y unidades. Por ejemplo, «tesorería» es «flujo de efectivo» en México y «flujo de caja» en Argentina; «paga extra» es «aguinaldo» en México y «prima de servicios» en Colombia. Si prefieres que lo adaptemos a la normativa de tu país, también lo hacemos como servicio: escríbenos a info@aichef.pro.',
  },
];

const data: PlanNegocioData = {
  apertura,
  slug: 'plan-negocio-food-truck',
  stripeEnvKey: 'VITE_STRIPE_PAYMENT_LINK_PLAN_FOOD_TRUCK',

  seo: {
    title: apertura.title,
    description: apertura.description,
    keywords:
      'plan de negocio food truck, plan financiero food truck España, montar food truck, licencia venta ambulante, ITV vehículo adaptado, street food España, AI Chef Pro',
    ogImage: 'https://aichef.pro/og-plan-negocio-food-truck.jpg',
  },

  schema: {
    productName:
      'Plan de Negocio: Food Truck — Plan Financiero Excel, Inversión Inicial y Checklist Apertura',
    productDescription: `${edicionApertura} · ${apertura.description}`,
    price: '29.00',
    faqs,
    breadcrumbName: 'Plan de Negocio: Food Truck',
  },

  images: {
    // hero bg (6) — HeroSection.heroImages
    gallery: [
      '/lovable-uploads/ai-gallery/plan-food-truck-hero.jpg',
      '/lovable-uploads/ai-gallery/plan-food-truck-exterior.jpg',
      '/lovable-uploads/ai-gallery/plan-food-truck-cocinando.jpg',
      '/lovable-uploads/ai-gallery/plan-food-truck-plato.jpg',
      '/lovable-uploads/ai-gallery/plan-food-truck-cola.jpg',
      '/lovable-uploads/ai-gallery/plan-food-truck-mercado.jpg',
    ],
    // strip del ContentGrid (6) — DIFIERE del hero (sustituye "hero" por "setup" y reordena mercado/cola)
    gridGallery: [
      '/lovable-uploads/ai-gallery/plan-food-truck-exterior.jpg',
      '/lovable-uploads/ai-gallery/plan-food-truck-cocinando.jpg',
      '/lovable-uploads/ai-gallery/plan-food-truck-plato.jpg',
      '/lovable-uploads/ai-gallery/plan-food-truck-mercado.jpg',
      '/lovable-uploads/ai-gallery/plan-food-truck-cola.jpg',
      '/lovable-uploads/ai-gallery/plan-food-truck-setup.jpg',
    ],
    whyBg: '/lovable-uploads/ai-gallery/plan-food-truck-cocinando.jpg',
    buyBoxBg: '/lovable-uploads/ai-gallery/plan-food-truck-plato.jpg',
    ctaBg: '/lovable-uploads/ai-gallery/plan-food-truck-hero.jpg',
  },

  hero: {
    badge: edicionApertura,
    titlePre: 'Plan de Negocio: ',
    titleGold: 'Food Truck',
    titleSubtitle: 'Plan Financiero Excel + DOCX + Checklist Apertura 68 Trámites',
    description: 'Haz números antes de elegir vehículo. Compara el coste de equiparlo con lo que puedes vender por jornada en un mercado, una feria o un festival.',
    checkItems: [
      'Plan de negocio DOCX completo: 10 secciones profesionales',
      'Plan financiero Excel: P&L previsional a 3 años con fórmulas',
      'Inversión inicial y fondo de maniobra por partidas',
      'Checklist apertura: 68 trámites, permisos y licencias',
      'Acceso inmediato + actualizaciones de por vida',
    ],
    ctaLabel: 'DESCARGAR PLAN DE NEGOCIO — €29',
  },

  grid: {
    subtitle:
      'Organiza la inversión en el vehículo, la cocina móvil y los primeros servicios.',
    templates: [
      { icon: 'FileText', title: 'Plan de Negocio DOCX (10 secciones)', desc: 'Documento profesional completo con análisis de mercado, modelo de negocio, plan operativo de food truck, marketing y proyecciones financieras a 3 años.' },
      { icon: 'FileSpreadsheet', title: 'Plan financiero en Excel de 9 hojas', desc: 'Cambia las hipótesis de partida y revisa cómo afectan a la inversión, las ventas, la cuenta de resultados a tres años, el personal, la tesorería y la financiación.' },
      { icon: 'TrendingUp', title: 'Punto de equilibrio', desc: 'Observa cómo cambia el volumen de ventas necesario si suben los costes o baja el gasto medio por compra.' },
      { icon: 'BarChart3', title: 'Escenarios Financieros', desc: 'Tres escenarios — pesimista, realista y optimista — con diferentes ubicaciones, días de operación y ticket medio para presentar a banco e inversores.' },
      { icon: 'Users', title: 'Coste del equipo', desc: 'Introduce la jornada y remuneración del personal de cocina y de los refuerzos para eventos. Calcula por separado las cotizaciones.' },
      { icon: 'ShieldCheck', title: 'Lista de apertura en 6 fases', desc: 'Registro de actividad, autorizaciones municipales, requisitos sanitarios, reformas del vehículo y documentación de los eventos.' },
      { icon: 'Wrench', title: 'Equipamiento Cocina Móvil', desc: 'Plancha, freidora, generador eléctrico, depósitos de agua limpia y residual, extracción de humos con filtros y normativa técnica del vehículo adaptado.' },
      { icon: 'ListChecks', title: 'Ratios de Referencia Food Truck', desc: 'Los rangos del sector (food cost de comida 28-33 %, de bebida 22-28 %, packaging 3-5 %, personal 25-32 %, margen bruto > 62 %) al lado de lo que sale en TU plan: 27,1 % de coste de mercancía, 64,1 % de margen bruto y 31,2 % de personal. El retorno de la inversión no se promete: lo calcula la hoja de tesorería con tu propio flujo de caja.' },
      { icon: 'Banknote', title: 'Plan de Financiación', desc: 'Hoja propia: recursos propios, préstamo bancario, línea ICO, préstamo participativo ENISA, business angels y subvenciones autonómicas o locales, con el cuadro de amortización del préstamo año a año, la cobertura del servicio de la deuda (DSCR) y el aviso de si el dinero que aportas no llega a lo que hace falta.' },
    ],
  },

  testimonials: {
    subtitle:
      'Propietarios de food trucks, flotas de gastro móvil e inversores que montaron su negocio con un plan financiero profesional',
    items: [],
  },

  why: {
    subtitle:
      'Antes de contratar una feria, mide el efecto de la tarifa del puesto y de los días de apertura sobre tu margen.',
    reasons: [
      { icon: 'Truck', title: 'Presupuesto del vehículo', desc: 'El ejemplo separa la compra y el equipamiento de la reserva de caja. Pide presupuestos de adaptación e inspección antes de elegir vehículo.' },
      { icon: 'BarChart3', title: 'Ventas por jornada', desc: 'El modelo parte de un ticket medio de 12 € sin IVA. Prueba otro precio y revisa cuántos pedidos necesitas por día de servicio.' },
      { icon: 'ShieldCheck', title: 'Permisos para circular y vender', desc: 'Las 68 tareas incluyen la preparación del vehículo y las consultas que conviene hacer al ayuntamiento y a la estación de ITV.' },
      { icon: 'Banknote', title: 'Listo para Microcrédito + ICO', desc: 'P&L 3 años, punto de equilibrio, 3 escenarios y plan de financiación con ICO emprendedores, ENISA, microcréditos y crowdfunding. Pago único, sin suscripciones.' },
    ],
    compatLabel: 'Compatible con cualquier software ofimático:',
    compatPills: [
      { label: 'Excel', highlight: true },
      { label: 'Word' },
      { label: 'Google Sheets' },
      { label: 'Google Docs' },
      { label: 'LibreOffice' },
      { label: 'Apple Numbers' },
    ],
  },

  authorBio:
    'CEO de AI Chef Pro y fundador de ChefBusiness Group. En cocina desde los 17 años y consultor gastronómico desde 2010. Ha asesorado a propietarios de food trucks, flotas de gastro móvil y operadores de street food en España, combinando experiencia operativa con análisis financiero profesional para garantizar viabilidad y rentabilidad rápida.',
  // authorBadges omitido → default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'] (= el de este producto)

  bonus: {
    subtitle:
      'Además del plan financiero y el checklist de apertura, accedes a estos recursos extra — valorados en €53',
    items: [
      {
        icon: 'Map',
        label: 'BONUS 1',
        title: 'Guía Permisos Food Truck por CCAA',
        value: '€19',
        desc: 'Cómo preparar la consulta al municipio y qué documentación revisar para el vehículo y el puesto de venta.',
        image: '/lovable-uploads/ai-gallery/plan-food-truck-mercado.jpg',
      },
      {
        icon: 'ListChecks',
        label: 'BONUS 2',
        title: 'Ratios de referencia para food truck',
        value: '€19',
        desc: 'Tabla de referencia del sector dentro del libro: food cost de comida 28-33 %, de bebida 22-28 %, packaging 3-5 %, personal 25-32 %, margen bruto > 62 %, ticket 10-15 €, 40-80 clientes por servicio y 4-6 días operativos por semana, cada dato con su fuente y con una nota que dice dónde se aparta tu plan.',
        image: '/lovable-uploads/ai-gallery/plan-food-truck-cola.jpg',
      },
      {
        icon: 'Globe',
        label: 'BONUS 3',
        title: 'Guía de Equivalencias para tu país',
        value: '€15',
        desc: 'Los términos de tu producto dichos país por país en 20 países, más una ficha de una página por país con impuestos, sanidad, normas laborales, licencias y unidades.',
        image: '/lovable-uploads/ai-gallery/es-guia-equivalencias.jpg',
      },
    ],
  },

  buyBox: {
    ctaLabel: 'SÍ, QUIERO EL PLAN — €29',
  },

  guarantee: {
    text:
      'Si el plan de negocio no supera tus expectativas, te devolvemos el 100 % de tu dinero. Sin preguntas, sin complicaciones.',
    stats: [
      { number: '30', label: 'Días de garantía' },
      { number: '100%', label: 'Reembolso garantizado' },
      { number: '0', label: 'Preguntas incómodas' },
    ],
  },

  // FAQ on-page (acordeón) — VERBATIM de FaqAccordion.tsx (6 preguntas; distinto subconjunto/texto que schema.faqs)
  faqs,

  cta: {
    headingPre: 'Es Hora de Hacer Realidad tu ',
    headingGold: 'Food Truck',
    subtitle:
      'No dejes pasar esta oportunidad. Únete a emprendedores que ya montaron su food truck con un plan financiero profesional, bajo riesgo y rentabilidad rápida.',
    items: [
      'Plan de negocio DOCX completo (10 secciones)',
      'Plan financiero Excel con P&L previsional 3 años',
      'Inversión del ejemplo y caja de arranque desglosadas',
      'Ventas diarias necesarias para cubrir los costes',
      'Checklist apertura con 68 trámites + permisos municipales',
      'Equipamiento cocina móvil + ratios street food',
      'BONUS: Guía permisos por CCAA (€19)',
      'BONUS: Ratios de referencia de cocina móvil (€19)',
      'BONUS: Guía de Equivalencias para tu país (€15)',
    ],
    ctaLabel: 'SÍ, QUIERO EL PLAN — €29',
  },

  pricing: {
    priceOld: '€99',
    price: '€29',
    discountBadge: '-71%',
    heroNote: 'Precio especial de lanzamiento. Sube pronto',
    buyBoxNote: 'Precio especial de lanzamiento — 71 % de descuento',
    bonusTotalLabel: 'Valor total del pack completo',
    bonusSaveLine: '¡Ahorra €70 HOY!',
  },

  stickyLabel: 'PLAN FOOD TRUCK — €29',

  footerLinks: [
    { href: 'https://aichef.pro', label: 'aichef.pro' },
    { href: '/plan-negocio-bar-restaurante', label: 'Plan Bar-Restaurante' },
    { href: '/kit-tareas-food-truck', label: 'Kit Tareas Food Truck' },
    { href: '/pack-appcc', label: 'Pack APPCC' },
    { href: '/guia-churreria-chocolateria', label: 'Cómo Montar una Churrería-Chocolatería' },
    { href: 'mailto:info@aichef.pro', label: 'Contacto' },
  ],
  updateNote: apertura.updateNote,

  alreadyBought: {
    product: 'plan-negocio-food-truck',
    label: '¿Ya compraste el Plan de Negocio Food Truck? Vuelve a entrar al dashboard',
  },
};

export default data;
