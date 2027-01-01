// astro-site/src/data/productos/planes/plan-negocio-panaderia.ts
// LÍNEA PLANES (sub-línea A "planes de negocio") — Punto de partida de la SPA:
//   · src/pages/PlanNegocioPanaderia.tsx (Helmet: SEO + 3 JSON-LD, orden de secciones, footer, AlreadyBought)
//   · src/components/plan-negocio-panaderia/*  (HeroSection, ContentGrid, WhySection, AuthorSection,
//     BonusSection, BuyBox, GuaranteeSection, FaqAccordion, CtaFinal, StickyBar)
//   · src/data/testimonials-plan-panaderia.ts (8 testimonios)
//   · CompatibleAppsMarquee variant="tareas" (título/subtítulo constantes de línea, hardcodeados en el template)
// DINERO: stripeEnvKey = VITE_STRIPE_PAYMENT_LINK_PLAN_PANADERIA (resuelto en el wrapper .astro).
//
// Divergencias vs. constantes de línea (ver types.ts):
//   · cta.headingPre = 'Es Hora de Hacer Realidad tu ' (patrón de la sub-línea A).
//   · authorBadges se OMITE → cae en el default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'],
//     que es EXACTAMENTE el par de este producto.
//   · hero.titlePost se omite (Forma B: titlePre + gold + titleSubtitle en bloque).
//   · images.gridGallery DIFIERE del hero (swap: sale -hero, entra -tienda; distinto orden).
//
import type { PlanNegocioData } from './types';
import { fichaApertura, edicionApertura, preguntaEdicion } from '../ficha-apertura.ts';

const apertura = fichaApertura('plan-negocio-panaderia');
const faqs = [
  preguntaEdicion,
  {
    q: '¿Es un plan genérico o específico para panadería?',
    a: 'Sí, incluye horno, amasadora y cámara de fermentación, planificación de la madrugada y un cálculo de ventas diarias que distingue pan, bollería y bebidas.',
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
    a: 'La lista de 66 tareas cubre el local, la maquinaria, el personal y el lanzamiento. Antes de firmar, confirma con el ayuntamiento y la autoridad sanitaria los requisitos del obrador según los canales de venta.',
  },
  {
    q: '¿Cuál es la diferencia con planes de negocio gratuitos?',
    a: 'El modelo incorpora el coste por línea de producto, la merma y los turnos de madrugada. Puedes simular el efecto de una campaña de Navidad o una caída de ventas.',
  },
  {
    q: '¿Cómo funciona la garantía?',
    a: '30 días. Si el plan de negocio no cumple tus expectativas, te devolvemos el 100 % de tu dinero. Sin preguntas, sin complicaciones. Queremos que abras tu panadería con total confianza.',
  },
  {
    q: '¿Sirve en México, Colombia, Argentina y el resto de Latinoamérica?',
    a: 'Sí. Su contenido parte del marco profesional de España, que aporta rigor, y se adapta con facilidad. Con «Plan de Negocio Panadería» recibes la Guía de Equivalencias para tu país, con 20 países: vocabulario, impuestos, normas sanitarias, aspectos laborales, licencias y unidades. Por ejemplo, «bollería» es «pan dulce» en México y «facturas» en Argentina; «tesorería» es «flujo de efectivo» en México y «flujo de caja» en Colombia. Si prefieres que lo adaptemos a la normativa de tu país, también lo hacemos como servicio: escríbenos a info@aichef.pro.',
  },
];

