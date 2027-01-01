// astro-site/src/data/productos/planes/plan-negocio-cocteleria-eventos.ts
// LÍNEA PLANES (sub-línea B "planes de eventos") — producto que VALIDA que el template único sirve
// también a la sub-línea de eventos (mismo esqueleto DOM que bar-restaurante; solo cambia el copy).
// Punto de partida de la SPA:
//   · src/pages/PlanNegocioCocteleriaEventos.tsx (Helmet: SEO + 3 JSON-LD, orden de secciones, footer, AlreadyBought)
//   · src/components/plan-negocio-cocteleria-eventos/*  (los 10 componentes)
//   · src/data/testimonials-plan-cocteleria-eventos.ts (8 testimonios)
//   · CompatibleAppsMarquee variant="tareas" (constante de línea, hardcodeada en el template)
// DINERO: stripeEnvKey = VITE_STRIPE_PAYMENT_LINK_PLAN_COCTELERIA (resuelto en el wrapper .astro).
//
// Divergencias vs. constantes de línea (ver types.ts):
//   · cta.headingPre = 'Es Hora de Lanzar tu ' (patrón de la sub-línea B, distinto del "Hacer Realidad tu" de A).
//   · hero.checkItems tiene 6 elementos (bar-restaurante tenía 5) — longitud variable, sin impacto estructural.
//   · authorBadges se OMITE → default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'] (= el de este producto).
//
// QUIRKS VERBATIM:
//   · titlePre / seo.title / schema.productName llevan un '&' literal (la SPA lo escribe '&amp;' en JSX y
//     como '&' en JSON.stringify; aquí se escribe '&' y el template/BaseLayout lo escapan igual en HTML).
import type { PlanNegocioData } from './types';
import { fichaApertura, edicionApertura, preguntaEdicion } from '../ficha-apertura.ts';

const apertura = fichaApertura('plan-negocio-cocteleria-eventos');
const faqs = [
  preguntaEdicion,
  {
    q: '¿Es válido si nunca he montado una empresa de eventos antes?',
    a: 'Sí. El plan está pensado precisamente para emprendedores que arrancan desde cero. Incluye desde la constitución como autónomo (1 día, tarifa plana 80 EUR/mes el primer año) hasta los primeros 90 días de operación. El checklist de 71 trámites organizados en 6 fases no deja nada al azar.',
  },
  {
    q: '¿Qué diferencia hay con un Plan de Negocio para un bar fijo?',
    a: 'La barra móvil se presupuesta por evento. Además de las bebidas, calcula el transporte, el montaje, la recogida y las horas del equipo. Comprueba los permisos exigibles en cada destino.',
  },
  {
    q: '¿La plantilla de 96 proveedores incluye contactos reales?',
    a: 'El directorio reúne referencias de proveedores para localizar bebidas, cristalería y equipamiento. Verifica los datos de contacto y solicita precios actualizados antes de encargar material.',
  },
  {
    q: '¿Sirve para presentar al banco si necesito financiación?',
    a: 'Puedes usar la previsión a tres años y el desglose de la inversión para explicar el proyecto. Completa el modelo con presupuestos actuales y pregunta a tu entidad qué justificantes necesita.',
  },
  {
    q: '¿Puedo personalizar la Carta de 15 Cocktails para mi marca?',
    a: 'Sí, el DOCX es totalmente editable. Cada cocktail incluye receta, escandallo, escalado por nº de invitados (50/100/200), glasería recomendada y consejo pro. Puedes usarlo como base y crear tu carta signature en pocas horas.',
  },
  {
    q: '¿Cómo funciona la garantía?',
    a: '30 días de devolución completa. Si el plan no cumple tus expectativas, te devolvemos el 100 % del importe sin preguntas. Los 9 entregables son tuyos para siempre + actualizaciones gratuitas.',
  },
  {
    q: '¿Sirve en México, Colombia, Argentina y el resto de Latinoamérica?',
    a: 'Sí. Su contenido parte del marco profesional de España, que aporta rigor, y se adapta con facilidad. Con «Plan de Negocio Coctelería de Eventos» recibes la Guía de Equivalencias para tu país, con 20 países: vocabulario, impuestos, normas sanitarias, aspectos laborales, licencias y unidades. Por ejemplo, «pajita» es «popote» en México y «sorbete» en Argentina; «nevera» es «refrigerador» en México y «heladera» en Argentina. Si prefieres que lo adaptemos a la normativa de tu país, también lo hacemos como servicio: escríbenos a info@aichef.pro.',
  },
];

