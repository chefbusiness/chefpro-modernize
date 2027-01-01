// astro-site/src/data/productos/planes/plan-negocio-cafeteria.ts
// LÍNEA PLANES (sub-línea A "planes de negocio") — copy VERBATIM de la SPA:
//   · src/pages/PlanNegocioCafeteria.tsx (Helmet: SEO + 3 JSON-LD, orden de secciones, footer, AlreadyBought)
//   · src/components/plan-negocio-cafeteria/*  (HeroSection, ContentGrid, WhySection, AuthorSection,
//     BonusSection, BuyBox, GuaranteeSection, FaqAccordion, CtaFinal, StickyBar)
//   · src/data/testimonials-plan-cafeteria.ts (8 testimonios)
//   · CompatibleAppsMarquee variant="tareas" (título/subtítulo constantes de línea, hardcodeados en el template)
// DINERO: stripeEnvKey = VITE_STRIPE_PAYMENT_LINK_PLAN_CAFETERIA (resuelto en el wrapper .astro).
//
// Divergencias vs. constantes de línea (ver types.ts):
//   · cta.headingPre = 'Es Hora de Hacer Realidad tu ' (patrón de la sub-línea A).
//   · authorBadges se OMITE → cae en el default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'],
//     que es EXACTAMENTE el par de este producto.
//   · hero.titlePost se omite (Forma B: titlePre + gold + titleSubtitle en bloque).
//   · images.gridGallery se OMITE: el set de 6 imágenes del ContentGrid de la SPA es IDÉNTICO
//     al hero salvo el orden (interior/latte/brunch/barra/bolleria/terraza vs hero
//     hero/latte/brunch/barra/bolleria/interior) — NO es un set nuevo, reutiliza las mismas 7
//     imágenes cafetería con una imagen (terraza) que el hero no usa. Como el template cae en
//     `gallery` si se omite gridGallery, y la SPA SÍ tiene un orden distinto en ContentGrid,
//     se declara explícitamente para paridad byte a byte (ver bloque `images` abajo).
//
import type { PlanNegocioData } from './types';
import { fichaApertura, edicionApertura, preguntaEdicion } from '../ficha-apertura.ts';

const apertura = fichaApertura('plan-negocio-cafeteria');
const faqs = [
  preguntaEdicion,
  {
    q: '¿Es un plan genérico o específico para cafetería?',
    a: 'El plan contempla la barra de café, la vitrina, la venta de bollería y el servicio de brunch. Prueba cómo cambia el margen con el volumen de cada franja.',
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
    a: 'Las 75 tareas cubren la puesta en marcha, los permisos, el equipamiento, las contrataciones, el lanzamiento y los primeros 90 días. Confirma con tu municipio y tu comunidad qué requisitos se aplican al local y a la oferta de comida.',
  },
  {
    q: '¿Cuál es la diferencia con planes de negocio gratuitos?',
    a: 'El plan combina la previsión de clientes y ticket medio con el coste de personal, la inversión en equipamiento y un calendario de apertura.',
  },
  {
    q: '¿Cómo funciona la garantía?',
    a: '30 días. Si el plan de negocio no cumple tus expectativas, te devolvemos el 100 % de tu dinero. Sin preguntas, sin complicaciones. Queremos que abras tu cafetería con total confianza.',
  },
  {
    q: '¿Sirve en México, Colombia, Argentina y el resto de Latinoamérica?',
    a: 'Sí. Su contenido parte del marco profesional de España, que aporta rigor, y se adapta con facilidad. Con «Plan de Negocio Cafetería» recibes la Guía de Equivalencias para tu país, con 20 países: vocabulario, impuestos, normas sanitarias, aspectos laborales, licencias y unidades. Por ejemplo, «bollería» es «pan dulce» en México y «facturas» en Argentina; «tesorería» es «flujo de efectivo» en México y «flujo de caja» en Colombia. Si prefieres que lo adaptemos a la normativa de tu país, también lo hacemos como servicio: escríbenos a info@aichef.pro.',
  },
];

