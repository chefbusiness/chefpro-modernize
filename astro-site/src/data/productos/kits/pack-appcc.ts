import type { KitExcelData } from './types';
import { PRODUCT_CHANGELOGS, kitUpdateNote } from '../../../../../src/data/productos-changelog.ts';

const faqs = [
  {
    q: '¿Por dónde empiezo al descargar el kit?',
    a: 'Guarda una copia en blanco y otra con los ejemplos. Revisa con el responsable de cocina los peligros de cada elaboración. Después adapta los equipos, los turnos y los criterios de control de tu establecimiento.',
  },
  {
    q: '¿Me sirve para preparar una inspección de Sanidad?',
    a: 'La autoevaluación reúne 25 puntos y señala qué registros consultar. El resultado depende de la actividad del local, de sus procedimientos y de cómo se aplican. La plantilla por sí sola no acredita el cumplimiento.',
  },
  {
    q: '¿Qué comprueba la hoja de regeneración?',
    a: 'Para el criterio ordinario en España comprueba que el centro del alimento llegue al menos a 74 °C durante 15 segundos dentro de la hora siguiente a su retirada del frigorífico. Conserva aparte la justificación de un tratamiento equivalente.',
  },
  {
    q: '¿Puedo abrir las plantillas en Google Sheets?',
    a: 'Puedes importar los archivos de Excel. Comprueba los desplegables, las alertas y la impresión con los ejemplos antes de empezar. Algunas funciones y formatos varían según la aplicación.',
  },
  {
    q: '¿Puedo personalizarlas para mi restaurante?',
    a: 'Sí. Puedes cambiar los equipos, las zonas de limpieza, los platos y los responsables. Revisa las fórmulas si modificas los criterios del plan o amplías las tablas.',
  },
  {
    q: '¿Cómo accedo a una nueva versión si ya compré el pack?',
    a: 'Vuelve a tu panel con el correo que usaste en la compra y descarga la edición más reciente sin coste adicional. Conserva los registros que ya hayas rellenado. La nueva descarga es independiente.',
  },
  {
    q: '¿Sirve en México, Colombia, Argentina y el resto de Latinoamérica?',
    a: 'Las plantillas usan referencias españolas. La guía incluye vocabulario, unidades y ejemplos para 20 países. Verifica los límites y los requisitos de tu localidad antes de aplicar las fórmulas.',
  },
];