const data: PlanNegocioData = {
  apertura,
  slug: 'plan-negocio-cocteleria-eventos',
  stripeEnvKey: 'VITE_STRIPE_PAYMENT_LINK_PLAN_COCTELERIA',

  seo: {
    title: apertura.title,
    description: apertura.description,
    keywords:
      'plan de negocio coctelería eventos, barra móvil bodas, empresa coctelería itinerante, montar barra móvil, plan financiero coctelería, AI Chef Pro',
    ogImage: 'https://aichef.pro/og-plan-negocio-cocteleria-eventos.jpg',
  },

  schema: {
    productName:
      'Plan de Negocio & Kit de Coctelería de Eventos / Barra Móvil — 9 Entregables',
    productDescription: `${edicionApertura} · ${apertura.description}`,
    price: '55.00',
    faqs,
    breadcrumbName: 'Plan de Negocio Coctelería de Eventos',
  },

  images: {
    // hero bg (6) — HeroSection.heroImages
    gallery: [
      '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-hero.jpg',
      '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-1.jpeg',
      '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-2.jpeg',
      '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-3.jpeg',
      '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-4.jpeg',
      '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-5.jpeg',
    ],
    // strip del ContentGrid (6) — DIFIERE del hero (empieza en -1, termina en -6)
    gridGallery: [
      '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-1.jpeg',
      '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-2.jpeg',
      '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-3.jpeg',
      '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-4.jpeg',
      '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-5.jpeg',
      '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-6.jpeg',
    ],
    whyBg: '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-2.jpeg',
    buyBoxBg: '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-4.jpeg',
    ctaBg: '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-hero.jpg',
  },

  hero: {
    badge: edicionApertura,
    titlePre: 'Plan de Negocio & Kit de ',
    titleGold: 'Coctelería de Eventos',
    titleSubtitle: 'Barra Móvil — 9 Entregables Profesionales',
    description: 'Prepara una propuesta para una boda o una fiesta de empresa. Incluye el montaje, la cristalería, el hielo y el tiempo del equipo al calcular el precio de la barra.',
    checkItems: [
      'Plan de negocio DOCX 10 secciones (~6.600 palabras profesionales)',
      'Plan Financiero Excel con estacionalidad de eventos + Calculadora Pricing',
      'Directorio de 96 proveedores para comparar presupuestos',
      'Catálogo equipamiento + 15 cocktails temáticos + 10 experiencias premium',
      'Modelo de contrato profesional + checklist 71 tareas adaptadas',
      'Acceso inmediato + actualizaciones de por vida',
    ],
    ctaLabel: 'DESCARGAR PLAN DE NEGOCIO — €55',
  },

  grid: {
    subtitle:
      'Prepara la carta, el montaje y la propuesta comercial según el tamaño de cada evento.',
    templates: [
      { icon: 'FileText', title: 'Plan de Negocio DOCX (10 secciones)', desc: 'Resumen ejecutivo, concepto itinerante, mercado eventos España, competencia, marketing B2B, operaciones, RRHH freelance, financiero, legal y plan de financiación. ~6.600 palabras editables.' },
      { icon: 'Coins', title: 'Plan financiero en Excel de 6 hojas', desc: 'Presupuesta el equipamiento y la reserva de caja. Compara los ingresos y el punto de equilibrio según los eventos contratados.' },
      { icon: 'Calculator', title: 'Calculadora Pricing por Evento', desc: 'Excel con fórmulas: invitados + horas + tipo + complejidad ⇒ precio sugerido en 3 niveles + margen estimado. Con 10 ejemplos reales del sector.' },
      { icon: 'Truck', title: 'Plantilla 96 Proveedores Reales', desc: 'Excel categorizado: licores, mixers (Damm/Disbesa), cristalería (Schott Zwiesel/Spiegelau), hielo (Hoshizaki) y captación B2B con wedding planners.' },
      { icon: 'Wrench', title: 'Catálogo Equipamiento (SKU reales)', desc: 'Barras móviles GGM MCSH 2.420 EUR + Mewindo + Station Deus + Flexbar. Máquinas de hielo Hoshizaki/ITV. Cristalería profesional con precios orientativos.' },
      { icon: 'ShieldCheck', title: 'Lista de apertura de 71 tareas', desc: 'Constitución, seguros, equipamiento, marca, captación de clientes y operativa de los primeros 90 días. Confirma los permisos según el recinto.' },
      { icon: 'GlassWater', title: 'Carta 15 Cocktails Temáticos', desc: 'Speakeasy + Gin Lounge + Tropical + Mediterranean + Signature. Receta + escandallo + escalado a 50/100/200 invitados + glasería recomendada.' },
      { icon: 'ScrollText', title: 'Modelo de Contrato Profesional', desc: '11 cláusulas listas para firmar: anticipo, cancelación 30/60 días, fuerza mayor, RC, derechos imagen, RGPD, jurisdicción. Plantilla DOCX editable.' },
      { icon: 'Sparkles', title: '10 Experiencias Temáticas Premium', desc: 'Speakeasy Años 20, Gin Lounge, Tropical Tiki, Mixología Molecular, Bourbon Tasting, Mediterranean, Latin, Whisky Tasting, Champagne y Signature.' },
    ],
  },

  testimonials: {
    subtitle:
      'Bartenders, wedding planners y emprendedores que usaron el plan para montar o impulsar su empresa de coctelería de eventos',
    items: [],
  },

  why: {
    subtitle:
      'Calcula qué precio cubre el transporte, las horas de montaje y el personal de barra en cada encargo.',
    reasons: [
      { icon: 'GlassWater', title: 'Barra itinerante', desc: 'Ajusta los gastos de desplazamiento y montaje. Consulta las condiciones de servicio de bebidas y los permisos del recinto.' },
      { icon: 'BarChart3', title: 'Reserva de caja', desc: 'El presupuesto del ejemplo incluye 4.000 € para los periodos con menos contrataciones. Ajusta la reserva a los gastos fijos de tu proyecto.' },
      { icon: 'ShieldCheck', title: 'Proveedores de la barra', desc: 'Solicita precios y plazos de entrega de bebidas, cristalería, hielo y equipo de servicio según tu ubicación.' },
      { icon: 'Banknote', title: 'Previsión de ventas', desc: 'Estima los ingresos del año a partir del precio medio contratado y el número de eventos por temporada.' },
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
    'CEO de AI Chef Pro y fundador de ChefBusiness Group. En cocina desde los 17 años y consultor gastronómico desde 2010. Ha asesorado a empresas de eventos, bartenders freelance y wedding planners en el lanzamiento y escalado de barras móviles de coctelería en España.',
  // authorBadges omitido → default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'] (= el de este producto)

  bonus: {
    subtitle:
      'Además del plan financiero y los 7 entregables principales, accedes a estos recursos extra — valorados en €83',
    items: [
      {
        icon: 'ScrollText',
        label: 'BONUS 1',
        title: 'Modelo de Contrato Profesional',
        value: '€29',
        desc: '11 cláusulas listas para firmar: anticipo, cancelación 30/60 días, fuerza mayor, RC, derechos imagen, RGPD, jurisdicción. Plantilla DOCX editable que sustituye una asesoría jurídica de 200-400 EUR.',
        image: '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-3.jpeg',
      },
      {
        icon: 'Sparkles',
        label: 'BONUS 2',
        title: '10 Experiencias Temáticas Premium',
        value: '€39',
        desc: 'Speakeasy Años 20, Gin Lounge, Tropical Tiki, Mixología Molecular, Bourbon Tasting, Mediterranean, Latin, Whisky, Champagne y Signature. Cada una lista para vender en eventos con su carta de cocktails y briefing operativo.',
        image: '/lovable-uploads/ai-gallery/plan-cocteleria-eventos-5.jpeg',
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
    ctaLabel: 'SÍ, QUIERO EL PLAN — €55',
  },

  guarantee: {
    text:
      'Si el plan de negocio para tu barra móvil de coctelería no supera tus expectativas, te devolvemos el 100 % de tu dinero. Sin preguntas, sin complicaciones.',
    stats: [
      { number: '30', label: 'Días de garantía' },
      { number: '100%', label: 'Reembolso garantizado' },
      { number: '0', label: 'Preguntas incómodas' },
    ],
  },

  // FAQ on-page (acordeón) — VERBATIM de FaqAccordion.tsx (6 preguntas; más largas que schema.faqs)
  faqs,

  cta: {
    headingPre: 'Es Hora de Lanzar tu ',
    headingGold: 'Barra Móvil de Coctelería',
    subtitle:
      'No dejes pasar esta oportunidad. Únete a bartenders, wedding planners y emprendedores que ya escalaron su empresa de coctelería de eventos con un plan profesional completo.',
    items: [
      'DOCX 10 secciones (~6.600 palabras) + Plan Financiero Excel',
      'Calculadora Pricing por Evento + 96 proveedores reales',
      'Catálogo equipamiento (GGM/Mewindo/Deus) + 15 cocktails',
      'Modelo de contrato profesional + 10 experiencias premium',
      'Checklist 71 tareas adaptadas al modelo itinerante',
      'BONUS: Guía de Equivalencias para tu país',
      'Acceso de por vida + 30 días de garantía de devolución',
    ],
    ctaLabel: 'SÍ, QUIERO EL PLAN — €55',
  },

  pricing: {
    priceOld: '€165',
    price: '€55',
    discountBadge: '-67%',
    heroNote: 'Precio especial de lanzamiento. Sube pronto',
    buyBoxNote: 'Precio especial de lanzamiento — 67 % de descuento',
    bonusTotalLabel: 'Valor total del pack completo',
    bonusSaveLine: '¡Ahorra €110 HOY!',
  },

  stickyLabel: 'PLAN COCTELERÍA EVENTOS — €55',

  footerLinks: [
    { href: 'https://aichef.pro', label: 'aichef.pro' },
    { href: '/plan-negocio-bar-restaurante', label: 'Plan Bar-Restaurante' },
    { href: '/plan-negocio-food-truck', label: 'Plan Food Truck' },
    { href: '/plan-negocio-finca-eventos-bodas', label: 'Plan Finca de Eventos y Bodas' },
    { href: '/plan-negocio-cafeteria-movil-eventos', label: 'Plan de Negocio: Cafetería Móvil para Eventos' },
    { href: 'mailto:info@aichef.pro', label: 'Contacto' },
  ],
  updateNote: apertura.updateNote,

  alreadyBought: {
    product: 'plan-negocio-cocteleria-eventos',
    label: '¿Ya compraste el Plan Coctelería de Eventos? Vuelve a entrar al dashboard',
  },
};

export default data;
