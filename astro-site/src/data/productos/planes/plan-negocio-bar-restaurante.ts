// astro-site/src/data/productos/planes/plan-negocio-bar-restaurante.ts
// LÍNEA PLANES (sub-línea A "planes de negocio") — producto de REFERENCIA. Punto de partida de la SPA:
//   · src/pages/PlanNegocioBarRestaurante.tsx (Helmet: SEO + 3 JSON-LD, orden de secciones, footer, AlreadyBought)
//   · src/components/plan-negocio-bar-restaurante/*  (HeroSection, ContentGrid, WhySection, AuthorSection,
//     BonusSection, BuyBox, GuaranteeSection, FaqAccordion, CtaFinal, StickyBar)
//   · src/data/testimonials-plan-bar-restaurante.ts (8 testimonios)
//   · CompatibleAppsMarquee variant="tareas" (título/subtítulo constantes de línea, hardcodeados en el template)
// DINERO: stripeEnvKey = VITE_STRIPE_PAYMENT_LINK_PLAN_BAR_RESTAURANTE (resuelto en el wrapper .astro).
//
// Divergencias vs. constantes de línea (ver types.ts):
//   · cta.headingPre = 'Es Hora de Hacer Realidad tu ' (patrón de la sub-línea A).
//   · authorBadges se OMITE → cae en el default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'],
//     que es EXACTAMENTE el par de este producto.
//   · hero.titlePost se omite (Forma B: titlePre + gold + titleSubtitle en bloque).
//
import type { PlanNegocioData } from './types';
import { fichaApertura, edicionApertura, preguntaEdicion } from '../ficha-apertura.ts';

const apertura = fichaApertura('plan-negocio-bar-restaurante');
const faqs = [
  preguntaEdicion,
  {
    q: '¿Es un plan genérico o específico para bar-restaurante?',
    a: 'Trabaja con la combinación de barra y comedor. Puedes desglosar la cocina, la sala, el personal de cada turno y los gastos de adecuación del local.',
  },
  {
    q: '¿Puedo presentar este plan al banco o a inversores?',
    a: 'Puedes usar la previsión a tres años y el desglose de la inversión para explicar el proyecto. Completa el modelo con presupuestos actuales y pregunta a tu entidad qué justificantes necesita.',
  },
  {
    q: '¿Puedo modificar las cifras del Excel?',
    a: 'Modifica los importes en la hoja de supuestos y conserva las fórmulas. Comprueba cómo cambian la cuenta de resultados y la tesorería al variar los salarios o el alquiler.',
  },
  {
    q: '¿Qué trámites legales incluye el checklist de apertura?',
    a: '64 trámites organizados en 7 fases: constitución de la SL (notaría, registro mercantil, Hacienda), licencias municipales (actividad, terraza, música), obra y acondicionamiento (proyecto técnico, licencia de obra), RRHH (contratos, Seg. Social, PRL), marketing pre-apertura y primeros 90 días de operación.',
  },
  {
    q: '¿Cuál es la diferencia con planes de negocio gratuitos?',
    a: 'Dispones del plan en Word, un modelo de Excel con escenarios y una lista de apertura. Puedes relacionar las ventas previstas con los costes de cocina, personal y alquiler.',
  },
  {
    q: '¿Cómo funciona la garantía?',
    a: '30 días. Si el plan de negocio no cumple tus expectativas, te devolvemos el 100 % de tu dinero. Sin preguntas, sin complicaciones. Queremos que abras tu restaurante con total confianza.',
  },
  {
    q: '¿Sirve en México, Colombia, Argentina y el resto de Latinoamérica?',
    a: 'Sí. Su contenido parte del marco profesional de España, que aporta rigor, y se adapta con facilidad. Con «Plan de Negocio Bar-Restaurante» recibes la Guía de Equivalencias para tu país, con 20 países: vocabulario, impuestos, normas sanitarias, aspectos laborales, licencias y unidades. Por ejemplo, «tesorería» es «flujo de efectivo» en México y «flujo de caja» en Argentina; «camarero» es «mesero» en México y «mozo» en Argentina. Si prefieres que lo adaptemos a la normativa de tu país, también lo hacemos como servicio: escríbenos a info@aichef.pro.',
  },
];