const data: PlanNegocioData = {
  apertura,
  slug: 'plan-negocio-panaderia',
  stripeEnvKey: 'VITE_STRIPE_PAYMENT_LINK_PLAN_PANADERIA',

  seo: {
    title: apertura.title,
    description: apertura.description,
    keywords:
      'plan de negocio panadería, plan financiero obrador artesanal, abrir panadería España, registro sanitario de obrador, horno pisos rotativo, masa madre, AI Chef Pro',
    ogImage: 'https://aichef.pro/og-plan-negocio-panaderia.jpg',
  },

  schema: {
    productName:
      'Plan de Negocio: Panadería / Obrador — Plan Financiero Excel, Inversión Inicial y Checklist Apertura',
    productDescription: `${edicionApertura} · ${apertura.description}`,
    price: '35.00',
    faqs,
    breadcrumbName: 'Plan de Negocio: Panadería / Obrador',
  },

  images: {
    // hero bg (6) — HeroSection.heroImages
    gallery: [
      '/lovable-uploads/ai-gallery/plan-panaderia-hero.jpg',
      '/lovable-uploads/ai-gallery/plan-panaderia-horno.jpg',
      '/lovable-uploads/ai-gallery/plan-panaderia-pan.jpg',
      '/lovable-uploads/ai-gallery/plan-panaderia-obrador.jpg',
      '/lovable-uploads/ai-gallery/plan-panaderia-bolleria.jpg',
      '/lovable-uploads/ai-gallery/plan-panaderia-masa.jpg',
    ],
    // strip del ContentGrid (6) — DIFIERE del hero (sale -hero, entra -tienda)
    gridGallery: [
      '/lovable-uploads/ai-gallery/plan-panaderia-horno.jpg',
      '/lovable-uploads/ai-gallery/plan-panaderia-obrador.jpg',
      '/lovable-uploads/ai-gallery/plan-panaderia-pan.jpg',
      '/lovable-uploads/ai-gallery/plan-panaderia-bolleria.jpg',
      '/lovable-uploads/ai-gallery/plan-panaderia-masa.jpg',
      '/lovable-uploads/ai-gallery/plan-panaderia-tienda.jpg',
    ],
    whyBg: '/lovable-uploads/ai-gallery/plan-panaderia-obrador.jpg',
    buyBoxBg: '/lovable-uploads/ai-gallery/plan-panaderia-bolleria.jpg',
    ctaBg: '/lovable-uploads/ai-gallery/plan-panaderia-hero.jpg',
  },

  hero: {
    badge: edicionApertura,
    titlePre: 'Plan de Negocio: ',
    titleGold: 'Panadería / Obrador',
    titleSubtitle: 'Plan Financiero Excel, Inversión Inicial y Checklist de Apertura',
    description: 'Calcula cuánto pan y bollería necesitas vender para cubrir el horno, las materias primas y los turnos de madrugada. Prueba el impacto de una mayor merma.',
    checkItems: [
      'Plan financiero Excel de 9 hojas: P&L 3 años, tesorería mensual y financiación',
      'Inversión inicial y fondo de maniobra por partidas',
      'Ventas diarias necesarias para cubrir los costes',
      'Checklist de apertura: 66 tareas en 6 fases, con el registro sanitario autonómico',
      'Plan de negocio en Word: 10 secciones listas para presentar',
      'Acceso inmediato + actualizaciones de por vida',
    ],
    ctaLabel: 'DESCARGAR PLAN DE NEGOCIO — €35',
  },

  grid: {
    subtitle:
      'Compara el coste de cada hornada y las horas de trabajo con lo que vendes en tienda y a otros establecimientos.',
    templates: [
      { icon: 'FileSpreadsheet', title: 'Plan financiero en Excel de 9 hojas', desc: 'Cambia las hipótesis de partida y revisa cómo afectan a la inversión, las ventas, la cuenta de resultados a tres años, el personal, la tesorería y la financiación.' },
      { icon: 'Coins', title: 'Inversión inicial por partidas', desc: 'Separa la adecuación, el equipamiento y la reserva para hacer frente a los primeros meses. Consulta el IVA de la inversión al calcular la necesidad de caja.' },
      { icon: 'TrendingUp', title: 'Punto de equilibrio', desc: 'Observa cómo cambia el volumen de ventas necesario si suben los costes o baja el gasto medio por compra.' },
      { icon: 'BarChart3', title: 'Escenarios Financieros', desc: 'Tres escenarios — pesimista, realista y optimista — con diferentes volúmenes de producción y mix barra/bollería/cafetería para presentar a banco e inversores.' },
      { icon: 'Users', title: 'Turnos y coste laboral', desc: 'Revisa salarios, complementos de madrugada y cotizaciones para los seis puestos del ejemplo. Compara las horas contratadas con las que necesita el obrador.' },
      { icon: 'ShieldCheck', title: 'Lista de apertura en 6 fases', desc: 'Constitución, local, registro sanitario, proyecto técnico, equipamiento, turnos y lanzamiento del obrador.' },
      { icon: 'Wrench', title: 'Equipamiento Específico Panadería', desc: 'Horno de pisos o rotativo, amasadora espiral 25-50 kg, divisora y boleadora, cámara de fermentación controlada, laminadora y vitrina expositor, cada uno con su importe orientativo en la hoja de inversión.' },
      { icon: 'ListChecks', title: 'Ratios de Referencia Panadería', desc: 'Coste de mercancía 25-30 % en pan y 32-38 % en bollería, personal 35-42 %, alquiler 10-14 %, merma de pan 5-10 % y margen bruto objetivo por encima del 62 %. Los mismos rangos contra los que el libro se audita a sí mismo.' },
      { icon: 'Banknote', title: 'Plan de Financiación', desc: 'Hoja «Financiación» con origen de fondos —recursos propios, préstamo bancario, línea ICO, ENISA, business angels y subvenciones autonómicas—, comprobación de que lo aportado cubre lo que hace falta, cuadro de amortización francés con carencia y DSCR año a año.' },
    ],
  },

  testimonials: {
    subtitle:
      'Maestros panaderos, propietarios de obrador artesanal e inversores que abrieron su panadería con un plan financiero profesional',
    items: [],
  },

  why: {
    subtitle:
      'Calcula cuánto te cuesta el pan que queda sin vender y cuánto cambia el margen al ajustar la producción.',
    reasons: [
      { icon: 'Wheat', title: 'Equipo de obrador', desc: 'Presupuesta el horno, la amasadora y la cámara de fermentación en función del volumen de producción.' },
      { icon: 'BarChart3', title: 'Ejemplo de tienda', desc: 'El modelo toma como referencia un ticket de 5,50 € sin IVA. Ajusta el peso de pan, bollería y bebidas para probar otros escenarios.' },
      { icon: 'ShieldCheck', title: 'Requisitos de apertura', desc: 'Consulta el registro sanitario que corresponda a tu actividad, especialmente si vas a servir a terceros. Comprueba con el municipio las condiciones técnicas del local.' },
      { icon: 'Banknote', title: 'Listo para Banco e Inversores', desc: 'P&L 3 años, punto de equilibrio, 3 escenarios y plan de financiación con ICO, ENISA, leasing de horno y subvenciones autonómicas. Pago único, sin suscripciones.' },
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
    'CEO de AI Chef Pro y fundador de ChefBusiness Group. En cocina desde los 17 años y consultor gastronómico desde 2010. Ha asesorado a maestros panaderos, propietarios de obrador artesanal y cadenas de panaderías en España, combinando experiencia operativa con análisis financiero profesional para garantizar la viabilidad y rentabilidad del negocio panadero.',
  // authorBadges omitido → default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'] (= el de este producto)

  bonus: {
    subtitle:
      'Además del plan financiero y el checklist de apertura, accedes a estos recursos extra — valorados en €53',
    items: [
      {
        icon: 'Users',
        label: 'BONUS 1',
        title: 'Cuadro de Personal Panadero con Cobertura de Horas',
        value: '€19',
        desc: 'Calcula el coste de los turnos y los refuerzos de fin de semana. Comprueba jornada, salario de convenio y complementos de cada puesto.',
        image: '/lovable-uploads/ai-gallery/plan-panaderia-obrador.jpg',
      },
      {
        icon: 'ListChecks',
        label: 'BONUS 2',
        title: 'Ratios de referencia para panadería',
        value: '€19',
        desc: 'Rangos de referencia del sector: coste de mercancía 25-30 % en pan y 32-38 % en bollería, personal 35-42 %, alquiler 10-14 %, merma de pan 5-10 %, margen bruto objetivo >62 %, producción diaria 80-200 kg y ticket medio de 3-6 €.',
        image: '/lovable-uploads/ai-gallery/plan-panaderia-pan.jpg',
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
    headingGold: 'Panadería',
    subtitle:
      'No dejes pasar esta oportunidad. Únete a maestros panaderos y emprendedores que ya abrieron su panadería u obrador artesanal con un plan financiero profesional.',
    items: [
      'Plan financiero Excel de 9 hojas: P&L 3 años, tesorería y financiación',
      'Inversión inicial y fondo de maniobra por partidas',
      'Ventas diarias necesarias para cubrir los costes',
      '3 escenarios financieros (pesimista/realista/optimista)',
      'Checklist de apertura con 66 tareas, incluida la revisión del registro sanitario autonómico',
      'Equipamiento específico panadería + ratios sectoriales',
      'Plan de negocio en Word con 10 secciones listas para presentar',
      'BONUS: Cuadro de Personal Panadero con cobertura de horas (€19)',
      'BONUS: Ratios de referencia para panadería (€19)',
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

  stickyLabel: 'PLAN PANADERÍA — €35',

  footerLinks: [
    { href: 'https://aichef.pro', label: 'aichef.pro' },
    { href: '/plan-negocio-bar-restaurante', label: 'Plan Bar-Restaurante' },
    { href: '/kit-tareas-panaderia', label: 'Kit Tareas Panadería' },
    { href: '/plan-negocio-heladeria', label: 'Plan de Negocio Heladería' },
    { href: '/pack-appcc', label: 'Pack APPCC' },
    { href: 'mailto:info@aichef.pro', label: 'Contacto' },
  ],
  updateNote: apertura.updateNote,

  alreadyBought: {
    product: 'plan-negocio-panaderia',
    label: '¿Ya compraste el Plan de Negocio Panadería? Vuelve a entrar al dashboard',
  },
};

export default data;
