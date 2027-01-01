// astro-site/src/data/productos/planes/plan-chef-privado-showcooking-eventos.ts
// LÍNEA PLANES (sub-línea B "planes de eventos") — mismo template único que bar-restaurante (A) y
// cocteleria-eventos (B): esqueleto DOM IDÉNTICO, solo cambia el copy. Punto de partida de la SPA:
//   · src/pages/PlanChefPrivadoShowcookingEventos.tsx (Helmet: SEO + 3 JSON-LD, orden de secciones, footer, AlreadyBought)
//   · src/components/plan-chef-privado-showcooking-eventos/*  (los 10 componentes)
//   · src/data/testimonials-plan-chef-privado-showcooking-eventos.ts (8 testimonios)
//   · CompatibleAppsMarquee variant="tareas" (constante de línea, hardcodeada en el template)
// DINERO: stripeEnvKey = VITE_STRIPE_PAYMENT_LINK_PLAN_CHEF_PRIVADO_SHOWCOOKING (resuelto en el wrapper .astro).
//
// Divergencias vs. constantes de línea (ver types.ts):
//   · cta.headingPre = 'Es Hora de Lanzar tu ' (patrón de la sub-línea B).
//   · hero.checkItems tiene 8 elementos (bar-restaurante tenía 5) — longitud variable, sin impacto estructural.
//   · images.gridGallery DIFIERE de images.gallery: hero usa [hero,1,2,3,4,5], grid usa [1,2,3,4,5,6]
//     (mismo patrón que cocteleria-eventos — el set del ContentGrid excluye el hero e incluye el -6).
//   · authorBadges se OMITE → default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'] (= el de este producto, verbatim).
//   · DIVERGENCIA NUEVA (reportada): WhySection.reasons usa el icono lucide `Home`, que NO existía en
//     Icon.astro (solo estaban Coins/Banknote de la referencia anterior). Añadido aquí mismo: NODES.Home +
//     KEBAB.Home = 'house' (en lucide-react v0.462.0 el componente `Home` es un alias directo de `House` —
//     mismo iconNode y mismo nombre de clase lucide-house — verificado en node_modules/lucide-react/dist/esm/icons/home.js).
//
// QUIRKS VERBATIM:
//   · seo.title / hero.titlePre llevan un '&' literal (la SPA lo escribe '&amp;' en JSX Helmet y '&' en
//     JSON.stringify de los schemas; aquí se escribe '&' y BaseLayout/el template lo escapan igual en HTML).
//   · Todas las imágenes del producto son .jpg (no .jpeg como en cocteleria-eventos).
import type { PlanNegocioData } from './types';
import { fichaApertura, edicionApertura, preguntaEdicion } from '../ficha-apertura.ts';

const apertura = fichaApertura('plan-chef-privado-showcooking-eventos');
const faqs = [
  preguntaEdicion,
  {
    q: '¿Para quién está pensado este plan?',
    a: 'Para chefs profesionales que quieren montar un servicio premium de chef privado y showcooking a domicilio en España. Cubre desde el cliente final particular (cumpleaños, aniversarios, San Valentín, brunch privado, cenas ejecutivas) hasta el cliente B2B (empresas con showcooking corporate, hoteles boutique 4-5 estrellas con servicio in-suite, wedding planners con cenas de ensayo y pre-bodas, agencias de eventos con cooking class team-building y cenas de directiva fin de año).',
  },
  {
    q: '¿Sirve si nunca he montado mi propio negocio antes?',
    a: 'Sí. El plan está pensado para chefs solopreneurs que arrancan desde cero. Incluye constitución como autónomo (tarifa plana 80 EUR/mes primer año), alta IAE 677.9, plan APPCC móvil adaptado a servicio domiciliario, RGSEAA, seguro RC profesional eventos con cláusula intoxicación. El checklist de 6 fases con 108 hitos no deja que se te escape nada.',
  },
  {
    q: '¿Qué diferencia hay con un Personal Chef o un Caterer?',
    a: 'El servicio de chef privado se contrata por evento. El chef personal atiende a un cliente de forma recurrente. El catering puede trabajar con una cocina de apoyo y ampliar la dotación en función del aforo.',
  },
  {
    q: '¿Cómo cubre el plan la regulación de catering itinerante por CCAA?',
    a: 'El anexo organiza las cuestiones que tendrás que consultar en tu comunidad, desde el registro sanitario hasta el transporte de alimentos. Confirma las condiciones vigentes del servicio y del lugar de preparación.',
  },
  {
    q: '¿La plantilla de 96 proveedores incluye contactos verificables?',
    a: 'Sí. Cada proveedor lleva web, zona de cobertura, notas operativas y estado (validado / investigar). Cuchillería japonesa (Tojiro, Yoshihiro Cutlery, Kai Shun, Misono, Sakai Takayuki) + sous-vide Anova/Polyscience/Sammic + vajilla blanca premium (Pordamsa, Steelite, Schönwald, Villeroy & Boch, Rosenthal) + carniceros premium (Cesáreo Gómez, Discarlux, Treviño, El Capricho León) + pescaderías Coruñesas + microbrotes (Aitana, MyHerbs, Petras) + caviar Riofrío + trufa Soria + AOVE DO (Castillo de Canena, Oro Bailén, Núñez de Prado). Verifica con cada uno antes de cerrar acuerdos.',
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
    a: 'Sí. Su contenido parte del marco profesional de España, que aporta rigor, y se adapta con facilidad. Con «Plan de Negocio Chef Privado / Showcooking a Domicilio» recibes la Guía de Equivalencias para tu país, con 20 países: vocabulario, impuestos, normas sanitarias, aspectos laborales, licencias y unidades. Por ejemplo, «tarta» es «pastel» en México y «torta» en Argentina; «nevera» es «refrigerador» en México y «heladera» en Argentina. Si prefieres que lo adaptemos a la normativa de tu país, también lo hacemos como servicio: escríbenos a info@aichef.pro.',
  },
];