const data: PlanNegocioData = {
  apertura,
  slug: 'plan-negocio-bar-restaurante',
  stripeEnvKey: 'VITE_STRIPE_PAYMENT_LINK_PLAN_BAR_RESTAURANTE',

  seo: {
    title: apertura.title,
    description: apertura.description,
    keywords:
      'plan de negocio bar-restaurante, plan financiero restaurante España, abrir restaurante, checklist apertura restaurante, inversión inicial restaurante, punto de equilibrio hostelería, AI Chef Pro',
    ogImage: 'https://aichef.pro/og-plan-negocio-bar-restaurante.jpg',
  },

  schema: {
    productName:
      'Plan de Negocio: Bar-Restaurante — Plan Financiero Excel, Inversión Inicial y Checklist Apertura',
    productDescription: `${edicionApertura} · ${apertura.description}`,
    price: '35.00',
    faqs,
    breadcrumbName: 'Plan de Negocio: Bar-Restaurante',
  },

  images: {
    // hero bg (6) — HeroSection.heroImages
    gallery: [
      '/lovable-uploads/ai-gallery/plan-bar-restaurante-hero.jpg',
      '/lovable-uploads/ai-gallery/plan-bar-restaurante-interior.jpg',
      '/lovable-uploads/ai-gallery/plan-bar-restaurante-cocina.jpg',
      '/lovable-uploads/ai-gallery/plan-bar-restaurante-plato.jpg',
      '/lovable-uploads/ai-gallery/plan-bar-restaurante-barra.jpg',
      '/lovable-uploads/ai-gallery/plan-bar-restaurante-equipo.jpg',
    ],
    // strip del ContentGrid (6) — DIFIERE del hero (termina en -terraza)
    gridGallery: [
      '/lovable-uploads/ai-gallery/plan-bar-restaurante-interior.jpg',
      '/lovable-uploads/ai-gallery/plan-bar-restaurante-cocina.jpg',
      '/lovable-uploads/ai-gallery/plan-bar-restaurante-plato.jpg',
      '/lovable-uploads/ai-gallery/plan-bar-restaurante-barra.jpg',
      '/lovable-uploads/ai-gallery/plan-bar-restaurante-equipo.jpg',
      '/lovable-uploads/ai-gallery/plan-bar-restaurante-terraza.jpg',
    ],
    whyBg: '/lovable-uploads/ai-gallery/plan-bar-restaurante-cocina.jpg',
    buyBoxBg: '/lovable-uploads/ai-gallery/plan-bar-restaurante-plato.jpg',
    ctaBg: '/lovable-uploads/ai-gallery/plan-bar-restaurante-hero.jpg',
  },

  hero: {
    badge: edicionApertura,
    titlePre: 'Plan de Negocio: ',
    titleGold: 'Bar-Restaurante',
    titleSubtitle: 'Plan Financiero Excel, Inversión Inicial y Checklist de Apertura',
    description: 'Comprueba cuántos cubiertos necesitas para pagar el alquiler y el equipo. Prueba distintos niveles de ocupación y revisa cómo cambia la caja del primer año.',
    checkItems: [
      'Plan financiero Excel: P&L previsional a 3 años con fórmulas',
      'Inversión inicial y fondo de maniobra por partidas',
      'Punto de equilibrio y análisis de viabilidad financiera',
      'Lista de apertura con 64 tareas',
      'Acceso inmediato + actualizaciones de por vida',
    ],
    ctaLabel: 'DESCARGAR PLAN DE NEGOCIO — €35',
  },

  grid: {
    subtitle:
      'Compara el volumen de ventas de la barra y el comedor con el gasto de personal, el alquiler y el coste de producto.',
    templates: [
      { icon: 'FileSpreadsheet', title: 'Plan Financiero Excel (9 hojas)', desc: 'Hoja de supuestos que manda sobre todo el libro, P&L previsional a 3 años, inversión inicial, punto de equilibrio, escenarios, personal, tesorería mensual, cuadro de amortización del préstamo e instrucciones. Las celdas verdes se editan; el resto se calcula.' },
      { icon: 'Coins', title: 'Inversión inicial por partidas', desc: 'Separa la adecuación, el equipamiento y la reserva para hacer frente a los primeros meses. Consulta el IVA de la inversión al calcular la necesidad de caja.' },
      { icon: 'TrendingUp', title: 'Punto de Equilibrio (Break-Even)', desc: 'Cuántos cubiertos al día necesitas para cubrir costes fijos, margen de contribución e interpretación de resultados con sensibilidad a ticket medio.' },
      { icon: 'BarChart3', title: 'Escenarios Financieros', desc: 'Tres escenarios — pesimista, realista y optimista — con diferentes ocupaciones y ticket medio para presentar a banco o inversores.' },
      { icon: 'Users', title: 'Coste de cocina y sala', desc: 'Modela el salario bruto de cada puesto y ajusta la cotización empresarial según el contrato.' },
      { icon: 'ShieldCheck', title: 'Checklist Apertura (7 fases)', desc: 'Constitución SL, licencias hostelería, obra y acondicionamiento, RRHH, marketing pre-apertura, obligaciones que hay que tener cerradas antes de abrir y primeros 90 días de operación.' },
      { icon: 'Globe', title: 'Análisis de mercado', desc: 'Empresas de restauración y puestos de comidas en España, precios de la competencia y gasto por cliente.' },
      { icon: 'FileText', title: 'Instrucciones y Ratios de Referencia', desc: 'Food cost 28-32 %, personal inferior a 35 %, alquiler inferior a 10 % y datos sectoriales para comparar con tu proyecto y detectar desviaciones.' },
      { icon: 'Banknote', title: 'Plan de Financiación', desc: 'Opciones reales: ICO, ENISA, préstamo bancario, inversores privados, business angels y subvenciones autonómicas con orden recomendado de gestión.' },
    ],
  },

  testimonials: {
    subtitle:
      'Emprendedores e inversores que usaron el plan de negocio para abrir su restaurante en España',
    items: [],
  },

  why: {
    subtitle:
      'Anticipa qué ocurre con la caja si la reforma se encarece o el comedor tarda en llenarse.',
    reasons: [
      { icon: 'FileSpreadsheet', title: 'Plan financiero en Excel', desc: 'Modifica el alquiler y el ticket medio en la hoja de supuestos para ver cómo cambian los resultados del negocio.' },
      { icon: 'BarChart3', title: 'Demanda de tu zona', desc: 'Contrasta los negocios del entorno con el número de clientes que necesitas en cada servicio.' },
      { icon: 'ShieldCheck', title: 'Lista de apertura', desc: 'Distribuye las 64 tareas entre la constitución, los permisos, la obra, las contrataciones, el lanzamiento y la puesta en marcha.' },
      { icon: 'Banknote', title: 'Solicitud de financiación', desc: 'Utiliza la previsión a tres años, el punto de equilibrio y los escenarios para explicar tu proyecto al banco.' },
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
    'CEO de AI Chef Pro y fundador de ChefBusiness Group. En cocina desde los 17 años y consultor gastronómico desde 2010. Ha asesorado a emprendedores, inversores y grupos de restauración en la apertura de bares-restaurantes en España, combinando experiencia operativa con análisis financiero profesional.',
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
        desc: 'Salarios de cocina y sala con pagas y cotizaciones desglosadas. Actualiza el convenio y los importes para cada puesto.',
        image: '/lovable-uploads/ai-gallery/plan-bar-restaurante-equipo.jpg',
      },
      {
        icon: 'BarChart3',
        label: 'BONUS 2',
        title: 'Análisis del mercado de restauración',
        value: '€19',
        desc: 'Contrasta los datos del INE con la competencia de tu entorno y el gasto medio que necesitas por comensal.',
        image: '/lovable-uploads/ai-gallery/plan-bar-restaurante-interior.jpg',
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
    headingGold: 'Bar-Restaurante',
    subtitle:
      'No dejes pasar esta oportunidad. Únete a emprendedores que ya abrieron su restaurante con un plan financiero profesional y un checklist de apertura completo.',
    items: [
      'Plan financiero Excel con P&L previsional a 3 años',
      'Inversión de ejemplo con fondo de maniobra',
      'Punto de equilibrio + 3 escenarios (pesimista/realista/optimista)',
      'Checklist apertura con 64 tareas en 7 fases',
      'Análisis de mercado y referencias de actividad del INE',
      'Plan de financiación: ICO, ENISA, banca, business angels',
      'BONUS: Cuadro Personal con Seg. Social (€19)',
      'BONUS: Análisis de mercado en España (€19)',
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

  stickyLabel: 'PLAN BAR-RESTAURANTE — €35',

  footerLinks: [
    { href: 'https://aichef.pro', label: 'aichef.pro' },
    { href: '/kit-plan-financiero', label: 'Kit Plan Financiero' },
    { href: '/guia-restaurante-casual', label: 'Guía Restaurante Casual' },
    { href: '/pack-appcc', label: 'Pack APPCC' },
    { href: '/plan-negocio-pizzeria', label: 'Plan de Negocio: Pizzería Napolitana' },
    { href: 'mailto:info@aichef.pro', label: 'Contacto' },
  ],
  updateNote: apertura.updateNote,

  alreadyBought: {
    product: 'plan-negocio-bar-restaurante',
    label: '¿Ya compraste el Plan de Negocio Bar-Restaurante? Vuelve a entrar al dashboard',
  },
};

export default data;
