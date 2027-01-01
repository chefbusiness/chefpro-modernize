// astro-site/src/data/productos/planes/plan-negocio-parrillero-asador-eventos.ts
// LÍNEA PLANES (sub-línea B "planes de eventos") — usa el MISMO template único PlanNegocioLandingPage
// (ver types.ts para el veredicto del diff). Punto de partida de la SPA:
//   · src/pages/PlanNegocioParrilleroAsadorEventos.tsx (Helmet: SEO + 3 JSON-LD, orden de secciones, footer, AlreadyBought)
//   · src/components/plan-negocio-parrillero-asador-eventos/*  (los 10 componentes)
//   · src/data/testimonials-plan-parrillero-asador-eventos.ts (8 testimonios)
//   · CompatibleAppsMarquee variant="tareas" (constante de línea, hardcodeada en el template)
// DINERO: stripeEnvKey = VITE_STRIPE_PAYMENT_LINK_PLAN_PARRILLERO (resuelto en el wrapper .astro).
//
// Divergencias vs. constantes de línea (ver types.ts):
//   · cta.headingPre = 'Es Hora de Lanzar tu ' (patrón de la sub-línea B).
//   · hero.checkItems tiene 8 elementos.
//   · authorBadges se OMITE → default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años']
//     (= el de este producto, verificado byte a byte contra AuthorSection.tsx).
//   · images.gallery usa extensión .jpg (no .jpeg como cocteleria-eventos) — VERBATIM de la SPA.
//
// QUIRKS VERBATIM:
//   · titlePre / seo.title / schema.productName llevan un '&' literal (la SPA lo escribe '&amp;' en JSX y
//     como '&' en JSON.stringify; aquí se escribe '&' y el template/BaseLayout lo escapan igual en HTML).
import type { PlanNegocioData } from './types';
import { fichaApertura, edicionApertura, preguntaEdicion } from '../ficha-apertura.ts';

const apertura = fichaApertura('plan-negocio-parrillero-asador-eventos');
const faqs = [
  preguntaEdicion,
  {
    q: '¿Para quién está pensado este plan?',
    a: 'Para profesionales de la parrilla — argentinos, uruguayos, colombianos, asadores castellanos o emprendedores españoles con dominio del producto — que quieren montar un servicio premium itinerante de parrilla para eventos en España. Cubre tanto el cliente final particular (cumpleaños, bautizos, bodas en finca) como el cliente B2B (wedding planners, agencias de eventos, hoteles, empresas, restaurantes que contratan show cooking en directo).',
  },
  {
    q: '¿Sirve si nunca he montado mi propio negocio antes?',
    a: 'Sí. Las 83 tareas se agrupan en seis fases. Empieza por los recursos y permisos que requiere el servicio. Después, prepara el equipo, las contrataciones, la captación y el primer evento.',
  },
  {
    q: '¿Qué diferencia hay con un Plan de Negocio de Asador con local fijo?',
    a: 'Todo. Modelo itinerante sin local propio: la mise en place y el almacén van en una cocina de apoyo autorizada (compartida por horas u obrador) y cada evento lleva sus permisos. Ayudantes contratados como fijos discontinuos, nunca como autónomos que te facturan; ingresos concentrados en la temporada de bodas y fiestas; captación con wedding planners y empresas. El Excel modela todo eso: el caso de ejemplo necesita unos 77.000 € de inversión total, con el fondo de maniobra incluido.',
  },
  {
    q: '¿Cómo cubre el plan la regulación del fuego al aire libre por CCAA?',
    a: 'El anexo reúne referencias por comunidad autónoma. Antes de aceptar el encargo, consulta las restricciones locales, las alertas por riesgo de incendio y los permisos para el lugar y el día de la celebración.',
  },
  {
    q: '¿Qué incluye la plantilla de 93 proveedores?',
    a: 'Cada proveedor lleva web, zona de cobertura y notas operativas, y una columna de estado que arranca en «Por verificar» para que lleves tu seguimiento. Carniceros mayoristas (Hidalgo, Casa López Mercamadrid, Tres Jotas Mercabarna), proveedores de carbón quebracho (Tienda Biomasa, Ricosan Carborec), GGM Gastro España, Brogas 1958, Texfire EPI y seguros Hiscox/Mapfre.',
  },
  {
    q: '¿Sirve para presentar al banco si necesito financiación?',
    a: 'Puedes usar la previsión a tres años y el desglose de la inversión para explicar el proyecto. Completa el modelo con presupuestos actuales y pregunta a tu entidad qué justificantes necesita.',
  },
  {
    q: '¿Cómo funciona la garantía?',
    a: '30 días de devolución completa. Si el plan no cumple tus expectativas, te devolvemos el 100 % del importe sin preguntas. Los 11 entregables son tuyos para siempre + actualizaciones gratuitas.',
  },
  {
    q: '¿Sirve en México, Colombia, Argentina y el resto de Latinoamérica?',
    a: 'Sí. Su contenido parte del marco profesional de España, que aporta rigor, y se adapta con facilidad. Con «Plan de Negocio Parrillero / Asador Eventos» recibes la Guía de Equivalencias para tu país, con 20 países: vocabulario, impuestos, normas sanitarias, aspectos laborales, licencias y unidades. Por ejemplo, «asador» es «asadero» en México y «parrilla» en Argentina; «tesorería» es «flujo de efectivo» en México y «flujo de caja» en Colombia. Si prefieres que lo adaptemos a la normativa de tu país, también lo hacemos como servicio: escríbenos a info@aichef.pro.',
  },
];

