// astro-site/src/data/productos/planes/plan-negocio-tapas-bar.ts
// LÍNEA PLANES (sub-línea A "planes de negocio"). Punto de partida de la SPA:
//   · src/pages/PlanNegocioTapasBar.tsx (Helmet: SEO + 3 JSON-LD, orden de secciones, footer, AlreadyBought)
//   · src/components/plan-negocio-tapas-bar/*  (HeroSection, ContentGrid, WhySection, AuthorSection,
//     BonusSection, BuyBox, GuaranteeSection, FaqAccordion, CtaFinal, StickyBar)
//   · src/data/testimonials-plan-tapas-bar.ts (8 testimonios)
//   · CompatibleAppsMarquee variant="tareas" (título/subtítulo constantes de línea, hardcodeados en el template)
// DINERO: stripeEnvKey = VITE_STRIPE_PAYMENT_LINK_PLAN_TAPAS_BAR (resuelto en el wrapper .astro).
//
// Divergencias vs. constantes de línea (ver types.ts):
//   · cta.headingPre = 'Es Hora de Hacer Realidad tu ' (patrón de la sub-línea A).
//   · authorBadges se OMITE → cae en el default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'],
//     que es EXACTAMENTE el par de este producto.
//   · hero.titlePost se omite (Forma B: titlePre + gold + titleSubtitle en bloque).
//
import type { PlanNegocioData } from './types';
import { fichaApertura, edicionApertura, preguntaEdicion } from '../ficha-apertura.ts';

const apertura = fichaApertura('plan-negocio-tapas-bar');
const faqs = [
  preguntaEdicion,
  {
    q: '¿Es un plan genérico o específico para tapas bar?',
    a: 'El ejemplo combina el servicio de barra con raciones y tapas de cocina. Incluye la inversión en equipo, los gastos de sala y la previsión de ventas por turno.',
  },
  {
    q: '¿Puedo presentar este plan al banco o a inversores?',
    a: 'Puedes usar la previsión a tres años y el desglose de la inversión para explicar el proyecto. Completa el modelo con presupuestos actuales y pregunta a tu entidad qué justificantes necesita.',
  },
  {
    q: '¿Puedo modificar las cifras del Excel?',
    a: 'Cambia los importes en la hoja de supuestos y mantén las fórmulas. Revisa las ventas, la plantilla y las partidas de inversión para adaptar el ejemplo a tu proyecto.',
  },
  {
    q: '¿Qué trámites legales incluye el checklist de apertura?',
    a: 'La lista organiza 73 tareas en seis fases. Consulta con el ayuntamiento los trámites del local y comprueba la potencia y la extracción que requiere la cocina.',
  },
  {
    q: '¿Cuál es la diferencia con planes de negocio gratuitos?',
    a: 'Puedes adaptar el plan de negocio en Word y trabajar en Excel el margen de las bebidas y las tapas, el personal de cada turno y la previsión mensual de caja.',
  },
  {
    q: '¿Cómo funciona la garantía?',
    a: '30 días. Si el plan de negocio no cumple tus expectativas, te devolvemos el 100 % de tu dinero. Sin preguntas, sin complicaciones. Queremos que abras tu tapas bar con total confianza.',
  },
  {
    q: '¿Sirve en México, Colombia, Argentina y el resto de Latinoamérica?',
    a: 'Sí. Su contenido parte del marco profesional de España, que aporta rigor, y se adapta con facilidad. Con «Plan de Negocio Tapas Bar» recibes la Guía de Equivalencias para tu país, con 20 países: vocabulario, impuestos, normas sanitarias, aspectos laborales, licencias y unidades. Por ejemplo, «ración» es «orden» en México y «porción» en Argentina; «tesorería» es «flujo de efectivo» en México y «flujo de caja» en Colombia. Si prefieres que lo adaptemos a la normativa de tu país, también lo hacemos como servicio: escríbenos a info@aichef.pro.',
  },
];