const data: PlanNegocioData = {
  apertura,
  slug: 'plan-negocio-cafeteria',
  stripeEnvKey: 'VITE_STRIPE_PAYMENT_LINK_PLAN_CAFETERIA',

  seo: {
    title: apertura.title,
    description: apertura.description,
    keywords:
      'plan de negocio cafetería, plan financiero brunch España, abrir cafetería, checklist apertura cafetería, licencias de cafetería, máquina espresso profesional, AI Chef Pro',
    ogImage: 'https://aichef.pro/og-plan-negocio-cafeteria.jpg',
  },

  schema: {
    productName:
      'Plan de Negocio: Cafetería / Brunch — Plan Financiero Excel, Inversión Inicial y Checklist Apertura',
    productDescription: `${edicionApertura} · ${apertura.description}`,
    price: '29.00',
    faqs,
    breadcrumbName: 'Plan de Negocio: Cafetería / Brunch',
  },

  images: {
    // hero bg (6) — HeroSection.heroImages
    gallery: [
      '/lovable-uploads/ai-gallery/plan-cafeteria-hero.jpg',
      '/lovable-uploads/ai-gallery/plan-cafeteria-latte.jpg',
      '/lovable-uploads/ai-gallery/plan-cafeteria-brunch.jpg',
      '/lovable-uploads/ai-gallery/plan-cafeteria-barra.jpg',
      '/lovable-uploads/ai-gallery/plan-cafeteria-bolleria.jpg',
      '/lovable-uploads/ai-gallery/plan-cafeteria-interior.jpg',
    ],
    // strip del ContentGrid (6) — DIFIERE del hero (termina en -terraza en vez de -interior)
    gridGallery: [
      '/lovable-uploads/ai-gallery/plan-cafeteria-interior.jpg',
      '/lovable-uploads/ai-gallery/plan-cafeteria-latte.jpg',
      '/lovable-uploads/ai-gallery/plan-cafeteria-brunch.jpg',
      '/lovable-uploads/ai-gallery/plan-cafeteria-barra.jpg',
      '/lovable-uploads/ai-gallery/plan-cafeteria-bolleria.jpg',
      '/lovable-uploads/ai-gallery/plan-cafeteria-terraza.jpg',
    ],
    whyBg: '/lovable-uploads/ai-gallery/plan-cafeteria-barra.jpg',
    buyBoxBg: '/lovable-uploads/ai-gallery/plan-cafeteria-brunch.jpg',
    ctaBg: '/lovable-uploads/ai-gallery/plan-cafeteria-hero.jpg',
  },

  hero: {
    badge: edicionApertura,
    titlePre: 'Plan de Negocio: ',
    titleGold: 'Cafetería / Brunch',
    titleSubtitle: 'Plan Financiero Excel, Inversión Inicial y Checklist de Apertura',
    description: 'Calcula cuántos desayunos y servicios de brunch necesitas para cubrir gastos. Ajusta el ticket medio y comprueba si la terraza o un turno extra compensan.',
    checkItems: [
      'Plan financiero Excel: P&L previsional a 3 años con fórmulas',
      'Inversión inicial y fondo de maniobra por partidas',
      'Ventas diarias necesarias para cubrir los costes',
      'Lista de apertura con 75 tareas',
      'Acceso inmediato + actualizaciones de por vida',
    ],
    ctaLabel: 'DESCARGAR PLAN DE NEGOCIO — €29',
  },

  grid: {
    subtitle:
      'Planifica las compras y los turnos según la demanda de desayunos, comidas y meriendas.',
    templates: [
      { icon: 'FileSpreadsheet', title: 'Plan financiero en Excel de 9 hojas', desc: 'Cambia las hipótesis de partida y revisa cómo afectan a la inversión, las ventas, la cuenta de resultados a tres años, el personal, la tesorería y la financiación.' },
      { icon: 'Coins', title: 'Inversión inicial por partidas', desc: 'Separa la adecuación, el equipamiento y la reserva para hacer frente a los primeros meses. Consulta el IVA de la inversión al calcular la necesidad de caja.' },
      { icon: 'TrendingUp', title: 'Punto de equilibrio', desc: 'Observa cómo cambia el volumen de ventas necesario si suben los costes o baja el gasto medio por compra.' },
      { icon: 'BarChart3', title: 'Escenarios Financieros', desc: 'Tres escenarios — pesimista, realista y optimista — con diferentes volúmenes de clientes y ticket medio. Útil para presentar a banco e inversores.' },
      { icon: 'Users', title: 'Coste de personal', desc: 'Compara las horas contratadas y las de servicio de los seis puestos. Introduce el salario de convenio y comprueba el mínimo anual según la jornada.' },
      { icon: 'ShieldCheck', title: 'Lista de apertura en 6 fases', desc: 'Revisa el local, los permisos municipales y sanitarios, la terraza, el equipo y las primeras semanas de servicio.' },
      { icon: 'Wrench', title: 'Equipamiento Específico Cafetería', desc: 'Máquina espresso 2 grupos, molinillo profesional, horno de convección, vitrina refrigerada para bollería y mobiliario, con marcas de referencia y precios.' },
      { icon: 'ListChecks', title: 'Ratios de Referencia Cafetería', desc: 'Food cost café 25-30 %, ticket medio €8-12, margen bruto >65 %, rotación por franja horaria (mañana / mediodía / tarde) y datos del sector.' },
      { icon: 'Banknote', title: 'Plan de Financiación', desc: 'Opciones reales: ICO, ENISA, préstamo bancario, inversores privados, business angels y subvenciones autonómicas con orden recomendado de gestión.' },
    ],
  },

  testimonials: {
    subtitle:
      'Propietarios e inversores que abrieron su cafetería o brunch con un plan financiero profesional',
    items: [],
  },

  why: {
    subtitle:
      'Compara cuánto debes vender por la mañana y por la tarde para sostener el alquiler y los turnos de barra.',
    reasons: [
      { icon: 'Coffee', title: 'Equipamiento para cafetería', desc: 'Estima el gasto en máquina de café, molinillo y vitrina según el servicio y la rotación de cada franja horaria.' },
      { icon: 'BarChart3', title: 'Ejemplo de cafetería', desc: 'El modelo usa un ticket medio de 9,80 € sin IVA. Cambia las ventas o la plantilla para recalcular el punto de equilibrio.' },
      { icon: 'ShieldCheck', title: 'Permisos y apertura', desc: 'Antes de alquilar, confirma con el ayuntamiento si puedes instalar cocina, extracción o terraza y qué trámites corresponden al local.' },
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
    'CEO de AI Chef Pro y fundador de ChefBusiness Group. En cocina desde los 17 años y consultor gastronómico desde 2010. Ha asesorado a propietarios de cafeterías, brunch y coffee shops en España, combinando experiencia operativa con análisis financiero profesional para garantizar viabilidad y rentabilidad desde el primer día.',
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
        desc: 'Calcula el coste de baristas, sala y refuerzos. Actualiza salarios, jornada y cotizaciones para comparar el coste de cada turno.',
        image: '/lovable-uploads/ai-gallery/plan-cafeteria-barra.jpg',
      },
      {
        icon: 'ListChecks',
        label: 'BONUS 2',
        title: 'Ratios de referencia para cafetería',
        value: '€19',
        desc: 'Coste de café y bollería, margen, ticket medio y rotación en el desayuno, a mediodía y por la tarde.',
        image: '/lovable-uploads/ai-gallery/plan-cafeteria-latte.jpg',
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
    headingGold: 'Cafetería',
    subtitle:
      'No dejes pasar esta oportunidad. Únete a propietarios que ya abrieron su cafetería o brunch con un plan financiero profesional y un checklist de apertura completo.',
    items: [
      'Plan financiero Excel con P&L previsional 3 años',
      'Inversión inicial y fondo de maniobra por partidas',
      'Ventas diarias necesarias para cubrir los costes',
      '3 escenarios financieros (pesimista/realista/optimista)',
      'Checklist apertura con 75 tareas en 6 fases',
      'Equipamiento específico cafetería + ratios sectoriales',
      'BONUS: Cuadro Personal con Seg. Social (€19)',
      'BONUS: Ratios de referencia para cafetería (€19)',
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

  stickyLabel: 'PLAN CAFETERÍA — €29',

  footerLinks: [
    { href: 'https://aichef.pro', label: 'aichef.pro' },
    { href: '/plan-negocio-bar-restaurante', label: 'Plan Bar-Restaurante' },
    { href: '/kit-tareas-cafeteria', label: 'Kit Tareas Cafetería' },
    { href: '/plan-negocio-heladeria', label: 'Plan de Negocio Heladería' },
    { href: '/plan-negocio-cafeteria-movil-eventos', label: 'Plan de Negocio: Cafetería Móvil para Eventos' },
    { href: '/pack-appcc', label: 'Pack APPCC' },
    { href: '/guia-churreria-chocolateria', label: 'Cómo Montar una Churrería-Chocolatería' },
    { href: 'mailto:info@aichef.pro', label: 'Contacto' },
  ],
  updateNote: apertura.updateNote,

  alreadyBought: {
    product: 'plan-negocio-cafeteria',
    label: '¿Ya compraste el Plan de Negocio Cafetería? Vuelve a entrar al dashboard',
  },
};

export default data;