const data: PlanNegocioData = {
  apertura,
  slug: 'plan-negocio-parrillero-asador-eventos',
  stripeEnvKey: 'VITE_STRIPE_PAYMENT_LINK_PLAN_PARRILLERO',

  seo: {
    title: apertura.title,
    description: apertura.description,
    keywords:
      'plan de negocio parrillero, parrilla eventos, asador a la cruz, BBQ pitmaster España, parrilla itinerante, AI Chef Pro',
    ogImage: 'https://aichef.pro/og-plan-negocio-parrillero-asador-eventos.jpg',
  },

  schema: {
    productName:
      'Plan de Negocio & Kit de Parrillero / Asador para Eventos — 11 Entregables',
    productDescription: `${edicionApertura} · ${apertura.description}`,
    price: '45.00',
    faqs,
    breadcrumbName: 'Plan de Negocio Parrillero / Asador Eventos',
  },

  images: {
    // hero bg (6) — HeroSection.heroImages
    gallery: [
      '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-hero.jpg',
      '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-1.jpg',
      '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-2.jpg',
      '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-3.jpg',
      '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-4.jpg',
      '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-5.jpg',
    ],
    // strip del ContentGrid (6) — DIFIERE del hero (empieza en -1, termina en -6)
    gridGallery: [
      '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-1.jpg',
      '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-2.jpg',
      '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-3.jpg',
      '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-4.jpg',
      '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-5.jpg',
      '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-6.jpg',
    ],
    whyBg: '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-2.jpg',
    buyBoxBg: '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-4.jpg',
    ctaBg: '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-hero.jpg',
  },

  hero: {
    badge: edicionApertura,
    titlePre: 'Plan de Negocio & Kit de ',
    titleGold: 'Parrillero / Asador',
    titleSubtitle: 'para Eventos — 11 Entregables Profesionales',
    description: 'Calcula el precio por comensal de un asado a domicilio. Compara cortes, rendimientos, transporte y personal antes de reservar la fecha del evento.',
    checkItems: [
      'Plan de negocio en Word de 10 secciones con anexo del fuego al aire libre en 8 comunidades',
      'Plan financiero Excel de 9 hojas: cuenta de resultados, IVA, préstamo y tesorería de 12 meses',
      'Plantilla de 93 proveedores (carniceros mayoristas, GGM, Tienda Biomasa, Texfire) y checklist de 83 tareas',
      'Catálogo equipamiento + utensilios + menaje con SKU + URL + precio orientativo',
      'Manual técnico parrillero: 8 salmueras + 12 marinados + tabla de cocción de 18 cortes + escalado',
      '10 experiencias temáticas + Guía 8 sistemas de parrilla + roadmap food truck',
      'Calculadora de presupuestos + 2 modelos de contrato (B2C particular + B2B profesional)',
      'Acceso inmediato + actualizaciones de por vida',
    ],
    ctaLabel: 'DESCARGAR PLAN DE NEGOCIO — €45',
  },

  grid: {
    subtitle:
      '11 entregables profesionales para calcular y poner en marcha tu servicio premium itinerante de parrilla y asado para eventos en España.',
    templates: [
      { icon: 'FileText', title: 'Plan de Negocio en Word (10 Secciones + Anexo)', desc: 'Resumen ejecutivo, concepto, mercado, competencia, marketing y captación, operaciones, equipo, plan financiero, aspectos legales y plan de acción, más un anexo del fuego al aire libre en 8 comunidades: en A4 y con las cifras del Excel.' },
      { icon: 'Coins', title: 'Plan Financiero Excel (9 Hojas)', desc: 'Supuestos, inversión inicial, cuenta de resultados a 3 años, punto de equilibrio (en invitados por evento y en ingresos; el plan en Word lo traduce a eventos al año), escenarios, personal, tesorería de 12 meses y financiación con cuadro del préstamo. Con IVA, cocina de apoyo autorizada, sueldo del dueño, amortización y ayudantes fijos discontinuos.' },
      { icon: 'Calculator', title: 'Calculadora de Presupuestos por Evento', desc: 'De los invitados a la carne cruda, las parrillas, los parrilleros y el carbón que necesitas, con el precio por invitado sin IVA y con IVA (10 %), cobro y tramos de cancelación para particular o empresa. 3 presupuestos de ejemplo calculados: boda de 110 invitados, evento de empresa de 70 y fiesta municipal de 300.' },
      { icon: 'Truck', title: 'Plantilla de 93 Proveedores', desc: 'Carniceros mayoristas (Hidalgo, Casa López, Tres Jotas), GGM Gastro (parrillas), Tienda Biomasa (carbón quebracho), Texfire (EPI), Hosply.pro y más. Con web y zona, y una columna de estado que arranca en «Por verificar».' },
      { icon: 'Wrench', title: 'Catálogo Equipamiento + Menaje', desc: 'Parrilla GGM KGE1200 709 EUR + Brogas asador cruz + Comander COMPER-M ahumador + cuchillería Arcos + vajilla eventos + EPI Texfire. SKU + URL + precio orientativo.' },
      { icon: 'ShieldCheck', title: 'Lista de apertura de 83 tareas', desc: 'Seis fases para organizar las altas, la cocina de apoyo, los permisos, el personal, la captación y el primer evento.' },
      { icon: 'Beef', title: 'Carta 12 Cortes de Carne', desc: 'Argentinos (asado tira, bife chorizo, vacío) + castellanos (cordero a la cruz, cochinillo) + picaña y tomahawk + BBQ texano (brisket, ribs). Técnica + Tº + merma + maridaje.' },
      { icon: 'ScrollText', title: 'Modelos Contrato B2C + B2B', desc: 'Plantillas editables y orientativas (revísalas con tu asesor): B2C particular (cumpleaños, bautizos, bodas) + B2B profesional (wedding planners, agencias) con anexo tarifario. IVA al 10 %, cancelación por tramos, sin derecho de desistimiento en un servicio con fecha y fuerza mayor con plan B de gas.' },
      { icon: 'Sparkles', title: '10 Experiencias Temáticas', desc: 'Asado argentino, asador a la cruz, parrilla uruguaya, BBQ texano, rodizio brasileño, asador criollo, mediterránea, llanera, show de fuego y brunch parrillero corporate.' },
      { icon: 'Flame', title: 'Manual Técnico Parrillero', desc: '8 salmueras + 12 marinados + tabla de cocción de 18 cortes con Tº interna y merma + escalado de carne cruda, parrillas, parrilleros y carbón de 40 a 300 invitados + chimichurri 3 versiones + 5 salsas profesionales. Lo que separa al amateur del profesional.' },
      { icon: 'Tent', title: 'Guía 8 Sistemas + Food Truck', desc: 'Comparativa parrilla argentina, asador cruz, BBQ pit, caja china, barril llanero, modular inox, brasero, lift-grill. + Roadmap food truck especializado: inversión 30-75K EUR, regulación 8 CCAA.' },
    ],
  },

  testimonials: {
    subtitle:
      'Parrilleros, asadores castellanos, BBQ pitmasters y emprendedores latinos que usaron el plan para montar o escalar su servicio itinerante de parrilla',
    items: [],
  },

  why: {
    subtitle:
      'Compara el coste de los cortes de carne y el combustible con el precio que puedes ofrecer por comensal.',
    reasons: [
      { icon: 'Flame', title: 'Uso del fuego en ocho comunidades', desc: 'Contrasta el emplazamiento con los avisos de riesgo y las condiciones vigentes para cocinar con fuego en la fecha del evento.' },
      { icon: 'BarChart3', title: 'Modelo Híbrido B2C + B2B', desc: 'Particulares (bodas, cumpleaños, bautizos) y empresas (wedding planners, agencias, hoteles, show cooking). La calculadora tiene selector particular / empresa con los tramos de cancelación de cada canal, y hay modelos de contrato para cada uno.' },
      { icon: 'ShieldCheck', title: '93 Proveedores para Empezar', desc: 'Carniceros mayoristas (Hidalgo, Casa López, Tres Jotas), Tienda Biomasa (quebracho), GGM Gastro España, Brogas 1958, Texfire EPI, Hiscox/Mapfre. Con web y zona, y su estado en «Por verificar» para que lleves tu seguimiento.' },
      { icon: 'Banknote', title: 'Inversión del ejemplo', desc: 'Revisa los importes de equipo, transporte y fondo de maniobra según el número de acontecimientos que prevés atender.' },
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
    'CEO de AI Chef Pro y fundador de ChefBusiness Group. En cocina desde los 17 años y consultor gastronómico desde 2010. Ha asesorado a parrilleros argentinos, asadores castellanos, BBQ pitmasters y emprendedores latinos en el lanzamiento de servicios premium itinerantes de parrilla en España.',
  // authorBadges omitido → default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'] (= el de este producto)

  bonus: {
    subtitle:
      'Además del plan financiero y los 9 entregables principales, accedes a estos recursos diferenciales — valorados en €104',
    items: [
      {
        icon: 'Flame',
        label: 'BONUS 1',
        title: 'Manual Técnico Parrillero',
        value: '€40',
        desc: '8 salmueras + 12 marinados + tabla de cocción para 18 cortes con Tº interna y merma + escalado de carne cruda, parrillas, parrilleros y carbón de 40 a 300 invitados + chimichurri en 3 versiones + 5 salsas profesionales. La pieza que separa al parrillero amateur del profesional.',
        image: '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-3.jpg',
      },
      {
        icon: 'Tent',
        label: 'BONUS 2',
        title: 'Guía 8 Sistemas + Roadmap Food Truck',
        value: '€49',
        desc: 'Comparativa parrilla argentina, asador a la cruz, BBQ pit, caja china peruana, barril llanero, modular inox, brasero y lift-grill. + Roadmap food truck especializado en parrilla: inversión 30-75K EUR y regulación de venta ambulante en 8 CCAA.',
        image: '/lovable-uploads/ai-gallery/plan-parrillero-asador-eventos-5.jpg',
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
    ctaLabel: 'SÍ, QUIERO EL PLAN — €45',
  },

  guarantee: {
    text:
      'Si el plan de negocio para tu servicio premium de parrilla itinerante no supera tus expectativas, te devolvemos el 100 % de tu dinero. Sin preguntas, sin complicaciones.',
    stats: [
      { number: '30', label: 'Días de garantía' },
      { number: '100%', label: 'Reembolso garantizado' },
      { number: '0', label: 'Preguntas incómodas' },
    ],
  },

  // FAQ on-page (acordeón) — VERBATIM de FaqAccordion.tsx (7 preguntas; distinto orden/redacción que schema.faqs)
  faqs,

  cta: {
    headingPre: 'Es Hora de Lanzar tu ',
    headingGold: 'Servicio Premium de Parrilla',
    subtitle:
      'No dejes pasar esta oportunidad. Únete a parrilleros, asadores y BBQ pitmasters que ya escalaron su servicio itinerante con un plan profesional adaptado al mercado español.',
    items: [
      'Plan de negocio en Word de 10 secciones + Plan financiero Excel de 9 hojas',
      'Calculadora de presupuestos por evento + Plantilla de 93 proveedores',
      'Catálogo equipamiento + utensilios + menaje (SKU GGM, Brogas, Texfire)',
      'Manual técnico parrillero + Carta 12 cortes + 10 experiencias temáticas',
      'Modelos contrato B2C + B2B + Guía 8 sistemas + roadmap food truck',
      'Checklist de apertura de 83 tareas + anexo del fuego al aire libre',
      'BONUS: Guía de Equivalencias para tu país',
      'Acceso de por vida + 30 días de garantía de devolución',
    ],
    ctaLabel: 'SÍ, QUIERO EL PLAN — €45',
  },

  pricing: {
    priceOld: '€165',
    price: '€45',
    discountBadge: '-73%',
    heroNote: 'Precio especial de lanzamiento. Sube pronto',
    buyBoxNote: 'Precio especial de lanzamiento — 73 % de descuento',
    bonusTotalLabel: 'Valor total del pack completo',
    bonusSaveLine: '¡Ahorra €120 HOY!',
  },

  stickyLabel: 'PLAN PARRILLERO EVENTOS — €45',

  footerLinks: [
    { href: 'https://aichef.pro', label: 'aichef.pro' },
    { href: '/plan-negocio-cocteleria-eventos', label: 'Plan Coctelería Eventos' },
    { href: '/kit-tareas-asador', label: 'Kit Tareas Asador' },
    { href: 'mailto:info@aichef.pro', label: 'Contacto' },
  ],
  updateNote: apertura.updateNote,

  alreadyBought: {
    product: 'plan-negocio-parrillero-asador-eventos',
    label: '¿Ya compraste el Plan Parrillero / Asador Eventos? Vuelve a entrar al dashboard',
  },
};

export default data;