const data: PlanNegocioData = {
  apertura,
  slug: 'plan-negocio-tapas-bar',
  stripeEnvKey: 'VITE_STRIPE_PAYMENT_LINK_PLAN_TAPAS_BAR',

  seo: {
    title: apertura.title,
    description: apertura.description,
    keywords:
      'plan de negocio tapas bar, plan financiero gastrobar España, abrir tapas bar, checklist apertura tapas bar, licencias para bar de tapas, salida de humos restaurante, AI Chef Pro',
    ogImage: 'https://aichef.pro/og-plan-negocio-tapas-bar.jpg',
  },

  schema: {
    productName:
      'Plan de Negocio: Tapas Bar / Gastrobar — Plan Financiero Excel + DOCX + Checklist Apertura',
    productDescription: `${edicionApertura} · ${apertura.description}`,
    price: '35.00',
    faqs,
    breadcrumbName: 'Plan de Negocio: Tapas Bar / Gastrobar',
  },

  images: {
    // hero bg (6) — HeroSection.heroImages
    gallery: [
      '/lovable-uploads/ai-gallery/plan-tapas-bar-hero.jpg',
      '/lovable-uploads/ai-gallery/plan-tapas-bar-barra.jpg',
      '/lovable-uploads/ai-gallery/plan-tapas-bar-raciones.jpg',
      '/lovable-uploads/ai-gallery/plan-tapas-bar-cerveza.jpg',
      '/lovable-uploads/ai-gallery/plan-tapas-bar-cocina.jpg',
      '/lovable-uploads/ai-gallery/plan-tapas-bar-vermut.jpg',
    ],
    // strip del ContentGrid (6) — DIFIERE del hero (termina en -terraza, sin -hero)
    gridGallery: [
      '/lovable-uploads/ai-gallery/plan-tapas-bar-barra.jpg',
      '/lovable-uploads/ai-gallery/plan-tapas-bar-raciones.jpg',
      '/lovable-uploads/ai-gallery/plan-tapas-bar-terraza.jpg',
      '/lovable-uploads/ai-gallery/plan-tapas-bar-cerveza.jpg',
      '/lovable-uploads/ai-gallery/plan-tapas-bar-cocina.jpg',
      '/lovable-uploads/ai-gallery/plan-tapas-bar-vermut.jpg',
    ],
    whyBg: '/lovable-uploads/ai-gallery/plan-tapas-bar-cocina.jpg',
    buyBoxBg: '/lovable-uploads/ai-gallery/plan-tapas-bar-raciones.jpg',
    ctaBg: '/lovable-uploads/ai-gallery/plan-tapas-bar-hero.jpg',
  },

  hero: {
    badge: edicionApertura,
    titlePre: 'Plan de Negocio: ',
    titleGold: 'Tapas Bar / Gastrobar',
    titleSubtitle: 'Plan Financiero Excel + Documento DOCX + Checklist Apertura',
    description: 'Calcula cuánto deja una ronda con tapas y cuántos clientes necesitas en cada turno. Compara la venta de bebida con el coste de cocina y la plantilla de sala.',
    checkItems: [
      'Plan de negocio DOCX completo: 10 secciones profesionales',
      'Plan financiero Excel: P&L previsional a 3 años con fórmulas',
      'Inversión inicial y fondo de maniobra por partidas',
      'Lista de apertura con 73 tareas',
      'Acceso inmediato + actualizaciones de por vida',
    ],
    ctaLabel: 'DESCARGAR PLAN DE NEGOCIO — €35',
  },

  grid: {
    subtitle:
      'Estudia las ventas por turno, el margen de la carta y el coste de mantener abierta la cocina.',
    templates: [
      { icon: 'FileText', title: 'Plan de Negocio DOCX (10 secciones)', desc: 'Resumen ejecutivo, concepto, análisis de mercado, DAFO, marketing, operaciones, RRHH, financiero, legal y conclusiones. Listo para banco o inversores.' },
      { icon: 'FileSpreadsheet', title: 'Plan financiero en Excel de 9 hojas', desc: 'Cambia las hipótesis de partida y revisa cómo afectan a la inversión, las ventas, la cuenta de resultados a tres años, el personal, la tesorería y la financiación.' },
      { icon: 'TrendingUp', title: 'Punto de equilibrio', desc: 'El ejemplo parte de un ticket medio de 18 € sin IVA. Comprueba cómo cambian las ventas necesarias si suben el alquiler o los costes variables.' },
      { icon: 'BarChart3', title: 'Escenarios Financieros', desc: 'Tres escenarios — pesimista, realista y optimista — con diferentes volúmenes y ticket medio. Útil para presentar a banco e inversores.' },
      { icon: 'Users', title: 'Coste de personal', desc: 'Siete puestos de ejemplo, con salarios, jornadas y horas de servicio. Ajusta los complementos y las cotizaciones a cada contrato.' },
      { icon: 'ShieldCheck', title: 'Lista de apertura en 6 fases', desc: 'Revisa la potencia de cocina, la extracción, el equipamiento, los permisos, las contrataciones y los primeros 90 días.' },
      { icon: 'Wrench', title: 'Equipamiento Específico Tapas Bar', desc: 'Plancha, freidora, grifos de cerveza, vitrina de tapas, salamandra, expositor de raciones y vinoteca, con marcas de referencia y precios orientativos.' },
      { icon: 'ListChecks', title: 'Ratios de Referencia Tapas Bar', desc: 'Food cost tapas 28-32 %, márgenes bebidas 22-28 %, margen bruto >68 %, ticket medio 15-22 EUR y rotación por turno.' },
      { icon: 'Banknote', title: 'Plan de Financiación', desc: 'ICO, ENISA, préstamo bancario, inversores privados, business angels y subvenciones autonómicas con orden recomendado de gestión.' },
    ],
  },

  testimonials: {
    subtitle:
      'Propietarios e inversores que abrieron su tapas bar o gastrobar con un plan financiero profesional',
    items: [],
  },

  why: {
    subtitle:
      'Prueba qué pasa si baja la venta de bebidas o necesitas reforzar el turno de noche.',
    reasons: [
      { icon: 'FileText', title: 'Plan DOCX + Excel Profesional', desc: 'Documento Word de 10 secciones con resumen ejecutivo, DAFO, análisis de mercado y plan financiero. Excel con fórmulas activas que recalculan al cambiar cifras.' },
      { icon: 'BarChart3', title: 'Ventas por turno', desc: 'Compara la rotación de mediodía y noche con el ticket medio y la contribución de tapas y bebidas.' },
      { icon: 'ShieldCheck', title: 'Local y permisos', desc: 'Consulta con el ayuntamiento los requisitos de extracción y potencia para el equipo que quieres instalar antes de contratar la obra.' },
      { icon: 'Banknote', title: 'Listo para Banco e Inversores', desc: 'P&L 3 años, punto de equilibrio, 3 escenarios y plan de financiación con ICO, ENISA, banca y business angels. Pago único, sin suscripciones.' },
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
    'CEO de AI Chef Pro y fundador de ChefBusiness Group. En cocina desde los 17 años y consultor gastronómico desde 2010. Ha asesorado a propietarios de tapas bars y gastrobars en España, combinando experiencia operativa con análisis financiero profesional para garantizar viabilidad y rentabilidad desde el día uno.',
  // authorBadges omitido → default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'] (= el de este producto)

  bonus: {
    subtitle:
      'Además del plan financiero y el checklist de apertura, accedes a estos recursos extra — valorados en €53',
    items: [
      {
        icon: 'Users',
        label: 'BONUS 1',
        title: 'Cuadro de Personal con Seg. Social',
        value: '€19',
        desc: 'Presupuesta el coste de cada puesto a partir de su jornada, salario de convenio, complementos y cotizaciones empresariales.',
        image: '/lovable-uploads/ai-gallery/plan-tapas-bar-cocina.jpg',
      },
      {
        icon: 'ListChecks',
        label: 'BONUS 2',
        title: 'Ratios de referencia para bar de tapas',
        value: '€19',
        desc: 'Revisa los supuestos de coste de tapas y bebidas, ticket medio y ocupación por turno.',
        image: '/lovable-uploads/ai-gallery/plan-tapas-bar-vermut.jpg',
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
    ctaLabel: 'SÍ, QUIERO EL PLAN — €35',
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
    headingGold: 'Tapas Bar',
    subtitle:
      'No dejes pasar esta oportunidad. Únete a propietarios que ya abrieron su tapas bar o gastrobar con un plan financiero profesional y un checklist de apertura completo.',
    items: [
      'Plan de negocio DOCX completo (10 secciones)',
      'Plan financiero Excel con P&L previsional 3 años',
      'Inversión inicial y fondo de maniobra por partidas',
      'Punto de equilibrio + 3 escenarios financieros + tesorería mes a mes y cuadro de amortización del préstamo',
      'Checklist apertura con 73 tareas en 6 fases',
      'Equipamiento específico tapas bar + ratios sectoriales',
      'BONUS: Cuadro Personal con Seg. Social (€19)',
      'BONUS: Ratios de referencia para bar de tapas (€19)',
      'BONUS: Guía de Equivalencias para tu país (€15)',
    ],
    ctaLabel: 'SÍ, QUIERO EL PLAN — €35',
  },

  pricing: {
    priceOld: '€120',
    price: '€35',
    discountBadge: '-71%',
    heroNote: 'Precio especial de lanzamiento. Sube pronto',
    buyBoxNote: 'Precio especial de lanzamiento — 71 % de descuento',
    bonusTotalLabel: 'Valor total del pack completo',
    bonusSaveLine: '¡Ahorra €85 HOY!',
  },

  stickyLabel: 'PLAN TAPAS BAR — €35',

  footerLinks: [
    { href: 'https://aichef.pro', label: 'aichef.pro' },
    { href: '/plan-negocio-bar-restaurante', label: 'Plan Bar-Restaurante' },
    { href: '/kit-tareas-tapas-bar', label: 'Kit Tareas Tapas Bar' },
    { href: '/pack-appcc', label: 'Pack APPCC' },
    { href: 'mailto:info@aichef.pro', label: 'Contacto' },
  ],
  updateNote: apertura.updateNote,

  alreadyBought: {
    product: 'plan-negocio-tapas-bar',
    label: '¿Ya compraste el Plan de Negocio Tapas Bar? Vuelve a entrar al dashboard',
  },
};

export default data;
