// La edición corresponde al documento que se entrega. Las fechas estadísticas
// y legales pertenecen a cada fuente y se revisan independientemente del año civil.
export const indicadoresDirce = {
  107: { actividad: 'fabricación de productos de panadería y pastas alimenticias', empresas: '10.325' },
  561: { actividad: 'restaurantes y puestos de comidas', empresas: '76.102' },
  562: { actividad: 'servicios de catering y otros servicios de comidas', empresas: '15.040' },
  563: { actividad: 'servicios de bebidas', empresas: '145.412' },
} as const;

export const edicionApertura = 'Edición 2027';

export const preguntaEdicion = {
  q: '¿Qué cambia en la edición de 2027?',
  a: 'Al inicio del documento principal encontrarás las cifras de empresas activas del INE y el salario mínimo de 2027 en España. Los ejemplos se basan en el modelo de cada negocio. Los datos históricos conservan su fecha. Antes de decidir, revisa los presupuestos, el convenio, las cotizaciones y los permisos aplicables al proyecto.',
};

export const preguntaCosteObrador = {
  q: '¿Qué salario uso para presupuestar la plantilla del obrador en 2027?',
  a: 'En España, el salario mínimo de 2027 a jornada completa es de 18.004 € brutos anuales, equivalentes a 1.286 € en 14 pagas (Real Decreto 1013/2026, artículos 1 a 3). Para cada puesto revisa la jornada, la categoría, el convenio aplicable y los complementos de nocturnidad o festivos. Añade las cotizaciones a cargo de la empresa para calcular el coste del puesto.',
};

export interface EjemploApertura {
  grupo: keyof typeof indicadoresDirce;
  ejemplo: string;
}

// Importes de la hoja de inversión de cada Excel, redondeados al euro.
// La caja de arranque ya incluye la inversión, el fondo de maniobra y el IVA soportado.
function inversion(total: string, caja: string) {
  return `El ejemplo de Excel suma ${total} € de inversión, incluido el fondo de maniobra. Al añadir el IVA que se adelanta, la caja necesaria para arrancar asciende a ${caja} €.`;
}

export const aperturas = {
  'guia-restaurante-casual': {
    title: 'Cómo abrir un restaurante casual de 80 plazas | AI Chef Pro',
    description: 'Proyecta un restaurante de 80 plazas con terraza, reparto y menú del día. Guía con 20 capítulos, 9 plantillas Excel y 6 listas de apertura.',
    grupo: 561,
    ejemplo: 'El capítulo 4 plantea una inversión de 150.000 a 350.000 € para 80 plazas. Compara el coste de acondicionar el local con el de reformarlo por completo.',
  },
  'guia-restaurante-gastronomico': {
    title: 'Cómo abrir un restaurante gastronómico de 65 plazas | AI Chef Pro',
    description: 'Calcula cuánto invertir en cocina, sala y bodega para 65 plazas. Guía con 22 capítulos, 10 plantillas Excel y 8 listas de apertura.',
    grupo: 561,
    ejemplo: 'El escenario medio del capítulo 4 suma 685.000 € para 65 plazas. Incluye 120.000 € de fondo de maniobra. Adapta la reforma y la bodega al local elegido.',
  },
  'plan-catering-tematico-eventos': {
    title: 'Plan de negocio para catering temático de eventos | AI Chef Pro',
    description: 'Calcula el precio por invitado y el coste de servir varias cocinas en una boda o evento de empresa. Incluye Word, Excel y 82 tareas de apertura.',
    grupo: 562,
    ejemplo: inversion('130.365', '145.040'),
  },
  'plan-chef-privado-showcooking-eventos': {
    title: 'Plan de negocio para chef privado y showcooking | AI Chef Pro',
    description: 'Prepara cenas a domicilio y eventos de empresa con tres escenarios de inversión, una calculadora de precios y modelos de contrato.',
    grupo: 562,
    ejemplo: 'La hoja Resumen compara tres inversiones iniciales de 4.690 €, 11.580 € y 29.680 €. El vehículo y el equipo que ya tengas marcarán la diferencia.',
  },
  'plan-negocio-bar-restaurante': {
    title: 'Plan de negocio para abrir un bar-restaurante | AI Chef Pro',
    description: 'Calcula la inversión, las ventas necesarias y la caja de un bar con cocina y sala. Con Word, Excel a tres años y 64 tareas de apertura.',
    grupo: 561,
    ejemplo: inversion('179.248', '201.951'),
  },
  'plan-negocio-cafeteria': {
    title: 'Plan de negocio para cafetería y brunch | AI Chef Pro',
    description: 'Estima ventas por franja horaria, costes de personal y punto de equilibrio de tu cafetería. Incluye Word, Excel y 75 tareas de apertura.',
    grupo: 563,
    ejemplo: inversion('131.111', '148.804'),
  },
  'plan-negocio-cocteleria-eventos': {
    title: 'Plan de negocio de coctelería para eventos | AI Chef Pro',
    description: 'Calcula cuánto cobrar por una barra móvil y cuántos servicios necesitas para cubrir costes. Incluye Excel, contrato y 71 tareas de apertura.',
    grupo: 562,
    ejemplo: 'La hoja de inversión de la barra móvil suma 40.030 €, incluidos 4.000 € de fondo de maniobra. Ajusta los importes si alquilas el vehículo o ya tienes equipo.',
  },
  'plan-negocio-food-truck': {
    title: 'Plan de negocio para montar un food truck | AI Chef Pro',
    description: 'Presupuesta el vehículo y la cocina de tu food truck. Calcula el punto de equilibrio por jornada con Word, Excel y 68 tareas de apertura.',
    grupo: 561,
    ejemplo: inversion('82.150', '94.823'),
  },
  'plan-negocio-paellero-eventos': {
    title: 'Plan de negocio para paellas y arroces en eventos | AI Chef Pro',
    description: 'Calcula el coste por ración y el presupuesto de una paella para eventos. Incluye Excel, una carta de 12 paellas y 83 tareas de apertura.',
    grupo: 562,
    ejemplo: inversion('63.111', '71.487'),
  },
  'plan-negocio-panaderia': {
    title: 'Plan de negocio para panadería con obrador | AI Chef Pro',
    description: 'Calcula la inversión en horno y obrador, las mermas y la venta diaria necesaria. Incluye plan de negocio, Excel y 66 tareas de apertura.',
    grupo: 107,
    ejemplo: inversion('145.876', '165.469'),
  },
  'plan-negocio-parrillero-asador-eventos': {
    title: 'Plan de negocio de parrilla y asado para eventos | AI Chef Pro',
    description: 'Estima el precio por comensal, el equipo y los permisos para una parrilla itinerante. Incluye Word, Excel y 83 tareas de apertura.',
    grupo: 562,
    ejemplo: inversion('76.522', '87.357'),
  },
  'plan-negocio-tapas-bar': {
    title: 'Plan de negocio para bar de tapas y gastrobar | AI Chef Pro',
    description: 'Estima el margen de tapas y bebidas, los costes de cocina y la caja del primer año. Plan en Word, Excel a tres años y 73 tareas de apertura.',
    grupo: 561,
    ejemplo: inversion('153.513', '174.503'),
  },
} as const;