const data: PlanNegocioData = {
  apertura,
  slug: 'plan-chef-privado-showcooking-eventos',
  stripeEnvKey: 'VITE_STRIPE_PAYMENT_LINK_PLAN_CHEF_PRIVADO_SHOWCOOKING',

  seo: {
    title: apertura.title,
    description: apertura.description,
    keywords:
      'plan de negocio chef privado, showcooking a domicilio, personal chef España, cena privada premium, chef boda boutique, AI Chef Pro',
    ogImage: 'https://aichef.pro/og-plan-chef-privado-showcooking-eventos.jpg',
  },

  schema: {
    productName:
      'Plan de Negocio & Kit de Chef Privado / Showcooking a Domicilio — 11 Entregables',
    productDescription: `${edicionApertura} · ${apertura.description}`,
    price: '45.00',
    faqs,
    breadcrumbName: 'Plan de Negocio Chef Privado / Showcooking',
  },

  images: {
    // hero bg (6) — HeroSection.heroImages
    gallery: [
      '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-hero.jpg',
      '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-1.jpg',
      '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-2.jpg',
      '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-3.jpg',
      '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-4.jpg',
      '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-5.jpg',
    ],
    // strip del ContentGrid (6) — DIFIERE del hero (empieza en -1, termina en -6, sin -hero)
    gridGallery: [
      '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-1.jpg',
      '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-2.jpg',
      '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-3.jpg',
      '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-4.jpg',
      '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-5.jpg',
      '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-6.jpg',
    ],
    whyBg: '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-2.jpg',
    buyBoxBg: '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-4.jpg',
    ctaBg: '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-hero.jpg',
  },

  hero: {
    badge: edicionApertura,
    titlePre: 'Plan de Negocio & Kit de ',
    titleGold: 'Chef Privado / Showcooking',
    titleSubtitle: 'a Domicilio — 11 Entregables Profesionales',
    description: 'Presupuesta una cena privada y un servicio de cocina en directo para una empresa. Compara el equipo, los desplazamientos y las horas de trabajo de cada encargo.',
    checkItems: [
      'Plan de negocio en Word con anexo sobre catering itinerante',
      'Plan Financiero Excel: P&L 3 años con mix B2C 40 % + B2B 60 % sin estacionalidad fuerte',
      'Plantilla 96 proveedores reales (cuchillería japonesa, vajilla premium, AOVE DO, microbrotes)',
      'Catálogo de cuchillería, vajilla y equipamiento para el servicio',
      'Manual técnico servicio domicilio: 7 PCC APPCC móvil + cronograma + estaciones de trabajo',
      '10 experiencias temáticas + Guía sistemas Chef Privado vs Personal Chef vs Caterer',
      '2 modelos de contrato (B2C particular + B2B corporate con confidencialidad y MSA)',
      'Acceso inmediato + actualizaciones de por vida',
    ],
    ctaLabel: 'DESCARGAR PLAN DE NEGOCIO — €45',
  },

  grid: {
    subtitle:
      'Organiza el servicio en casa del cliente, desde la primera propuesta hasta el cierre de la cuenta.',
    templates: [
      { icon: 'FileText', title: 'Plan de negocio en Word', desc: 'Estudio del mercado, cenas privadas y eventos de empresa, operativa sin local fijo y requisitos por comunidad autónoma.' },
      { icon: 'Coins', title: 'Plan financiero en Excel de 6 hojas', desc: 'Presupuesto de inversión, ingresos de particulares y empresas, proyección a tres años y punto de equilibrio por número de eventos.' },
      { icon: 'Calculator', title: 'Calculadora Pricing B2C + B2B', desc: 'Excel con fórmulas duales B2C cena íntima + B2B corporate showcooking. Inputs: pax, distancia, tipo experiencia, nivel menú (estándar/premium/exclusivo), pairing, branded ⇒ precio sugerido + margen. 10 ejemplos validados.' },
      { icon: 'Truck', title: 'Plantilla 96 Proveedores Reales', desc: 'Cuchillería japonesa (Tojiro, Yoshihiro, Kai Shun) + sous-vide Anova/Polyscience + vajilla Pordamsa/Steelite/Schönwald + carniceros premium (Cesáreo Gómez, Discarlux) + AOVE DO Castillo de Canena + microbrotes + caviar Riofrío + trufa Soria.' },
      { icon: 'Wrench', title: 'Catálogo Equipamiento + Cuchillería', desc: 'Cuchillería japonesa (gyuto, petty, sujihiki) + inducción portátil Vollrath/Iwatani + sous-vide + vajilla blanca premium + cristalería + uniformidad chef + furgoneta. Marcas, modelos y precios validados.' },
      { icon: 'ShieldCheck', title: 'Checklist Apertura (6 fases)', desc: 'Constitución (autónomo + IAE 677.9 + APPCC móvil + RGSEAA) · seguros RC eventos con cláusula intoxicación · cuchillería + vajilla + proveedores premium · marca y portfolio · captación B2C+B2B · operativa primer evento. 108 hitos.' },
      { icon: 'Utensils', title: 'Carta 12 Menús Temáticos', desc: 'Tasting menu degustación 7 pasos + brunch dominical premium + cena maridajes + mediterránea tradicional + asiático fusión showcooking + mexicano premium + ruta tapas privada + caprice del chef + vegetariano + healthy + mariscada premium + Navidad privada.' },
      { icon: 'ScrollText', title: 'Modelos Contrato B2C + B2B', desc: 'Plantillas legales editables: B2C particular (cumpleaños, aniversarios, San Valentín, Navidad) + B2B corporate (cena directiva, showcooking, hotel, wedding planner) con confidencialidad, MSA y propiedad intelectual del menú.' },
      { icon: 'Sparkles', title: '10 Experiencias Temáticas', desc: 'Cena romántica San Valentín · cumpleaños familiar · aniversario boda · brunch dominical · cena ejecutiva pairing · showcooking corporate 30-80 pax · cooking class team-building · hotel boutique in-suite · cena ensayo pre-boda · cena directiva fin año.' },
      { icon: 'Flame', title: 'Manual Técnico Servicio Domicilio', desc: '7 PCC APPCC móvil (recepción, cadena frío, manipulación, cocción, servicio, alérgenos, limpieza) + cronograma evento 8 pax + estaciones de trabajo en cocina del cliente + coordinación servicio en mesa + documentación obligatoria.' },
      { icon: 'BookOpen', title: 'Guía Sistemas: Chef vs Personal vs Caterer', desc: 'Definición y modelo de cada figura · ticket medio · ICP · margen neto · inversión inicial · cuándo elegir cada figura · modelos híbridos válidos · riesgo de confundir las figuras al posicionarse comercialmente.' },
    ],
  },

  testimonials: {
    subtitle:
      'Chefs privados, showcookers corporate, personal chefs y wedding planners que usaron el plan para montar o impulsar su empresa premium de chef privado a domicilio',
    items: [],
  },

  why: {
    subtitle:
      'Calcula si te conviene aceptar un encargo teniendo en cuenta las compras, el trayecto y la preparación de la cocina del cliente.',
    reasons: [
      { icon: 'Home', title: 'Preparación del servicio', desc: 'Revisa con la autoridad competente las condiciones sanitarias de la elaboración, el transporte y el servicio en destino.' },
      { icon: 'BarChart3', title: 'Modelo Dual B2C Íntimo + B2B Corporate', desc: 'Mix B2C 40 % (cenas en pareja, cumpleaños, aniversarios, brunch privado) + B2B 60 % (showcooking corporate, hoteles boutique 4-5*, wedding planners, cooking class team-building, cena directiva fin de año). Calculadora pricing dual y modelos de contrato para cada canal.' },
      { icon: 'ShieldCheck', title: 'Directorio de proveedores', desc: 'Contrasta precios, disponibilidad y zonas de reparto de proveedores de menaje, equipo y producto.' },
      { icon: 'Banknote', title: 'Tres opciones de inversión', desc: 'Compara las partidas de vehículo, vajilla, cuchillería, frío portátil y captación de clientes de cada escenario.' },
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
    'CEO de AI Chef Pro y fundador de ChefBusiness Group. En cocina desde los 17 años y consultor gastronómico desde 2010. Ha asesorado a chefs privados, personal chefs y showcookers corporate en el lanzamiento de servicios premium a domicilio en España, incluyendo cenas íntimas, eventos corporate, hoteles boutique y wedding planners.',
  // authorBadges omitido → default ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'] (= el de este producto, verbatim)

  bonus: {
    subtitle:
      'Además del plan financiero y los 9 entregables principales, accedes a estos recursos diferenciales — valorados en €104',
    items: [
      {
        icon: 'Flame',
        label: 'BONUS 1',
        title: 'Manual Técnico Servicio Domicilio + APPCC Móvil',
        value: '€40',
        desc: '7 PCC (Puntos de Control Crítico) APPCC adaptado a servicio itinerante: recepción, cadena de frío, manipulación, cocción, servicio en mesa, gestión de alérgenos, limpieza. + Cronograma operativo evento 8 pax minuto a minuto + organización de estaciones de trabajo en cocina del cliente + documentación obligatoria. La pieza que te separa del cocinero amateur.',
        image: '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-3.jpg',
      },
      {
        icon: 'BookOpen',
        label: 'BONUS 2',
        title: 'Guía Chef Privado vs Personal Chef vs Caterer',
        value: '€49',
        desc: 'Comparativa estratégica de las 3 figuras del segmento: definición y modelo de cada una, ticket medio, ICP, margen neto, inversión inicial, plantilla. + Cuándo elegir cada figura, modelos híbridos válidos y riesgo de confundirlas al posicionarte. Empieza siempre por chef privado y pivota cuando proceda — la guía te dice exactamente cuándo.',
        image: '/lovable-uploads/ai-gallery/plan-chef-privado-showcooking-5.jpg',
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
      'Si el plan de negocio para tu servicio premium de chef privado y showcooking a domicilio no supera tus expectativas, te devolvemos el 100 % de tu dinero. Sin preguntas, sin complicaciones.',
    stats: [
      { number: '30', label: 'Días de garantía' },
      { number: '100%', label: 'Reembolso garantizado' },
      { number: '0', label: 'Preguntas incómodas' },
    ],
  },

  // FAQ on-page (acordeón) — VERBATIM de FaqAccordion.tsx (7 preguntas; más largas que schema.faqs)
  faqs,

  cta: {
    headingPre: 'Es Hora de Lanzar tu ',
    headingGold: 'Servicio Premium de Chef Privado',
    subtitle:
      'No dejes pasar esta oportunidad. Únete a chefs privados, personal chefs y showcookers corporate que ya escalaron su servicio a domicilio con un plan adaptado al mercado español premium.',
    items: [
      'Plan de negocio en Word y plan financiero en Excel de 6 hojas',
      'Calculadora Pricing B2C íntimo + B2B corporate + Plantilla 96 proveedores premium',
      'Catálogo de cuchillería, vajilla y equipo de cocción al vacío',
      'Manual técnico APPCC móvil + Carta 12 menús temáticos + 10 experiencias',
      'Modelos contrato B2C + B2B + Guía sistemas Chef Privado vs Personal Chef vs Caterer',
      'Checklist apertura 6 fases + anexo regulación CCAA catering itinerante',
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

  stickyLabel: 'PLAN CHEF PRIVADO SHOWCOOKING — €45',

  footerLinks: [
    { href: 'https://aichef.pro', label: 'aichef.pro' },
    { href: '/plan-negocio-paellero-eventos', label: 'Plan Paellero Eventos' },
    { href: '/plan-negocio-parrillero-asador-eventos', label: 'Plan Parrillero Eventos' },
    { href: 'mailto:info@aichef.pro', label: 'Contacto' },
  ],
  updateNote: apertura.updateNote,

  alreadyBought: {
    product: 'plan-chef-privado-showcooking-eventos',
    label: '¿Ya compraste el Plan Chef Privado / Showcooking? Vuelve a entrar al dashboard',
  },
};

export default data;