const data: KitExcelData = {
  slug: 'pack-appcc',
  stripeEnvKey: 'VITE_STRIPE_PAYMENT_LINK_APPCC',

  seo: {
    title: 'Plantillas APPCC en Excel para restaurantes | AI Chef Pro',
    description:
      '19 plantillas APPCC en Excel y 3 extras para controlar temperaturas, trazabilidad y alérgenos en tu restaurante. Mira las capturas con ejemplos. 14 €.',
    keywords:
      'plantillas APPCC restaurante, registros APPCC hostelería, control temperaturas restaurante, carta alergenos obligatoria, registro limpieza restaurante, inspección sanidad restaurante, HACCP hostelería, trazabilidad restaurante, control plagas restaurante, AI Chef Pro',
    ogImage: 'https://aichef.pro/og-pack-appcc.jpg',
  },

  schema: {
    productName: 'Pack de Plantillas APPCC — 19 Registros de Seguridad Alimentaria',
    productDescription:
      '19 plantillas y 3 extras para organizar el autocontrol de un restaurante. Registros con ejemplos y alertas, matriz de alérgenos y autoevaluación de higiene.',
    price: '14.00',
    faqs,
    breadcrumbName: 'Pack Plantillas APPCC',
  },

  images: {
    // hero bg (6) — idéntico al strip del ContentGrid en esta SPA (mismo array reusado, sin gridGallery)
    gallery: [
      '/lovable-uploads/ai-gallery/appcc-control-temperaturas.jpeg',
      '/lovable-uploads/ai-gallery/appcc-limpieza-cocina.jpeg',
      '/lovable-uploads/ai-gallery/appcc-recepcion-mercancias.jpeg',
      '/lovable-uploads/ai-gallery/appcc-alergenos-carta.jpeg',
      '/lovable-uploads/ai-gallery/appcc-inspector-sanidad.jpeg',
      '/lovable-uploads/ai-gallery/appcc-registro-plantilla.jpeg',
    ],
    whyBg: '/lovable-uploads/ai-gallery/cochinillo-asado.jpeg',
    buyBoxBg: '/lovable-uploads/ai-gallery/gambas-al-ajillo.jpeg',
    ctaBg: '/lovable-uploads/ai-gallery/falso-risotto-semillas-plancton.jpeg',
  },

  hero: {
    badgeTone: 'gold',
    badge: `Edición ${PRODUCT_CHANGELOGS['pack-appcc'].editionYear} · 19 plantillas y 3 extras`,
    titlePre: 'Pack de Plantillas ',
    titleGold: 'APPCC',
    // Forma B: subtítulo en bloque, SIN titlePost
    titleSubtitle: 'Del pedido al servicio, cada control en su sitio',
    description:
      'Comprueba la temperatura de una entrega, identifica el lote que llegó a cada plato y registra cómo resolviste una incidencia. Las plantillas incluyen ejemplos y referencias oficiales para España.',
    checkItems: [
      '19 plantillas editables con ejemplos, planes y registros para imprimir',
      'Matriz de los 14 grupos de alérgenos de la UE',
      'Análisis de peligros con 21 ejemplos para adaptar a tu cocina',
      'Autoevaluación de 25 puntos con los registros de apoyo',
      'Avisos de tiempo, temperatura y datos pendientes',
    ],
    ctaLabel: 'COMPRAR AHORA — €14',
  },

  compatApps: {
    titleHtml: 'Plantillas editables en <span class="text-[#FFD700]">Excel</span>',
    subtitleHtml:
      'Los 21 archivos de Excel incluyen instrucciones y formato A4. La guía de equivalencias se entrega en Word. Si usas otra aplicación, revisa las fórmulas y los desplegables tras importar.',
  },

  grid: {
    countGold: '19',
    headingRest: ' Plantillas de Seguridad Alimentaria',
    subtitle:
      'Completa los registros por turno, consulta el historial de cada lote y deja constancia de las medidas correctivas. Hay ejemplos para orientar al equipo desde el primer día.',
    templates: [
      { icon: 'Thermometer', title: 'Temperaturas por turno', desc: 'Controla las cámaras, los congeladores y la exposición. Distingue la lectura del equipo de la temperatura que debes comprobar en el alimento.' },
      { icon: 'SprayCan', title: 'Limpieza y desinfección', desc: 'Organiza las zonas y las frecuencias. Asigna responsables, consulta la ficha del producto de limpieza y firma las tareas de cada turno.' },
      { icon: 'Truck', title: 'Recepción y trazabilidad', desc: 'Comprueba la temperatura por familia y registra el albarán y el lote. Identifica la elaboración y el servicio al que se destinó cada entrega.' },
      { icon: 'AlertTriangle', title: 'Alérgenos', desc: 'Cruza los platos de la carta con los 14 grupos de alérgenos de la UE. Anota por separado los cereales y los frutos de cáscara y revisa la información con sala.' },
      { icon: 'Droplets', title: 'Aceite y agua', desc: 'Vigila los componentes polares, la temperatura de fritura y la retirada del aceite. Registra el cloro libre residual y las incidencias del suministro de agua.' },
      { icon: 'ClipboardCheck', title: 'Peligros y medidas correctivas', desc: 'Adapta los 21 ejemplos de análisis de peligros y vincula cada desviación con la acción adoptada y la comprobación de cierre.' },
      { icon: 'Bug', title: 'Control de Plagas', desc: 'Registro de actuaciones DDD (desinsectación, desratización, desinfección) con tipo, empresa, productos, zonas y certificados. Calendario de revisiones y espacio para plano de cebos.' },
      { icon: 'ShieldCheck', title: 'Autoevaluación de higiene', desc: 'Revisa 25 puntos con el equipo. Identifica los registros de apoyo y distingue lo que queda pendiente de lo que no se aplica a tu local.' },
      { icon: 'GraduationCap', title: 'Higiene y Formación', desc: 'Checklist de higiene personal imprimible para vestuario + registro de formación del personal en seguridad alimentaria. Normas de indumentaria, lavado de manos, conducta y certificaciones.' },
      { icon: 'Flame', title: 'Cocción, enfriamiento y anisakis', desc: 'Registra los segundos de mantenimiento en regeneración y el descenso de 60 a 10 °C en menos de dos horas. Documenta el tratamiento de congelación de toda la pieza y verifica las sondas.' },
    ],
  },

  why: {
    headingPre: '¿Por Qué Este ',
    headingGold: 'Pack',
    headingPost: '?',
    subtitle:
      'Organiza el trabajo de cocina y sala con un registro para cada control y un responsable para cada incidencia.',
    reasons: [
      { icon: 'ShieldAlert', title: 'Criterios documentados', desc: 'Las instrucciones distinguen las referencias legales españolas de los objetivos internos de la cocina e incluyen enlaces a las fuentes oficiales.' },
      { icon: 'ClipboardCheck', title: 'Ejemplos conectados', desc: 'Sigue una entrega desde el albarán hasta el plato. Si surge un problema, consulta el lote, el destino y la actuación de cada responsable.' },
      { icon: 'Calculator', title: 'Avisos en la propia hoja', desc: 'El control de aceite avisa al alcanzar el 25 % de componentes polares. El de congelación distingue 23 h 59 min de las 24 horas completas.' },
      { icon: 'RefreshCw', title: 'Paga Una Vez, Tuyo Para Siempre', desc: 'Sin suscripciones. Acceso permanente al dashboard con todas las plantillas. Actualizaciones incluidas si cambia la normativa.' },
    ],
    compatLabel: 'Compatible con cualquier software de hojas de cálculo:',
    compatPills: [
      { label: 'Excel', highlight: true },
      { label: 'Google Sheets' },
      { label: 'LibreOffice' },
      { label: 'Listo para imprimir en A4' },
      { label: 'Apple Numbers' },
    ],
  },

  authorBio:
    'CEO de AI Chef Pro y fundador de ChefBusiness Group. En cocina desde los 17 años y consultor gastronómico desde 2010. Ha diseñado sistemas de seguridad alimentaria y control de costes para cientos de restaurantes.',
  authorBadges: ['Consultor Gastronómico desde 2010', 'En cocina desde los 17 años'],

  bonus: {
    headingPre: 'Bonos ',
    headingGold: 'Exclusivos',
    subtitle:
      'Además de las 19 plantillas, recibirás estos recursos adicionales — valorados en €31',
    items: [
      {
        icon: 'GraduationCap',
        label: 'BONUS 1',
        title: 'Registro de Formación en Seguridad Alimentaria',
        value: '€9',
        desc: 'Organiza la formación de cada persona, guarda sus justificantes y fija las fechas de revisión según el plan de tu establecimiento.',
        image: '/lovable-uploads/ai-gallery/appcc-registro-plantilla.jpeg',
      },
      {
        icon: 'AlertTriangle',
        label: 'BONUS 2',
        title: 'Protocolo de Actuación ante Alerta Alimentaria',
        value: '€7',
        desc: 'Cartel imprimible con siete pasos para aislar el producto, localizar lotes, informar y documentar las actuaciones del equipo.',
        image: '/lovable-uploads/ai-gallery/appcc-inspector-sanidad.jpeg',
      },
      {
        icon: 'Globe',
        label: 'BONUS 3',
        title: 'Guía de Equivalencias para tu país',
        value: '€15',
        desc: 'Vocabulario y conversiones de unidades para tu equipo. Incluye ejemplos de cocina y 20 fichas de país con su fecha de consulta.',
        image: '/lovable-uploads/ai-gallery/es-guia-equivalencias.jpg',
      },
    ],
  },

  buyBox: {
    ctaLabel: 'SÍ, QUIERO EL PACK APPCC — €14',
  },

  guarantee: {
    // headingPre por defecto = "Garantía de Satisfacción " (acentuado); pack-appcc usa el default.
    text:
      'Si las plantillas no te ayudan a pasar la inspección de Sanidad con más tranquilidad, te devolvemos el 100% de tu dinero. Sin preguntas, sin complicaciones.',
    stats: [
      { number: '30', label: 'Días de garantía' },
      { number: '100%', label: 'Reembolso garantizado' },
      { number: '0', label: 'Preguntas incómodas' },
    ],
  },

  faqs,

  cta: {
    heading: 'Organiza los controles de tu próximo servicio',
    subtitle:
      'Descarga el kit, conserva una copia con los ejemplos y adapta los registros a tu restaurante.',
    items: [
      '19 plantillas de seguridad alimentaria y 3 recursos adicionales',
      'Matriz de los 14 alérgenos obligatorios',
      'Análisis de Peligros HACCP pre-rellenado con 21 peligros',
      'Plan de limpieza y registro diario por turno',
      'Autoevaluación de 25 puntos con controles de apoyo',
      'BONUS: Registro de Formación del Personal (€9)',
      'BONUS: Protocolo de Alerta Alimentaria (€7)',
      'BONUS: Guía de Equivalencias para tu país (€15)',
      'Garantía de devolución 30 días',
    ],
    ctaLabel: 'SÍ, QUIERO EL PACK APPCC — €14',
  },

  testimonials: {
    subtitle:
      'Hosteleros que ya tienen sus registros APPCC al día con el Pack de Plantillas',
    items: [],
  },

  pricing: {
    priceOld: '€29',
    price: '€14',
    discountBadge: '-52%',
    heroNote: 'Pago único. Actualizaciones incluidas',
    buyBoxNote: 'Acceso a las plantillas y a las próximas versiones',
    bonusTotalLabel: 'Valor total del pack completo',
    bonusSaveLine: 'Ahorra 15 €',
  },

  stickyLabel: 'PACK APPCC — €14',
  // stickyVariant omitido → default 'v2' (paridad SPA: px-3 max-w-screen-sm, CTA "COMPRAR")

  footerLinks: [
    { href: 'https://aichef.pro', label: 'aichef.pro' },
    { href: '/kit-escandallos', label: 'Kit de Escandallos' },
    { href: '/guia-pasteleria-obrador', label: 'Cómo Montar una Pastelería' },
    { href: '/guia-chocolateria-obrador', label: 'Cómo Montar una Chocolatería Boutique & Atelier' },
    { href: '/guia-churreria-chocolateria', label: 'Cómo Montar una Churrería-Chocolatería' },
    { href: '/manual-chef-ejecutivo', label: 'Manual del Chef Ejecutivo' },
    { href: '/pro-prompts-ebook', label: 'Pro Prompts eBook' },
    { href: 'mailto:info@aichef.pro', label: 'Contacto' },
  ],
  updateNote: kitUpdateNote('pack-appcc'),

  alreadyBought: {
    product: 'pack-appcc',
    label: '¿Ya compraste el Pack APPCC? Recupera el acceso a tus archivos',
  },
};

export default data;
