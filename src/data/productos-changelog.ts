// Versionado y changelog de los productos digitales (dashboards post-pago).
//
// Cada producto que se repara/mejora recibe una entrada aquí; el dashboard la pinta
// con <ProductVersionBadge/> (cabecera) y <ProductChangelog/> (bloque "Novedades").
// El acceso es de por vida: el cliente vuelve a descargar y tiene la última versión.
// Patrón portado de chefbusiness-astro (src/data/productos-changelog.ts) el 2026-08-18.
//
// Fechas en ISO (YYYY-MM-DD). Los textos van al cliente: sin notas internas de
// construcción («antes decía…»), sin cifras que haya que sincronizar con los ficheros.

export interface ProductChangelogEntry {
  version: string;
  date: string; // ISO
  title: string;
  changes: string[];
}

export interface ProductChangelogData {
  editionYear?: number; // edición editorial de los archivos, independiente del calendario
  version: string; // versión vigente
  updated: string; // ISO de la última actualización
  entries: ProductChangelogEntry[]; // de más reciente a más antigua
}

export const PRODUCT_CHANGELOGS: Record<string, ProductChangelogData> = {
  'kit-tareas-pasteleria': {
    version: '2.1',
    updated: '2026-09-10',
    entries: [
      {
        version: '2.1',
        date: '2026-09-10',
        title: 'Vidas útiles y temperaturas de vitrina ajustadas al RD 1021/2022',
        changes: [
          'Las elaboraciones con huevo —crema pastelera, mousse y bavarois, merengue italiano y curd— pasan a 24 horas de vida útil: es el máximo que fija el Real Decreto 1021/2022 para lo elaborado con huevo que no se conserva a temperatura ambiente, tanto si se cuece como si se hace con ovoproducto. Corregido en la tabla de vidas útiles de la plantilla 13 y en el parámetro de las cremas de la 02.',
          'Las vitrinas refrigeradas pasan a un objetivo de 0 a 4 °C, porque el producto de pastelería relleno debe mantenerse a 4 °C o menos. Está corregido en las cuatro plantillas que pedían comprobar la vitrina: apertura del obrador (01), montaje de vitrina (02), apertura y cierre del negocio (08) y el registro mensual de temperaturas (13), cuyo aviso en rojo salta ya con ese límite.',
          'Las Etiquetas de Elaborado piden ahora fecha Y hora: en las elaboraciones con huevo la norma obliga a registrar la hora, y sin ella no se sabe cuándo vence el plazo de 24 horas.',
          'La hoja Vidas Útiles separa lo que es un tope legal de lo que es orientativo, cita el artículo que aplica en cada fila y añade al pie la referencia del texto consolidado del Real Decreto.',
          'La actualización afecta a cuatro plantillas: 01 Apertura y Cierre, 02 Partidas de Producción, 08 Apertura y Cierre del Negocio y 13 Registro de Temperaturas, Recepción y Etiquetas. Las otras 11 del kit no cambian.',
        ],
      },
      {
        version: '2.0',
        date: '2026-08-21',
        title: 'Cuatro plantillas nuevas y el kit convertido en un sistema',
        changes: [
          'Nueva plantilla 10 — Plan de Producción Semanal + Control de Mermas: previsión por producto y partida (Lun–Dom), producido vs vendido, merma en % y en euros, y resumen semanal por partida con semáforo.',
          'Nueva plantilla 11 — Ficha de Encargo + Registro de Encargos: ficha imprimible con alérgenos, señal y pendiente, registro mensual, agenda semanal de entregas y aviso RGPD.',
          'Nueva plantilla 12 — Alérgenos de Vitrina (14 UE): matriz de partida con más de 30 productos de pastelería para verificar con tus fichas técnicas, carta de alérgenos, cartel para la tienda y etiquetas de vitrina imprimibles.',
          'Nueva plantilla 13 — Registro de Temperaturas, Recepción de Mercancía y Etiquetas de Elaborado: hoja mensual por equipo con rangos objetivo, control de recepción con criterios de rechazo y etiquetas con vidas útiles orientativas.',
          'Apertura y Cierre del Negocio rediseñado para pastelería con tienda: vitrinas, etiquetado, encargos del día, sobrante y comprobaciones finales de obrador.',
          'Apertura y Cierre de Caja: descuadre diario frente a la Z del TPV en el registro mensual y formatos de moneda.',
          'Eventos y Festivos: campañas de Todos los Santos y comuniones, y cierre post-campaña (sobrante, mermas, qué se vendió).',
          'Referencias cruzadas entre plantillas: cada tarea que remite a una ficha, un registro o un control cita la plantilla por su número.',
          'Columna de marca unificada en las 15 plantillas: «✓ Completada» con desplegable ✓ / — / N/A, resaltado en verde al marcar y total que se recalcula si añades o quitas tareas (antes «Hecha» con total fijo).',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-18',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Casilla de completado unificada: se marca con ✓ en la columna «Hecha» (desplegable) y el total de tareas completadas se calcula solo; la primera columna pasa a numerar las tareas.',
          'Los totales y cálculos se ven también en el móvil y en visores que no recalculan (valores guardados en el fichero).',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Correcciones de un jefe de obrador: amasado corto y temperatura de la masa de croissant, entremets congelados el día anterior para el glaseado, campaña de roscón (venta de la tarde del 5 de enero), torrijas y monas de Pascua en sus fechas reales, Black Friday como fecha variable.',
          'Metadatos, instrucciones y autoría actualizados en los 11 ficheros.',
        ],
      },
      {
        version: '1.0',
        date: '2026-03-21',
        title: 'Lanzamiento',
        changes: [
          '9 plantillas de checklists operativos para pastelería / obrador + 2 bonus (briefing de servicio y calendario anual).',
        ],
      },
    ],
  },
  'guia-dark-kitchen': {
    version: '1.2',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.2',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'El documento y el PDF incluyen una referencia de mercado con su fecha de corte y distinguen los ejemplos históricos del salario mínimo de 2027.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 3 plantillas',
        changes: [
          'Calculadora de viabilidad: corregidos el margen bruto, el EBITDA y el food cost de los escenarios, que se calculaban sobre las celdas equivocadas.',
          'Corregidas etiquetas de la calculadora que Excel abría con error (#¿NOMBRE?): ahora se guardan como texto, no como fórmula rota.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Metadatos y autoría actualizados en los 3 ficheros.',
        ],
      },
    ],
  },
  'guia-panaderia-obrador': {
    version: '1.2',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.2',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'El documento y el PDF incluyen una referencia de mercado con su fecha de corte y distinguen los ejemplos históricos del salario mínimo de 2027.',
        ],
      },
      {
        version: '1.1.1',
        date: '2026-10-25',
        title: 'Guía completa en PDF',
        changes: [
          'La «Guía PDF» del panel es ahora la guía completa, con sus 20 capítulos e idéntica al Word. Si la descargaste antes, vuelve a descargarla.',
          'Word en tamaño A4, con cada capítulo empezando en página nueva y las listas numeradas empezando siempre en 1.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 15 plantillas',
        changes: [
          'Desplegable ✓ / ☐ / N/A en la columna de marca, resaltado en verde al marcar y contador de tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Metadatos y autoría actualizados en los 15 ficheros.',
        ],
      },
    ],
  },
  'guia-pasteleria-obrador': {
    version: '1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1',
        date: '2027-01-01',
        title: 'Revisión salarial de 2027',
        changes: [
          'Actualizada la referencia salarial a 18.004 € brutos anuales a jornada completa en 2027. Comprueba la categoría, el convenio, la jornada y los complementos aplicables a tu equipo. Las hojas de cálculo incorporan la nueva referencia anual.',
        ],
      },
      {
        version: '1.0.1',
        date: '2026-09-12',
        title: 'Revisión de cifras y maquetación',
        changes: [
          'Fondo de maniobra e inversión total unificados entre la calculadora de apertura y el plan financiero: los dos libros publican la misma cifra, y la guía y el business plan la citan igual.',
          'Corregidos el plazo crítico de entrega del equipamiento (nueve semanas) y el punto de equilibrio de caja, que en tres pasajes salía invertido respecto al contable.',
          'Nuevo epígrafe en el capítulo 12 con las tres vías legales del huevo (artículo 9 del RD 1021/2022) y columna «vía legal del huevo» en la carta de apertura.',
          'Bebida en envase reutilizable: para locales de menos de 120 m² la obligación es exigible desde el 1 de enero de 2027, no antes.',
          'Calendario de campañas recalibrado: la producción de roscones de Reyes es coherente con el mix de la carta y enero pasa a ser el mes más alto del año.',
          'Tablas del capítulo 17 y del anexo corregidas (temperaturas y plazos se imprimían como porcentajes), anexo normativo sin numerar como capítulo, fecha de edición en el pie de cada página y sin página en blanco antes del cierre.',
          'Modelo de laminadora corregido (Sammic BE-20) en las tres herramientas que lo citan.',
        ],
      },
      {
        version: '1.0',
        date: '2026-09-10',
        title: 'Lanzamiento',
        changes: [
          'Guía completa en PDF y en DOCX editable: 20 capítulos de criterio para quien va a abrir una pastelería con obrador, del primer local que visitas hasta los primeros noventa días, más un anexo normativo con fecha de corte.',
          '8 herramientas Excel con fórmulas vivas: capacidad de obrador y ficha de visita al local, calculadora del coste de apertura con la comparación de traspaso frente a obra nueva, estacionalidad y picos del año, carta de apertura y escandallo con la hora de obrador imputada, plan financiero a tres años, checklist legal y de licencias con cronograma, checklist de equipamiento y proveedores, y turnos con coste de personal.',
          'Bloque legal de apertura comprobado el 10 de septiembre de 2026: registro sanitario y comunicación autonómica, venta a otros comercios, obrador en vivienda, huevo y temperatura del producto relleno, formación del equipo, envases y desperdicio. Cada dato lleva su norma, su artículo, su enlace y el día en que se comprobó.',
          'Los parámetros legales (temperaturas, plazos, umbrales y tipos) nunca viven dentro de una fórmula: van en casilla editable con su nota y su fecha, y la guía cierra con un anexo que dice qué está vigente, qué está derogado y qué fechas ya sabemos que se mueven.',
          'Ningún libro depende de otro: cero referencias entre ficheros y ninguna casilla de entrada se queda vacía esperando un dato de otro producto — todas traen su valor por defecto declarado como supuesto.',
          'Bonus 1: el business plan modelo relleno con el caso completo, en el formato que pide un banco o una línea de financiación pública, con las cifras cuadradas contra el plan financiero del pack.',
          'Bonus 2: 12 decisiones de apertura resueltas, cada una con su contexto, sus opciones, el criterio, la celda del Excel que la resuelve y la norma con su fecha cuando la hay.',
        ],
      },
    ],
  },
  'guia-chocolateria-obrador': {
    version: '1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1',
        date: '2027-01-01',
        title: 'Revisión salarial de 2027',
        changes: [
          'Actualizada la referencia salarial a 18.004 € brutos anuales a jornada completa en 2027. Comprueba la categoría, el convenio, la jornada y los complementos aplicables a tu equipo. Las hojas de cálculo incorporan la nueva referencia anual.',
        ],
      },
      {
        version: '1.0',
        date: '2026-09-19',
        title: 'Lanzamiento',
        changes: [
          'Guía completa en PDF y en DOCX editable: 20 capítulos de criterio para quien va a abrir una chocolatería artesanal con obrador, del primer local que visitas hasta los primeros noventa días, más un anexo normativo con fecha de corte.',
          '9 libros de Excel con fórmulas vivas: capacidad de obrador y clima con la ficha de visita al local, calculadora del coste de apertura con la comparación de traspaso frente a obra nueva, sensibilidad al precio del cacao, carta de apertura y escandallo por molde y tanda, vida útil de rellenos y rotación, campañas y valle del año, plan financiero a tres años, checklist legal y de licencias con el bloque del cacao, y checklist de equipamiento y proveedores de cobertura.',
          'Bloque legal de apertura comprobado el 12 de septiembre de 2026: registro sanitario y comunicación autonómica, suministro a otros minoristas, denominaciones legales del chocolate, cadmio y analíticas, la norma europea de deforestación aplicada al cacao, formación del equipo, envases y desperdicio. Cada dato lleva su norma, su artículo, su enlace y el día en que se comprobó.',
          'Los parámetros legales (temperaturas, plazos, umbrales y tipos) nunca viven dentro de una fórmula: van en casilla editable con su nota y su fecha, y la guía cierra con un anexo que dice qué está vigente, qué está derogado y qué fechas ya sabemos que se mueven.',
          'Ningún libro depende de otro: cero referencias entre ficheros y ninguna casilla de entrada se queda vacía esperando un dato de otro producto — todas traen su valor por defecto declarado como supuesto.',
          'Bonus 1: el business plan modelo relleno con el caso completo, en el formato que pide un banco o una línea de financiación pública, con las cifras cuadradas contra el plan financiero del pack.',
          'Bonus 2: 12 decisiones de apertura resueltas, cada una con su contexto, sus opciones, el criterio, la celda del Excel que la resuelve y la norma con su fecha cuando la hay.',
        ],
      },
    ],
  },
  'guia-churreria-chocolateria': {
    version: '1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1',
        date: '2027-01-01',
        title: 'Revisión salarial de 2027',
        changes: [
          'Actualizada la referencia salarial a 18.004 € brutos anuales a jornada completa en 2027. Comprueba la categoría, el convenio, la jornada y los complementos aplicables a tu equipo. Las hojas de cálculo incorporan la nueva referencia anual.',
        ],
      },
      {
        version: '1.0',
        date: '2026-10-03',
        title: 'Lanzamiento',
        changes: [
          'Guía completa en PDF y en DOCX editable: 16 capítulos de criterio para quien va a abrir una churrería-chocolatería, del primer local que visitas hasta los primeros noventa días, más un anexo normativo con fecha de corte.',
          '8 libros de Excel con fórmulas vivas: producción, hora punta y ficha de visita al local; calculadora del coste de apertura con la comparación de traspaso frente a obra nueva; carta de apertura y escandallo por kilo de masa; aceite de fritura, coste y cambio; temporada, franjas del día y ferias; plan financiero a tres años; checklist legal, licencias y fritura; y turnos, plantilla y madrugada.',
          'Bloque legal de apertura con su fecha de corte: régimen de apertura (declaración responsable de la actividad y obras con proyecto aparte), salida de humos y fuego de aceite, registro sanitario, alérgenos y aceite compartido, aceite usado, formación del equipo, nocturnidad y convenio. Cada dato lleva su norma, su artículo, su enlace y el día en que se comprobó.',
          'Los parámetros legales (plazos, umbrales y tipos) nunca viven dentro de una fórmula: van en casilla editable con su nota y su fecha, y la guía cierra con un anexo que dice qué está vigente y qué fechas ya sabemos que se mueven.',
          'Los libros se rellenan en el orden que indica la hoja de Instrucciones de cada uno: donde un dato viene de otro libro, es una casilla editable con su valor por defecto y una fila de cuadre que te avisa si te alejas del origen. Ninguna fórmula apunta a otro fichero.',
          'Bonus 1: el business plan modelo relleno con el caso completo de ejemplo, en el formato que pide un banco o una línea de financiación pública, con las cifras cuadradas contra el plan financiero del pack.',
          'Bonus 2: 12 decisiones de apertura resueltas, cada una con su contexto, sus opciones, el criterio, la celda del Excel que la resuelve, el veredicto del caso de ejemplo y el umbral para elegir lo contrario.',
        ],
      },
    ],
  },
  'manual-chef-ejecutivo': {
    version: '1.0',
    updated: '2026-09-06',
    entries: [
      {
        version: '1.0',
        date: '2026-09-06',
        title: 'Lanzamiento',
        changes: [
          'Manual completo en PDF y en DOCX editable: 20 capítulos de criterio para quien dirige una cocina — brigada y partidas, producción, estandarización de platos, seguridad alimentaria, prevención de riesgos y desarrollo de carta.',
          '7 herramientas Excel con fórmulas vivas: cuadro de mando de cocina, planificación de producción semanal, ficha técnica de proceso, brigada con puestos y evaluación, desarrollo de carta y control de calidad, banquetes y comidas testigo, y auditoría interna de cocina.',
          'Bloque legal de cocina comprobado el 6 de septiembre de 2026: temperaturas, alérgenos, vida útil, comidas testigo y prevención de riesgos, cada uno con su norma, su artículo, su enlace y la fecha en que se comprobó.',
          'Los parámetros legales (temperaturas, plazos, umbrales y objetivos) nunca viven dentro de una fórmula: van en casillas editables con su nota y su fecha, y la herramienta de auditoría trae una hoja de estado normativo con fecha de corte.',
          'Ningún libro depende de otro: cero referencias entre ficheros, para que puedas renombrar carpetas o abrir uno suelto sin que se rompa nada.',
          'Bonus: 12 situaciones resueltas en cocina, cada una con qué NO hacer, protocolo, norma aplicable, herramienta del pack y el guion literal de la conversación cuando la hay.',
        ],
      },
    ],
  },
  'manual-manager-restaurante': {
    version: '1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1',
        date: '2027-01-01',
        title: 'Revisión salarial de 2027',
        changes: [
          'Actualizada la referencia salarial a 18.004 € brutos anuales a jornada completa en 2027. Comprueba la categoría, el convenio, la jornada y los complementos aplicables a tu equipo.',
        ],
      },
      {
        version: '1.0',
        date: '2026-09-04',
        title: 'Lanzamiento',
        changes: [
          'Manual completo en PDF y en DOCX editable: 20 capítulos de criterio para dirigir un restaurante o un turno — operación del día, personas, números, servicio y cumplimiento legal.',
          '7 herramientas Excel con fórmulas vivas: cuadro de mando semanal, matriz de formación y polivalencia, quejas y reseñas, scorecard de selección, calendario de cumplimiento legal, reuniones con plan de 90 días y auditoría interna de servicio.',
          'Bloque normativo actualizado a 4 de septiembre de 2026, incluida la modificación del convenio estatal de hostelería publicada ese mismo día. Cada tabla legal lleva al pie norma, enlace a la fuente oficial y fecha de verificación.',
          'Los datos normativos (tipos de cotización, topes, plazos y periodicidades) nunca viven dentro de una fórmula: van en casillas editables con su nota y su fecha, y hay una hoja de estado normativo con fecha de corte.',
          'Bonus: 12 situaciones resueltas del manager, cada una con qué NO hacer, protocolo, norma aplicable, herramienta del pack y el guion literal de la conversación cuando la hay.',
        ],
      },
    ],
  },
  'guia-food-cost-ingenieria-menu': {
    version: '1.0',
    updated: '2026-09-03',
    entries: [
      {
        version: '1.0',
        date: '2026-09-03',
        title: 'Lanzamiento',
        changes: [
          'Guía completa en PDF y en DOCX editable: 20 capítulos de método para escandallar, poner precio y decidir qué hacer con cada plato de la carta.',
          '8 herramientas Excel con fórmulas vivas: ficha de escandallo, rendimiento y mermas, precio objetivo multi-método, matriz de carta, simulador multicanal, carta de bebidas, cuadro de mando de prime cost y plan de acción de 90 días.',
          'El IVA por canal (sala, para llevar y delivery) va en casillas editables de los libros, con la base legal citada en la guía: cambias el tipo y todo se recalcula.',
          'Bonus: 12 ejercicios resueltos paso a paso, con los mismos platos de ejemplo que las herramientas.',
        ],
      },
    ],
  },
  'guia-restaurante-casual': {
    version: '1.2',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.2',
        date: '2027-01-01',
        title: 'Edición 2027 · Mercado y presupuesto de personal',
        changes: [
          'La ficha inicial del documento explica cómo contrastar la demanda local con el Directorio Central de Empresas del INE, con datos a 1 de enero de 2026.',
          'El PDF y el Word separan los sueldos brutos de cocina y sala del coste para la empresa. Se indica cómo aplicar el SMI de 2027 y comprobar el convenio.',
        ],
      },
      {
        version: '1.1.1',
        date: '2026-10-25',
        title: 'Guía completa en PDF',
        changes: [
          'La «Guía PDF» del panel es ahora la guía completa, con sus 20 capítulos e idéntica al Word. Si la descargaste antes, vuelve a descargarla.',
          'Word en tamaño A4, con cada capítulo empezando en página nueva y las listas numeradas empezando siempre en 1.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 15 plantillas',
        changes: [
          'Cash-flow: corregido el margen de contribución mensual.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Metadatos, instrucciones y autoría actualizados en los 15 ficheros.',
        ],
      },
    ],
  },
  'guia-restaurante-gastronomico': {
    version: '1.2',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.2',
        date: '2027-01-01',
        title: 'Edición 2027 · Mercado y presupuesto de personal',
        changes: [
          'La ficha inicial del documento explica cómo contrastar la demanda local con el Directorio Central de Empresas del INE, con datos a 1 de enero de 2026.',
          'El PDF y el Word separan los sueldos brutos de cocina y sala del coste para la empresa. Se indica cómo aplicar el SMI de 2027 y comprobar el convenio.',
          'El Excel de turnos compara los sueldos con 18.004 € brutos anuales a jornada completa y ajusta la referencia a la jornada de cada puesto.',
        ],
      },
      {
        version: '1.1.1',
        date: '2026-10-25',
        title: 'Guía en PDF igual que el Word',
        changes: [
          'La «Guía PDF» del panel se genera ahora desde el Word: los mismos 22 capítulos, con cada capítulo en página nueva.',
          'Word en tamaño A4, con cada capítulo empezando en página nueva y las listas numeradas empezando siempre en 1.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 18 plantillas',
        changes: [
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Metadatos, instrucciones y autoría actualizados en los 18 ficheros.',
        ],
      },
    ],
  },
  'guia-restaurante-japones': {
    version: '1.2',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.2',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'El documento y el PDF incluyen una referencia de mercado con su fecha de corte y distinguen los ejemplos históricos del salario mínimo de 2027.',
        ],
      },
      {
        version: '1.1.1',
        date: '2026-10-25',
        title: 'Guía completa en PDF',
        changes: [
          'La «Guía PDF» del panel es ahora la guía completa, con sus 20 capítulos e idéntica al Word. Si la descargaste antes, vuelve a descargarla.',
          'Word en tamaño A4, con cada capítulo empezando en página nueva y las listas numeradas empezando siempre en 1.',
          'Normativa de anisakis actualizada al Real Decreto 1021/2022: congelación a −20 °C durante al menos 24 horas o a −35 °C durante al menos 15 horas, en la guía y en el manual de operaciones.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 15 plantillas',
        changes: [
          'Cash-flow: corregido el margen de contribución mensual.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Metadatos, instrucciones y autoría actualizados en los 15 ficheros.',
        ],
      },
    ],
  },
  'guia-restaurante-mexicano': {
    version: '1.2',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.2',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'El documento y el PDF incluyen una referencia de mercado con su fecha de corte y distinguen los ejemplos históricos del salario mínimo de 2027.',
        ],
      },
      {
        version: '1.1.1',
        date: '2026-10-25',
        title: 'Guía completa en PDF',
        changes: [
          'La «Guía PDF» del panel es ahora la guía completa, con sus 20 capítulos e idéntica al Word. Si la descargaste antes, vuelve a descargarla.',
          'Word en tamaño A4, con cada capítulo empezando en página nueva y las listas numeradas empezando siempre en 1.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 15 plantillas',
        changes: [
          'Cash-flow: corregido el margen de contribución mensual.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Metadatos, instrucciones y autoría actualizados en los 15 ficheros.',
        ],
      },
    ],
  },
  'guia-restaurante-nikkei': {
    version: '1.2',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.2',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'El documento y el PDF incluyen una referencia de mercado con su fecha de corte y distinguen los ejemplos históricos del salario mínimo de 2027.',
        ],
      },
      {
        version: '1.1.1',
        date: '2026-10-25',
        title: 'Guía completa en PDF',
        changes: [
          'La «Guía PDF» del panel es ahora la guía completa, con sus 20 capítulos e idéntica al Word. Si la descargaste antes, vuelve a descargarla.',
          'Word en tamaño A4, con cada capítulo empezando en página nueva y las listas numeradas empezando siempre en 1.',
          'Normativa de anisakis actualizada al Real Decreto 1021/2022: congelación a −20 °C durante al menos 24 horas o a −35 °C durante al menos 15 horas, en la guía y en el manual de operaciones.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 15 plantillas',
        changes: [
          'Cash-flow: corregido el margen de contribución mensual.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Metadatos, instrucciones y autoría actualizados en los 15 ficheros.',
        ],
      },
    ],
  },
  'guia-restaurante-peruano': {
    version: '1.2',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.2',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'El documento y el PDF incluyen una referencia de mercado con su fecha de corte y distinguen los ejemplos históricos del salario mínimo de 2027.',
        ],
      },
      {
        version: '1.1.1',
        date: '2026-10-25',
        title: 'Guía completa en PDF',
        changes: [
          'La «Guía PDF» del panel es ahora la guía completa, con sus 20 capítulos e idéntica al Word. Si la descargaste antes, vuelve a descargarla.',
          'Word en tamaño A4, con cada capítulo empezando en página nueva y las listas numeradas empezando siempre en 1.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 15 plantillas',
        changes: [
          'Cash-flow: corregido el margen de contribución mensual.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Metadatos, instrucciones y autoría actualizados en los 15 ficheros.',
        ],
      },
    ],
  },
  // Tienda EN (2026-09-24): Food Cost Kit Pro, primera edición inglesa del contenido 2.1 del
  // Kit de Escandallos Pro (SPEC recipe-costing-kit D14). Textos en inglés: los pinta
  // <ProductChangelog lang="en"/> en src/pages/FoodCostKitDashboard.tsx.
  'food-cost-templates': {
    version: '2.1',
    updated: '2026-09-24',
    entries: [
      {
        version: '2.1',
        date: '2026-09-24',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.1: 13 food cost templates plus 2 bonuses, adapted to the US and the UK.',
          'Examples in US customary units (lb, oz, fl oz), with metric units kept in the drop-down, and a Conversions tab that turns the case, bag and keg prices on your invoice into the unit you use in the recipe.',
          'One Tax rate cell on every recipe cost card, 0% by default because US menu prices are pre-tax; enter 20% for UK VAT or 10% for Australian GST.',
          'Target food cost ranges for 10 venue types in the Menu Pricing Calculator, with gross profit and GP % shown next to food cost on every cost card.',
          'Every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  'kit-escandallos': {
    version: '2.1',
    updated: '2026-09-24',
    entries: [
      {
        version: '2.1',
        date: '2026-09-24',
        title: 'Test de rendimiento y lista de precios',
        changes: [
          'Nueva plantilla 12, Test de Rendimiento: pesa una pieza entera y lo que sale al limpiarla (despiece), o una elaboración antes y después de cocinarla (cocción), y obtén la merma real que llevas a tu escandallo, con el valor de los subproductos ya descontado. Calcula también el coste por kg útil, las raciones que salen de la pieza y un factor de coste para repercutir una subida del proveedor sin repetir el test.',
          'Nueva plantilla 13, Lista de Precios de Ingredientes: los ingredientes de todas las fichas del kit en una sola hoja, con proveedor, formato de compra y precio por kg, litro o unidad, y un aviso en rojo cuando un ingrediente sube por encima del umbral que elijas. No actualiza sola las fichas, porque cada plantilla es un archivo independiente: el precio nuevo se copia a cada ficha con Pegado especial → Valores.',
          'Conversiones: filas libres debajo de la tabla en las fichas de escandallo. Una conversión que añadas ahí (una lata, una caja, un manojo) ya la encuentran las fórmulas; antes, lo que se escribía debajo de la tabla no se leía.',
          'Escandallo Estándar: la merma del solomillo del ejemplo deja de ser la genérica de «Carne roja» y pasa a ser la que sale del Test de Rendimiento, con la pieza entera y el cordón aprovechado. El coste del plato y el PVP sugerido del ejemplo suben ligeramente.',
          'Food Truck: la carne picada de la smash burger lleva ahora un 0 % de merma, porque se compra lista y la ficha anota su peso en crudo; lo que pierde en la plancha se mide con el Test de Cocción. El coste por ración del ejemplo baja.',
          'Menú del Día: la rotación semanal muestra el food cost objetivo en su propia celda, y el aviso en rojo de cada día se compara con ella.',
          'Categoría corregida en algunos ingredientes de ejemplo (salsas, coliflor, hinojo). Ningún coste cambia.',
          'Número de versión actualizado a 2.1 en la hoja de instrucciones de cada fichero.',
        ],
      },
      {
        version: '2.0',
        date: '2026-08-22',
        title: 'Motor de escandallo unificado + nuevo bono',
        changes: [
          'Corregido el factor de conversión en las 17 filas con unidad de compra distinta de la unidad de uso: el coste real ya no se calcula ×1.000 de más.',
          'La merma ahora se rellena sola al elegir la categoría del ingrediente (carne, pescado, verdura…), con el estándar de la hoja «Mermas» de cada plantilla.',
          'IVA visible en una celda propia y PVP con IVA calculado aparte del PVP sin IVA.',
          'Hojas protegidas SIN contraseña: sólo las celdas verdes se escriben, las fórmulas no se pueden borrar sin querer. Revisar → Desproteger hoja para tocar el resto.',
          'Food cost objetivo único por libro: se edita en el Resumen y todas las pestañas lo leen de allí, así que ya no hay dos objetivos distintos para el mismo menú.',
          'Zona de foto del plato utilizable de verdad, y todas las hojas con gráfico imprimen la gráfica junto a la tabla.',
          'Menú Degustación amplía a 9 pases: los cinco de siempre con ejemplo y cuatro libres con la rejilla completa, que no cuentan hasta que los rellenas.',
          'Menú del Día: nueva hoja de rotación semanal de lunes a viernes, con el coste, el PVP y el food cost de cada día y la media de la semana.',
          'Cafetería/Brunch: nueva receta de carrot cake escandallada por tanda de 12 raciones, con el coste y el PVP por porción.',
          'Cócteles: nueva hoja «Formatos de Compra» que pasa el precio de la botella de la factura al €/litro que pide el escandallo — y que ahora alimenta directamente el precio de los destilados, el vino y el espumoso.',
          'Pastelería: rendimiento por tanda con coste y PVP POR UNIDAD, que es lo que va a la vitrina, no el total de la receta.',
          'Catering: dos hojas nuevas — la checklist del evento (con desplegable y contador de tareas) y un presupuesto listo para enviar al cliente, sin costes ni margen a la vista.',
          'Catering: el presupuesto se calcula por bloques. El food cost objetivo se aplica sólo a la comida; el personal, el menaje, el transporte y el montaje van a coste más un margen de servicios editable, con mínimo de facturación por evento.',
          'Food Truck: nueva hoja de punto de equilibrio diario — cuántas unidades hay que vender y con qué facturación para cubrir los costes fijos del día.',
          'Calculadora de PVP: nueva fila de delivery con la comisión de la plataforma descontada antes del precio, y columna de multiplicador para calcular a ojo.',
          'Control de Mermas: semáforo OK/ALERTA por categoría y hoja de evolución del desperdicio a 12 semanas con gráfico.',
          'Food cost REAL en cada escandallo: escribe el PVP que ya cobras en carta y la hoja te dice tu food cost de verdad, en rojo si supera tu objetivo. Es el cálculo inverso al PVP sugerido.',
          'Dashboard mensual: se añaden stock inicial y stock final, y el food cost pasa a calcularse sobre el CONSUMO (stock inicial + compras − stock final) en vez de sobre las compras del mes. El gráfico anual y la tabla salen ya dentro del área de impresión.',
          'Bonus de inventario: nueva hoja «Ventas del periodo» que calcula el consumo teórico a partir de lo que vendiste, y el desvío contra el consumo real valorado en euros — la pérdida oculta, en dinero y ordenada de mayor a menor.',
          'Control de Mermas: la columna de referencia pasa a ser el DESPERDICIO sobre la compra (2-8 % según familia), no la merma de despiece. Si venías de la versión anterior, revisa lo que anotabas: la merma de limpieza y despiece ya va dentro del coste del plato, en la hoja «Mermas» de cada escandallo.',
          'Nuevo bono: guía "Controla tu Food Cost en 30 Días" en PDF — plan semana a semana (medir, escandallar, negociar, controlar), tácticas de negociación con proveedores, checklist de cada semana y un caso práctico con las cifras desarrolladas paso a paso.',
          'Número de versión actualizado a 2.0 en la hoja de instrucciones de cada fichero.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 12 ficheros',
        changes: [
          'Calculadora de PVP: corregidas nueve fórmulas que no calculaban.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Metadatos, instrucciones y autoría actualizados en los 12 ficheros.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-03): Restaurant Staff Scheduling Kit Pro, primera edición inglesa del contenido
  // 2.0 del Kit Gestión de Personal (SPEC staff-kit D19: la EN nace en 2.0). Textos en inglés: los pinta
  // <ProductChangelog lang="en"/> en src/pages/RestaurantScheduleKitDashboard.tsx.
  'restaurant-schedule-templates': {
    version: '2.0',
    updated: '2026-10-03',
    entries: [
      {
        version: '2.0',
        date: '2026-10-03',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 7 staff management templates plus 2 bonuses, adapted to the US with notes for the UK.',
          'Restaurant schedule with US shift codes (AM, PM, N, SP for split shifts, DBL for doubles, OFF, V and S), real start and end times on a 12-hour clock, and alerts for shifts over 10 hours, less than 10 hours between shifts (clopening), weeks over 40 hours, days off and minors\' shifts (under 16: no work after 7 PM, 9 PM from June 1 to Labor Day, 29 CFR 570.35; 16-17: state law).',
          'Overtime tracker built on the FLSA 40-hour workweek at 1.5× (the workweek starts on Monday by default, like the schedule, and each copy holds whole workweeks), with an optional daily state threshold (8 hours in California); overtime that was not approved still counts and is paid.',
          'Labor cost calculator with pay periods per year (weekly, biweekly, semimonthly or monthly; biweekly by default) and the employer cost on top of wages as an editable estimate (10% by default: FICA, FUTA/SUTA and workers\' comp; check with your payroll provider).',
          'PTO & vacation planner with an editable entitlement, new hire onboarding with I-9, W-4 and new-hire reporting deadlines, an employee directory that stores only the last 4 digits of the SSN, and a shift handover log with temperatures in °F and a cash count against the Z report.',
          'No currency symbol in the templates (you type amounts in your own currency), UK notes wherever the rules differ (rota, 11-hour rest, 48-hour average week, 5.6 weeks of holiday), and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  'kit-gestion-personal': {
    version: '2.0',
    updated: '2026-08-23',
    entries: [
      {
        version: '2.0',
        date: '2026-08-23',
        title: 'Turnos de noche sin horas negativas, las 4 alertas legales y coste laboral que ya no felicita a la hoja vacía',
        changes: [
          'Cuadrante de Turnos: entran las 4 alertas que faltaban — descanso mínimo de 12h entre jornadas (art. 34.3 ET), descanso semanal (art. 37.1 ET), jornada diaria máxima y horas semanales sobre lo que tiene contratado cada empleado, no un 40h fijo para todos.',
          'Cuadrante Mensual: deja de ser una rejilla en blanco y pasa a calcular horas y avisos por semana, con los nombres enlazados al cuadrante semanal.',
          'Control de Horas Extra: el turno que cruza la medianoche (por ejemplo 23:00 a 07:00) ya no ficha horas negativas, y el turno partido ya cabe en un solo registro gracias a la nueva columna "Pausa".',
          'Si dejas la columna "Horas Contratadas" vacía, la plantilla ya no declara extra la jornada entera: se queda en blanco hasta que la rellenes.',
          'El recargo de la hora extra pasa a ser una celda editable (1,25x por defecto, según tu convenio) y las horas acumuladas del año —que arrastras tú de mes en mes— llevan ahora un semáforo del tope legal de 80h/año (art. 35.2 ET), con las excepciones que no computan en ese tope: fuerza mayor, compensadas con descanso y horas complementarias del contrato a tiempo parcial.',
          'Coste Laboral Mensual: la cotización a la Seguridad Social (33% por defecto) y las pagas extra prorrateadas pasan a celdas editables, así que el coste por hora ya tiene en cuenta tu convenio real.',
          'El semáforo de coste laboral compara tu ratio con el umbral de tu tipo de negocio (fast casual, casual, fine dining, catering, cafetería o bar), en vez de aprobar a cualquiera por debajo del 30% y suspender a la alta cocina.',
          'Previsión de Plantilla por Servicio y Calculadora de Plantilla Óptima calculan ahora los cubiertos por SERVICIO (no por día completo): para 80 cubiertos/día en un casual, el resultado por defecto son 7 puestos, con el día pico añadiendo el refuerzo real que necesitas ese día.',
          'Planificación de Vacaciones: el calendario pasa de una casilla por mes a una fila por semana con saldo real, calculado desde tus solicitudes aprobadas y con prorrateo automático si el empleado se da de alta a mitad de año.',
          'Nueva hoja "Cobertura": mínimo de personal por turno, aviso cuando coincide temporada alta con ausencias y tabla de sustituciones.',
          'Onboarding Nuevo Empleado: el progreso ya se calcula bien (antes se comía las cabeceras de sección y abría en "4 de 51" con el checklist en blanco) y suma 50 tareas, con el alta en la Seguridad Social antes del inicio de jornada, Contrat@, la copia básica a la RLT y el modelo 145.',
          'Evaluación de Desempeño: la ficha nunca se abre con un error de Excel, la escala admite "N/A" sin penalizar la media y se añade un plan de desarrollo individual con acción formativa, responsable y fecha objetivo.',
          'BONUS Briefing de Cambio de Turno: gana el ARQUEO DE CAJA (fondo inicial, efectivo contado y ventas en efectivo según la lectura Z del TPV, con el descuadre calculado y su tolerancia editable) y las TEMPERATURAS al relevo con validez APPCC — cámara, congelador, vitrina fría y los dos puntos de mantenimiento en caliente—, cada uno con su mínimo y su máximo.',
          'Directorio de Plantilla: capacidad para 30 empleados, columnas de convenio aplicable, carnets (manipulador, PRL) y vencimientos, aviso automático si un empleado es menor de edad, y se elimina el campo de alérgenos propios (dato de salud protegido por el RGPD que no debía pedirse ahí).',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 9 ficheros',
        changes: [
          'Checklist de onboarding: se añade el contador de progreso (el cálculo se corrigió después, en la versión 2.0: contaba las cabeceras de sección como tareas hechas).',
          'Resaltado en verde al marcar y contador de tareas completadas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Metadatos, instrucciones y autoría actualizados en los 9 ficheros.',
        ],
      },
    ],
  },
  // Tienda EN (2026-09-25): Restaurant Inventory Kit Pro, primera edición inglesa del contenido 2.0
  // del Kit de Inventario (SPEC restaurant-inventory-kit D21). Textos en inglés: los pinta
  // <ProductChangelog lang="en"/> en src/pages/RestaurantInventoryKitDashboard.tsx.
  'restaurant-inventory-templates': {
    version: '2.0',
    updated: '2026-09-25',
    entries: [
      {
        version: '2.0',
        date: '2026-09-25',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 7 restaurant inventory templates plus 2 bonuses, adapted to the US and the UK.',
          'The same 10 foodservice categories in all 9 templates and the same 16 units in the 7 that list products, with US customary units (lb, oz, gal, qt) in the examples and metric units kept in the drop-down.',
          'Receiving log in degrees Fahrenheit with the FDA Food Code 2022 limits for 15 product families, and FIFO tracking that tells use-by from best-by dates.',
          'Neutral tax: rates per category at 0% by default and an editable breakdown, so it works for US sales tax and UK VAT. No currency symbol in the templates: you type amounts in your own currency.',
          'Sample data with 50 US items and 6 sample vendors, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-03): Gastro Pro Prompts eBook, primera edición inglesa del eBook de prompts
  // (SPEC pro-prompts-ebook-en). Textos en inglés: los pinta <ProductChangelog lang="en"/> en
  // src/pages/ProPromptsLibraryEn.tsx.
  'ai-prompts-for-restaurants': {
    version: '1.0',
    updated: '2026-10-03',
    entries: [
      {
        version: '1.0',
        date: '2026-10-03',
        title: 'First English edition',
        changes: [
          'First English edition of the eBook: 300 prompts in 3 blocks and 33 sections, written for restaurants and hospitality in the US, the UK and beyond.',
          'Every agent recommendation uses the names of the AI Chef Pro agents in English; where there is no English agent, the prompt points to a general-purpose model such as ChatGPT or Gemini.',
          'No currency or country hard-coded: prices, taxes and regulations are placeholders you fill in with your own (for example, the allergen rules that apply where you operate).',
          'Both bonuses in English: the Prompt Engineering Guide (Word) and the Templates + Cheat Sheet (Excel).',
          'This dashboard with 76 more prompts in 10 categories, ready to copy.',
        ],
      },
    ],
  },
  'kit-inventario': {
    version: '2.0',
    updated: '2026-08-23',
    entries: [
      {
        version: '2.0',
        date: '2026-08-23',
        title: 'Categorías unificadas, fórmulas reales y plantillas coherentes entre sí',
        changes: [
          'Las 10 categorías de la hostelería iguales en las 9 plantillas: cárnicos, pescados, lácteos, verduras/frutas, secos/granos, congelados, bebidas alcohólicas, bebidas no alcohólicas, limpieza y otros (antes había tres formas distintas de nombrarlas según el fichero).',
          'Inventario de Stock Diario: las 50 filas de ejemplo llevan ahora la categoría, la unidad de compra y el par level real de cada producto — nueva columna de precio por unidad, valoración de tu stock y un Resumen con el valor total y por categoría.',
          'Fichas de Proveedores: la comparativa de precios ya te dice quién es el proveedor más barato de cada producto, con CIF/NIF, nº de RGSEAA y fecha de homologación.',
          'Pedidos de Compra: el IVA se aplica solo —primero busca el producto y, si no lo encuentra, aplica el de su categoría, porque el arroz va al 4 % y el aceite al 10 % aunque compartan categoría—, el desplegable de proveedores sale de la hoja Proveedores del propio fichero, te avisa si el pedido no llega al mínimo del proveedor y el historial queda enlazado al pedido en curso.',
          'Recepción de Mercancías: pasa de ser una checklist en blanco a calcular la diferencia entre lo pedido y lo recibido —y su valor en euros, que es lo que le reclamas al proveedor—, comparar la temperatura contra el rango legal de cada familia (por arriba y por abajo: un pescado a -20 °C venía congelado) y avisarte en rojo si hay que rechazar. Si la familia no tiene límite en la tabla legal, lo dice en vez de darte un visto bueno que no puede sostener.',
          'Control de Mermas: el coste por categoría y el dashboard mensual ya suman de verdad, con una celda para tus compras del mes y un Plan de Acción con 5 causas típicas precargadas.',
          'FIFO y Caducidades: semáforo de 5 estados (antes 3) que distingue "caducado, retirar" de "consumo preferente vencido, revísalo antes de decidir" y de "urgente, se sirve hoy" —es el que impide tirar una conserva buena—, con la cantidad y el valor en riesgo de cada lote, seis lotes de ejemplo para que la hoja abra funcionando, y un Mapa de Almacén con 11 zonas: los productos de limpieza salen del economato de los alimentos y los huevos dejan de mandarse a la cámara.',
          'Análisis de Costes de Compras: nueva hoja de Evolución Mensual, el Top 20 avisa cuando un producto sube más de un 5 % de precio, y el Dashboard de KPIs calcula el food cost sobre lo que consumes (no sobre lo que compras) y el coste por cubierto.',
          'BONUS Inventario Rápido Mensual: ahora sí calcula tu consumo real del mes, no solo el stock contado.',
          'BONUS Calculadora de Punto de Pedido: el coste de pedido, el % de almacenamiento y el factor de vida útil son celdas editables (antes iban fijos dentro de la fórmula), y la cantidad a pedir no supera nunca ni lo que tu producto aguanta sin caducar ni tu stock máximo. El punto de pedido que calcula es exactamente el par level del inventario: los dos ficheros dan el mismo número.',
          'Ninguna línea sin precio se suma como si fuera gratis: toda división y todo cálculo de coste avisa en vez de fallar o mentir.',
          'Semáforos de color reales (antes eran solo un emoji dentro del texto) en inventario, recepción, mermas, FIFO y en el Dashboard de KPIs de costes, que ahora tiene columna de Estado y objetivos que puedes cambiar tú.',
          'Un solo juego de datos de ejemplo en los nueve ficheros: los mismos productos, los mismos precios y los mismos seis proveedores. Antes había dos directorios de proveedores inventados que no coincidían entre sí.',
          'Todas las hojas se entregan protegidas sin contraseña, también las que son solo fórmulas y las tablas de referencia: un clic ya no borra el resumen del inventario ni la tabla legal de temperaturas.',
          'Número de versión actualizado a 2.0 en la hoja de instrucciones de cada fichero.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Mejoras de formato e impresión (A4) en los 9 ficheros',
        changes: [
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Metadatos, instrucciones y autoría actualizados en los 9 ficheros.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-03): Restaurant Financial Plan Kit Pro, primera edición inglesa del contenido
  // 2.0 del Kit Plan Financiero (SPEC financial-kit D20: la EN nace en 2.0). Textos en inglés: los pinta
  // <ProductChangelog lang="en"/> en src/pages/RestaurantFinancialPlanKitDashboard.tsx.
  'restaurant-financial-plan-templates': {
    version: '2.0',
    updated: '2026-10-03',
    entries: [
      {
        version: '2.0',
        date: '2026-10-03',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 8 financial planning templates plus 2 bonuses, adapted to the US with notes for the UK.',
          'Revenue excluding sales tax in every template except the cash flow forecast, which works with cash: sales tax collected and remitted quarterly (an 8% example rate you replace with your state and local rate), payroll taxes deposited the following month and employee withholding shown on its own line.',
          'Startup costs & capex budget with a recoverable tax column (0 in the US, 20% VAT in the UK) and straight-line depreciation by useful life in years (build-out 10, kitchen equipment 7, furniture 7, technology 5, all editable).',
          'Lender & Investor Summary with IRR, NPV and payback on the project cash flows, an SBA 7(a)-style example loan (10 years, optional interest-only period), the DSCR calculated on the full loan payment and checked against 1.25× (the usual lender target; the SBA floor depends on the transaction and the current SOP), and a collateral sheet.',
          'KPI dashboard with benchmarks for US full-service restaurants as editable kit estimates (labor 30% / 35%, occupancy 6% / 10%, GOP 21% / 16%), occupancy (rent) % evaluated with its own traffic light, annual sales per sq ft and RevPASH per seat-hour.',
          'Pre-opening checklist with 54 tasks in 7 phases and the US steps: business entity, EIN, seller\'s permit, business license, health permit, liquor license, workers\' comp and payroll registrations.',
          'No currency symbol in the templates (you type amounts in your own currency), area in square feet, US date format, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-04): Food Truck Business Plan Kit, primera edición inglesa del contenido 2.2 del plan-negocio-food-truck
  // (SPEC business-plans-en D20: la EN nace en 2.2). Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  'food-truck-business-plan': {
    version: '2.2',
    updated: '2026-10-04',
    entries: [
      {
        version: '2.2',
        date: '2026-10-04',
        title: 'First English edition',
        changes: [
          'First English edition of the plan, built from content version 2.2: a 10-section business plan in Word, an Excel financial model with 9 sheets and an opening checklist, adapted to the US with notes for the UK.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story.',
          'Revenue and costs excluding sales tax in the P&L; the 12-month cash flow includes the sales tax you collect and remits it quarterly (an 8% example rate you replace with your state and local rate), with no input tax credit on purchases in the US.',
          'Payroll with employer payroll taxes, 12 monthly salaries a year (the model\'s pay count, not your payroll frequency), a federal and a state or local minimum wage floor, and a 40-hour workweek.',
          'Financing sheet with owner equity and your main loan (bank or SBA 7(a)), amortized in a loan schedule with no interest-only period by default and checked with the DSCR against a 1.25× target; an SBA Microloan, investors and local grants are listed as other sources of funds, not amortized.',
          '68-task startup checklist in 6 phases: LLC or sole proprietorship, EIN, seller\'s permit and business license, health department plan review, mobile food unit permit and commissary agreement, city vending licenses, DMV and fire marshal inspection, staff, marketing and the first 90 days.',
          'No currency symbol in the workbooks (you type amounts in your own currency), US units (pounds and gallons) and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-04): Coffee Shop Business Plan Kit, primera edición inglesa del contenido 2.2 del plan-negocio-cafeteria
  // (SPEC business-plans-en D20: la EN nace en 2.2). Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  'coffee-shop-business-plan': {
    version: '2.2',
    updated: '2026-10-04',
    entries: [
      {
        version: '2.2',
        date: '2026-10-04',
        title: 'First English edition',
        changes: [
          'First English edition of the plan, built from content version 2.2: a 10-section business plan in Word, an Excel financial model with 9 sheets and an opening checklist, adapted to the US with notes for the UK.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story.',
          'Revenue and costs excluding sales tax in the P&L; the 12-month cash flow includes the sales tax you collect and remits it quarterly (an 8% example rate you replace with your state and local rate), with no input tax credit on purchases in the US.',
          'Payroll with employer payroll taxes, 12 monthly salaries a year (the model\'s pay count, not your payroll frequency), a federal and a state or local minimum wage floor, and a 40-hour workweek.',
          'Financing sheet with owner equity and your main loan (bank or SBA 7(a)), amortized in a loan schedule with no interest-only period by default and checked with the DSCR against a 1.25× target; an SBA Microloan, investors and local grants are listed as other sources of funds, not amortized.',
          '75-task opening checklist in 6 phases: LLC, EIN, seller\'s permit and business license, zoning, lease review, building permits, certificate of occupancy and health plan review, build-out and equipment, staff, pre-opening marketing and the first 90 days.',
          'No currency symbol in the workbooks (you type amounts in your own currency), square feet in the plan and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-04): Restaurant Business Plan Kit, primera edición inglesa del contenido 2.2 del plan-negocio-bar-restaurante
  // (SPEC business-plans-en D20 + business-plans-en-2: la EN nace en 2.2). Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  'restaurant-business-plan': {
    version: '2.2',
    updated: '2026-10-04',
    entries: [
      {
        version: '2.2',
        date: '2026-10-04',
        title: 'First English edition',
        changes: [
          'First English edition of the plan, built from content version 2.2: a 10-section business plan in Word, an Excel financial model with 9 sheets and an opening checklist, adapted to the US with notes for the UK.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story.',
          'Revenue and costs excluding sales tax in the P&L; the 12-month cash flow includes the sales tax you collect and remits it quarterly (an 8% example rate you replace with your state and local rate, with its own cell for alcohol served on site), with no input tax credit on purchases in the US.',
          'Payroll with employer payroll taxes, 12 monthly salaries a year (the model\'s pay count, not your payroll frequency), a federal and a state or local minimum wage floor, and a 40-hour workweek. Servers and bartenders are budgeted at a full base wage: no tips and no tip credit in the model.',
          'Startup costs with a Type I hood and fire suppression, a grease interceptor and a liquor license line (non-quota state example: in quota states the license costs much more).',
          'Financing sheet with owner equity and your main loan (bank or SBA 7(a)), amortized with no interest-only period by default and the DSCR checked against a 1.25× target; an SBA Microloan, investors and local grants are listed as other sources of funds, without amortization.',
          '64-task opening checklist in 7 phases: business setup (LLC, EIN, seller\'s permit, business license), location and permits (zoning, lease review and liquor license application, building permits, health plan review), build-out and equipment, staff, marketing and launch, what must be in place before you open (final inspections, liquor license issued and posted, insurance, pest control and music licenses) and the first 90 days.',
          'No currency symbol in the workbooks (you type amounts in your own currency), square feet and gallons, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-04): Bakery Business Plan Kit, primera edición inglesa del contenido 2.2 del plan-negocio-panaderia
  // (SPEC business-plans-en D20 + business-plans-en-2: la EN nace en 2.2). Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  'bakery-business-plan': {
    version: '2.2',
    updated: '2026-10-04',
    entries: [
      {
        version: '2.2',
        date: '2026-10-04',
        title: 'First English edition',
        changes: [
          'First English edition of the plan, built from content version 2.2: a 10-section business plan in Word, an Excel financial model with 9 sheets and an opening checklist, adapted to the US with notes for the UK.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story.',
          'Revenue and costs excluding sales tax in the P&L; the 12-month cash flow includes the sales tax you collect and remits it quarterly (an 8% example rate you replace with your state and local rate), with an editable tax-exempt share for bakery goods sold to go and wholesale for resale, and no input tax credit on purchases in the US.',
          'Payroll with employer payroll taxes, 12 monthly salaries a year (the model\'s pay count, not your payroll frequency), a federal and a state or local minimum wage floor, a 40-hour workweek and the early-morning production shift in the hours check.',
          'Financing sheet with owner equity and your main loan (bank or SBA 7(a)), amortized with no interest-only period by default and the DSCR checked against a 1.25× target; an SBA Microloan, investors and local grants are listed as other sources of funds, without amortization.',
          '66-task opening checklist in 6 phases: business setup (with the health department or state agriculture license and how a commercial bakery differs from a cottage food operation), location and permits (zoning, building and gas permits, oven ventilation and the electrical service), equipment, staff, marketing (wholesale accounts included) and the first 90 days.',
          'No currency symbol in the workbooks (you type amounts in your own currency), square feet and pounds, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-11): Bar Business Plan Kit, primera edición inglesa del contenido 2.2 del plan-negocio-tapas-bar
  // (SPEC business-plans-en-3 D48-D61: la EN nace en 2.2). Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  'bar-business-plan': {
    version: '2.2',
    updated: '2026-10-11',
    entries: [
      {
        version: '2.2',
        date: '2026-10-11',
        title: 'First English edition',
        changes: [
          'First English edition of the plan, built from content version 2.2 and adapted to a neighborhood bar with small plates: a 10-section business plan in Word, an Excel financial model with 9 sheets and an opening checklist, set up for the US with notes for the UK.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story.',
          'Food and beverage sales with their own cost each (food cost and pour cost) and the alcohol share of beverage sales; revenue and costs excluding sales tax in the P&L, and a 12-month cash flow that includes the sales tax you collect and remits it quarterly (an 8% example rate you replace with your state and local rate, with its own cells for alcohol served on site and to go), with no input tax credit on purchases in the US.',
          'Payroll with employer payroll taxes, 12 monthly salaries a year (the model\'s pay count, not your payroll frequency), a federal and a state or local minimum wage floor, and a 40-hour workweek. Bartenders, barbacks and servers are budgeted at a full base wage: no tips and no tip credit in the model.',
          'Startup costs with the bar build, a draft beer system, back-bar coolers, a Type I hood and grease interceptor, and a liquor license line (non-quota state example: in quota states the license costs much more).',
          'Financing sheet with owner equity and your main loan (bank or SBA 7(a)), amortized with no interest-only period by default and the DSCR checked against a 1.25× target; an SBA Microloan, investors and local grants are listed as other sources of funds, without amortization.',
          '73-task opening checklist in 6 phases: business setup (LLC, EIN, seller\'s permit, business license, health permit application), location and licenses (zoning, lease, the liquor license application right after signing, patio and entertainment permits, liquor liability insurance), build-out and equipment, staff (responsible beverage service training included), marketing (distributor accounts and music licenses included) and the first 90 days.',
          'No currency symbol in the workbooks (you type amounts in your own currency), and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-11): Catering Business Plan Kit, edición inglesa (contenido 2.2) del plan-catering-tematico-eventos
  // con otro concepto (SPEC business-plans-en-4 D66-D79: full-service off-site event caterer + calculadora de precios).
  // Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  'catering-business-plan': {
    version: '2.2',
    updated: '2026-10-11',
    entries: [
      {
        version: '2.2',
        date: '2026-10-11',
        title: 'First English edition',
        changes: [
          'First English edition of the plan, built from content version 2.2 for a full-service, off-site event caterer that works from a shared commissary kitchen with a refrigerated van: a 10-section business plan in Word, an Excel financial model with 9 sheets, a pricing calculator and a startup checklist, set up for the US with notes for the UK.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story.',
          'The model runs on events per year, average price per guest (excluding sales tax, service included) and average guests per event, with the break-even measured in events per year. Corporate catering marketplace sales carry their own commission, clients pay after an average number of days you set, and client deposits are not counted, which keeps the cash flow on the cautious side.',
          'Revenue and costs excluding sales tax in the P&L, and a 12-month cash flow that includes the sales tax you collect on the whole catering invoice and remits it quarterly (an 8% example rate you replace with your state and local rate).',
          'Payroll with four roles — owner / executive chef and sales, sous chef, a pool of hourly event staff on W-2 payroll and a prep cook who drives the van — employer payroll taxes, a federal and a state or local minimum wage floor, and a check of the event hours you need against the hours you hire.',
          'Startup costs with a used refrigerated cargo van and its refrigeration unit, your own kitchen equipment, chafing dishes and serving ware, commissary storage, first-year permits and catering software, plus the commissary deposit and rent before opening: no kitchen build-out.',
          'Financing sheet with owner equity and your main loan (bank or SBA 7(a)), amortized with no interest-only period by default and the DSCR checked against a 1.25× target; an SBA Microloan, investors and local grants are listed as other sources of funds, without amortization.',
          'New pricing calculator: from food cost per guest, event staff, rentals and mileage to a price per guest and a quote with service charge, sales tax, deposit and balance, with the gross margin calculated, the voluntary gratuity kept off the price and three example quotes.',
          '68-task startup checklist in 6 phases: business setup (LLC, EIN, seller\'s permit, business license, catering contract, food safety plan), kitchen, van and permits (commissary agreement, county catering permit, temporary event permits, commercial auto, liquor liability), equipment, staff (W-2 event staff, food handler cards, alcohol server certification), marketing and the first 90 days.',
          'No currency symbol in the workbooks (you type amounts in your own currency), and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-25): Pizza Shop Business Plan Kit, edición inglesa del plan-negocio-pizzeria (SPEC business-plans-en-8
  // D133-D153: pizza shop de estilo napolitano con horno de leña, 50 asientos + patio, caso US D137). Textos en inglés: los
  // pinta <ProductChangelog lang="en"/>. Primera versión del producto: '2.2' (numeración de la familia EN, como la Paella).
  'pizza-shop-business-plan': {
    version: '2.2',
    updated: '2026-10-25',
    entries: [
      {
        version: '2.2',
        date: '2026-10-25',
        title: 'First release',
        changes: [
          'First release of the Pizza Shop Business Plan Kit for a Neapolitan-style pizza shop with a wood-fired oven, about 50 seats plus a patio, dine-in, take-out and delivery: a 10-section business plan in Word, an Excel financial model with 9 sheets, a pizza dough and food cost calculator and an 80-task startup checklist, set up for the US with notes for the UK, Canada and Australia.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story, and the plan says plainly that the example is a first-year result with a modest net margin, not the 15-25% that sales pages promise.',
          'The model runs on covers per day, average ticket per cover and days open per year, with the break-even measured in covers per day and checked against the cash you actually need. Sales tax is collected on the whole check and remitted separately.',
          'Payroll for eight people across seven roles, with employer payroll taxes and a federal and a state or local minimum wage floor, plus startup costs that include the wood-fired oven and the hood.',
          'Financing sheet with owner equity and a bank or SBA 7(a) loan, amortized with no interest-only period by default and the DSCR checked against a 1.25× target.',
          'New Pizza Dough & Food Cost Calculator: dough by the batch in grams and baker\'s percentages, traditional Neapolitan ratios as a reference (not a US rule, and following them does not make a pizza VPN-certified), and the food cost, margin and menu price of 8 example pizzas.',
          '80-task startup checklist in 6 phases: business setup, site, hood and permits (zoning, building permit, fire marshal, health permit, beer and wine license), kitchen, oven and health, staff and safety, menu, brand and delivery, and opening day plus your first 90 days.',
          'No currency symbol in the workbooks (you type amounts in your own currency), US units with metric alongside, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-27): Ice Cream Shop Business Plan Kit, edición inglesa del plan-negocio-heladeria (SPEC business-plans-en-10
  // D186-D208: ice cream shop de barrio que hace su helado con base pasteurizada comprada, 20 asientos + patio, caso US D191).
  // Textos en inglés: los pinta <ProductChangelog lang="en"/>. Primera versión del producto: '2.2' (numeración de la familia EN y
  // versión que llevan los docProps de los tres ficheros).
  'ice-cream-shop-business-plan': {
    version: '2.2',
    updated: '2026-10-27',
    entries: [
      {
        version: '2.2',
        date: '2026-10-27',
        title: 'First release',
        changes: [
          'First release of the Ice Cream Shop Business Plan Kit for a neighborhood shop that makes its own ice cream, about 1,000 sq ft with 20 seats plus a patio, scoops, hand-packed pints and ice cream cakes: a 10-section business plan in Word, an Excel financial model with 9 sheets and an 80-task startup checklist, set up for the US with notes for the UK, Canada and Australia.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story, and the plan says plainly that the example nets about 6% in year 1, not the 10-25% that many articles quote.',
          'The model runs on customers per day, average check per person and days open per year, with the break-even measured in customers per day and checked against the cash you actually need. The 12-month cash flow starts in March so that the summer peak and the winter dip are both in the numbers.',
          'Payroll for six roles with employer payroll taxes and a federal and a state or local minimum wage floor, including seasonal part-time scoopers who are rehired every spring, plus startup costs that include the batch freezer, the hardening cabinet and the dipping cabinets.',
          'The example buys a pasteurized base from a licensed dairy; making your own mix is described as a variant. The plan never says that no license is needed: it points you to your state department of agriculture and your health department, and the checklist turns the license decision into a task.',
          'Financing sheet with owner equity and a bank or SBA 7(a) loan, amortized with no interest-only period by default and the DSCR checked against a 1.25× target.',
          '80-task startup checklist in 6 phases: business setup, site and permits, production and health, staff and food safety, brand and menu, and opening and the season (Opening Day, your first 90 days and the winter plan).',
          'No currency symbol in the workbooks (you type amounts in your own currency), US units with metric alongside, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-27): Wedding Venue Business Plan Kit, edición inglesa del plan-negocio-finca-eventos-bodas (SPEC business-plans-en-9
  // D156-D177: wedding & event venue de granero o finca ARRENDADA con exclusive caterer, caso US D160). Textos en inglés: los pinta
  // <ProductChangelog lang="en"/>. Primera versión del producto: '2.2' (numeración de la familia EN y versión que llevan los
  // docProps de los cinco ficheros).
  'wedding-venue-business-plan': {
    version: '2.2',
    updated: '2026-10-27',
    entries: [
      {
        version: '2.2',
        date: '2026-10-27',
        title: 'First release',
        changes: [
          'First release of the Wedding Venue Business Plan Kit for a barn or estate wedding and event venue on a leased property with an exclusive caterer, a hall for 200 seated guests and an outdoor ceremony site: a 10-section business plan in Word, an Excel financial model with 9 sheets, a pricing and quote calculator, venue rental agreement templates and an 84-task startup checklist, set up for the US with notes for the UK, Canada and Australia.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story: 100 events a year averaging 90 guests, $612,000 in year-1 sales, a net of 8.9% in year 1 rising to 14.2% by year 3 and a loan payment covered 1.86 times in the toughest year.',
          'The model runs on events per year, guests per event and revenue per guest, with the venue earning a venue rental fee plus a commission from its exclusive caterer and selling no food or alcohol. The break-even is measured in events and checked against the cash you actually need, and the 12-month cash flow starts in March so that the June and September-October peaks and the winter trough are in the numbers.',
          'Startup costs for a barn conversion on a leased property (architect and code consultant drawings, the conditional use permit, sprinklers, ADA restrooms, the caterer\'s prep kitchen), with notes on what can double a line. The plan asks for a lease whose term with extension options matches the loan term, an option to buy or a right of first refusal, the landlord\'s consent and a lease contingent on the permit.',
          'Pricing and quote calculator by client, event type, season and day of the week, with a guest minimum, extras, sales tax, payment schedule, estimated caterer commission and a cancellation schedule, plus three worked examples.',
          'Three editable agreement templates (couples and private events, corporate clients, exclusive caterer) with a retainer, a cancellation schedule with a rebooking credit and a booking contingent on permits: templates, not legal advice, to be reviewed by a local attorney.',
          'Financing sheet with owner equity and a bank or SBA 7(a) loan, amortized with no interest-only period by default and the DSCR checked against a 1.25× target.',
          '84-task startup checklist in 6 phases: business setup, zoning and permits, build-out and equipment, staff and caterer, brand and bookings, and the season and events.',
          'No currency symbol in the workbooks (you type amounts in your own currency), US units with metric alongside, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-28): Coffee Cart Business Plan Kit, edición inglesa del plan-negocio-cafeteria-movil-eventos (SPEC
  // business-plans-en-11 D216-D235: coffee catering company con espresso cart + portable espresso bar en remolque cerrado, caso US).
  // Textos en inglés: los pinta <ProductChangelog lang="en"/>. Primera versión del producto: '2.2' (numeración de la familia EN y
  // versión que llevan los docProps de los cinco ficheros). Cifras = cifras_caso.json (medidas en el libro).
  'coffee-cart-business-plan': {
    version: '2.2',
    updated: '2026-10-28',
    entries: [
      {
        version: '2.2',
        date: '2026-10-28',
        title: 'First release',
        changes: [
          'First release of the Coffee Cart Business Plan Kit for a coffee catering company with an espresso cart and a portable espresso bar towed in an enclosed trailer: a 10-section business plan in Word, an Excel financial model with 9 sheets, a pricing calculator, a coffee catering service agreement template and a 68-task startup checklist, set up for the US with notes for the UK, Canada and Australia.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story: 170 events a year averaging 95 guests at $12.60 per guest, $203,490 in year-1 sales, a net of 9.9% in year 1 and a loan payment covered 2.58 times in the toughest year.',
          'The model runs on events per year, guests per event and revenue per guest, with weekday corporate events as the volume, weddings and private parties as the ticket, and festivals and farmers markets paid by the guest as an extra. The break-even is measured in events and checked against the cash you actually need, and the 12-month cash flow starts in March so that the summer dip is in the numbers.',
          'Startup costs line by line (the cart, the portable bar, two espresso machines, four grinders, the trailer, the mobile food unit plan review and an inverter generator), with a table comparing a cart, a trailer and a truck.',
          'Pricing calculator from cost per drink to a quote per guest and per service hour, with 110V, 220V or generator, barista pay, travel, sales tax, a retainer, a cancellation schedule and three example quotes.',
          'Coffee catering service agreement template with a retainer applied to the price, a cancellation schedule with a rebooking credit and an annex for corporate clients and festivals: a template, not legal advice, to be reviewed by a local attorney.',
          'Financing sheet with owner equity and a bank or SBA 7(a) loan, amortized and checked against a 1.25× DSCR target.',
          '68-task startup checklist in 6 phases: business setup, permits and commissary, equipment and supplies, hiring baristas, brand and bookings, and your first events.',
          'No currency symbol in the workbooks (you type amounts in your own currency), US units with metric alongside, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-29): Taco Shop Business Plan Kit, edición inglesa del plan-negocio-taqueria (SPEC business-plans-en-12:
  // counter-service taqueria con trompo, 30 asientos + patio de 12, caso US). Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  // Primera versión del producto: '2.2' (numeración de la familia EN). Cifras = cifras_caso.json (medidas en el libro).
  'taco-shop-business-plan': {
    version: '2.2',
    updated: '2026-10-29',
    entries: [
      {
        version: '2.2',
        date: '2026-10-29',
        title: 'First release',
        changes: [
          'First release of the Taco Shop Business Plan Kit for a counter-service taqueria with a trompo for al pastor, about 30 seats plus a patio, a salsa bar, dine-in, take-out and delivery: a 10-section business plan in Word, an Excel financial model with 9 sheets, a taco cost and trompo yield calculator and an 80-task startup checklist, set up for the US with notes for the UK, Canada and Australia.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story: 115 covers a day at a $17.50 average check for 308 days, $619,850 in year-1 sales and a modest net margin, not the 15-25% that sales pages promise.',
          'The model runs on covers per day, average check per cover and days open per year, with the break-even measured in covers per day and checked against the cash you actually need. Sales tax is collected on the whole check and remitted separately.',
          'Payroll with employer payroll taxes and a federal and a state or local minimum wage floor, plus startup costs that include the Type I hood and fire suppression, the vertical broilers and the walk-in cooler.',
          'Financing sheet with owner equity and a bank or SBA 7(a) loan, amortized with no interest-only period by default and checked against a 1.25× DSCR target.',
          'New Taco Cost & Trompo Yield Calculator: the weight of the cone, the marinade, the cooking loss and the ounces per taco in pounds and ounces with metric beside them, the tacos per cone, corn tortillas bought or made from masa harina with their break-even, and the food cost, margin and menu price of ten items. Every starting value is a kit estimate, editable, and there is a cell for your county\'s cook temperature.',
          '80-task startup checklist in 6 phases: business setup, hood, gas and permits (zoning, building permit, fire marshal, health permit, beer and wine license), kitchen, trompo and health, staff, training, safety and allergens, menu, brand, delivery and suppliers, and opening day plus your first 90 days.',
          'No currency symbol in the workbooks (you type amounts in your own currency), US units with metric alongside, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-31): Sushi Restaurant Business Plan Kit, edición inglesa del plan-negocio-sushi-bar (SPEC business-plans-en-14:
  // neighborhood sushi restaurant con sushi bar de 10 taburetes y 30 plazas en mesa, abre 6 días, caso US). Textos en inglés: los pinta
  // <ProductChangelog lang="en"/>. Primera versión del producto: '2.2' (numeración de la familia EN). Cifras = cifras_caso.json y
  // cifras_calculadora.md (medidas en los libros).
  'burger-restaurant-business-plan': {
    version: '2.2',
    updated: '2026-10-31',
    entries: [
      {
        version: '2.2',
        date: '2026-10-31',
        title: 'First release',
        changes: [
          'First release of the Burger Restaurant Business Plan Kit for a counter-service smash burger restaurant with take-out and marketplace delivery: a 10-section business plan in Word, an Excel financial model with 9 sheets, a smash burger patty, fries and costing calculator and an 80-task startup checklist, set up for the US with notes for the UK.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story: 195 covers a day at a $16.50 average check for 360 days, $1,158,300 in year-1 sales, a $382,704 total investment and a net margin of 7.6% in year 1.',
          'The model runs on covers per day, average check per cover and days open per year, with the break-even measured in covers per day and checked against the cash you actually need. Sales tax is collected on the whole check and remitted separately.',
          'Counter-service payroll with grill cooks, a fry and prep cook, a shift lead and counter crew on W-2, employer payroll taxes and a federal and a state or local minimum wage floor, plus startup costs that include the Type I hood and UL 300 fire suppression, the flat-top griddles and the fryers.',
          'Financing sheet with owner equity and a bank or SBA 7(a) loan, amortized with no interest-only period by default and checked against a 1.25× DSCR target.',
          'New Smash Burger Patty, Fries & Costing Calculator: the cost per usable pound of beef bought ground or ground in house, the balls you get per pound, the frozen or fresh fries and the fryer oil, and the food cost, suggested price and margin of 14 products dine-in, on take-out and on a marketplace. A smash burger travels worse than it eats in the room, so the combo margin falls from $12.07 dine-in to $9.12 through a marketplace. Every starting value is a kit estimate, editable.',
          '80-task startup checklist in 6 phases: business setup, hood and permits, beef and health (cooking to 155 °F for 17 seconds, grinding and allergens), staff and allergens, menu, brand and delivery, and opening day plus your first 90 days.',
          'No currency symbol in the workbooks (you type amounts in your own currency), US units, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  'sushi-restaurant-business-plan': {
    version: '2.2',
    updated: '2026-10-31',
    entries: [
      {
        version: '2.2',
        date: '2026-10-31',
        title: 'First release',
        changes: [
          'First release of the Sushi Restaurant Business Plan Kit for a neighborhood sushi restaurant with a sushi bar in view, 40 seats, take-out and marketplace delivery: a 10-section business plan in Word, an Excel financial model with 9 sheets, a fish, sushi rice and costing calculator and an 80-task startup checklist, set up for the US with notes for the UK.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story: 115 covers a day at a $32.50 average check for 310 days, $1,158,625 in year-1 sales and a modest net margin of 8.5% in year 1.',
          'The model runs on covers per day, average check per cover and days open per year, with the break-even measured in covers per day and checked against the cash you actually need. Sales tax is collected on the whole check and remitted separately.',
          'Payroll for a restaurant open Tuesday through Sunday, with a head sushi chef, servers on W-2 with tips on top, employer payroll taxes and a federal and a state or local minimum wage floor, plus startup costs that include the Type I hood and fire suppression, the refrigerated sushi case, the gas rice cookers and a -4 °F freezer with a temperature logger.',
          'Financing sheet with owner equity and a bank or SBA 7(a) loan, amortized with no interest-only period by default and checked against a 1.25× DSCR target.',
          'New Sushi Fish, Rice & Costing Calculator: the cost per usable pound of whole salmon, salmon fillet and tuna saku and whether breaking down the whole fish pays off, the sushi rice per pound of raw rice and the nigiri it makes, and the food cost, suggested price and margin of 14 products dine-in, on take-out and on a marketplace. Every starting value is a kit estimate, editable.',
          '80-task startup checklist in 6 phases: business setup, hood and permits, raw fish and health (parasite destruction records, the consumer advisory, TPHC or a variance for the sushi rice), staff and allergens, menu, brand and delivery, and opening day plus your first 90 days.',
          'No currency symbol in the workbooks (you type amounts in your own currency), US units, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-29): Rotisserie Chicken Restaurant Business Plan Kit, edición inglesa del plan-negocio-polleria (SPEC business-plans-en-13:
  // counter-service rotisserie chicken restaurant estilo peruano, 40 plazas, abierto 7 días, caso US). Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  // Primera versión del producto: '2.2' (numeración de la familia EN). Cifras = cifras_caso.json (medidas en el libro).
  'rotisserie-chicken-restaurant-business-plan': {
    version: '2.2',
    updated: '2026-10-29',
    entries: [
      {
        version: '2.2',
        date: '2026-10-29',
        title: 'First release',
        changes: [
          'First release of the Rotisserie Chicken Restaurant Business Plan Kit for a counter-service rotisserie chicken restaurant, Peruvian style, with two gas rotisseries, about 40 seats, take-out, marketplace delivery and whole-chicken pre-orders: a 10-section business plan in Word, an Excel financial model with 9 sheets, a chicken yield, rotisserie and costing calculator and an 80-task startup checklist, set up for the US with notes for the UK, Canada and Australia.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story: 130 covers a day at a $17.50 average check for 360 days, $819,000 in year-1 sales and a modest net margin of about 7%, not the 15-25% that sales pages promise.',
          'The model runs on covers per day, average check per cover and days open per year, with the break-even measured in covers per day and checked against the cash you actually need. Sales tax is collected on the whole check and remitted separately.',
          'Payroll for a shop open 7 days, with employer payroll taxes and a federal and a state or local minimum wage floor, plus startup costs that include the Type I hood and fire suppression, the rotisseries and the walk-in cooler.',
          'Financing sheet with owner equity and a bank or SBA 7(a) loan, amortized with no interest-only period by default and checked against a 1.25× DSCR target.',
          'New Rotisserie Chicken Yield & Costing Calculator: the weight and price of the bird, the marinade, the holding waste and the cooked yield in pounds and ounces, the birds per load and your capacity for the Sunday peak, and the food cost, margin and menu price of nine items with the margin at the counter, on pickup and pre-orders, and on a marketplace. Every starting value is a kit estimate, editable.',
          '80-task startup checklist in 6 phases: business setup, hood, gas and permits (zoning, building permit, fire marshal, health permit, beer and wine license), rotisserie and health, staff and allergens, menu, brand and pre-orders, and opening day plus your first 90 days.',
          'No currency symbol in the workbooks (you type amounts in your own currency), US units with metric alongside, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-24): Paella Catering Business Plan Kit, edición inglesa (contenido 2.2) del plan-negocio-paellero-eventos
  // con otro concepto (SPEC business-plans-en-7 D114-D132: live paella caterer que cocina en el evento desde una commissary +
  // calculadora de paelleras, arroz y precio por invitado). Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  // Las cifras no salen aquí: nada que confirmar con la F2 salvo los conteos (8 menu styles, 68 tareas).
  'paella-catering-business-plan': {
    version: '2.2',
    updated: '2026-10-24',
    entries: [
      {
        version: '2.2',
        date: '2026-10-24',
        title: 'First English edition',
        changes: [
          'First English edition of the plan, built from content version 2.2 for a live paella caterer that cooks giant paellas in front of the guests in 26- to 36-inch paella pans over 3-ring propane burners, with salad and bread, preps the sofrito, the stock and the seafood at a commissary and adds drop-off paella and a premium seafood-and-tapas line: a 10-section business plan in Word, an Excel financial model with 9 sheets, a pricing calculator and a startup checklist, set up for the US with notes for the UK.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story, and the plan says plainly that the example is a full-time owner-operator with a second paella chef on weekends, not a typical first year.',
          'The model runs on events per year, average price per guest (excluding sales tax, with staffing and the service charge included) and average guests per event, with the break-even measured in events per year. Corporate catering marketplace bookings carry their own fee, and client deposits are not counted, which keeps the cash flow on the cautious side.',
          'Revenue and costs excluding sales tax in the P&L, and a 12-month cash flow that includes the sales tax you collect on the whole invoice and remits it quarterly (an 8% example rate you replace with your state and local rate).',
          'Payroll with four roles — the owner as paella chef and in sales, a part-time lead cook who works as second paella chef, hourly event staff (servers and buffet attendants) and a part-time prep cook who drives the van, all on W-2 payroll — employer payroll taxes, a federal and a state or local minimum wage floor, and a check of the event hours you need against the hours you hire.',
          'Startup costs with paella burners and stands, eight paella pans, a propane and fire-safety kit, commissary prep and storage, a used cargo van with upright cylinder racks, permits and certifications, smallwares and paella tools, and the event setup (a canopy for the cooking station, a handwashing station, coolers and insulated food carriers), plus commissary rent with equipment storage: no storefront.',
          'Financing sheet with owner equity and your main loan (bank or SBA 7(a)), amortized with no interest-only period by default and the DSCR checked against a 1.25× target; an SBA Microloan, investors and local grants are listed as other sources of funds, without amortization.',
          'New pricing calculator: three packages (drop-off paella, live paella party and full-service live paella) and a tapas hour switch, from your paella style, guests, ounces of uncooked rice per guest, ingredient prices, propane and staff hours to the pans for the size you pick, a price per guest and a quote with service charge, sales tax, a 50% deposit and the balance, with the margin calculated and the voluntary gratuity kept off the price; a Paella Yield & Pan Sizing table with the Food Code minimum in its own column, a Shopping List by Guest Count and three example quotes.',
          "68-task startup checklist in 6 phases: business setup (LLC, EIN, seller's permit, business license, catering contract), propane and permits (written commissary agreement, your county on cooking at the event, fire marshal, propane cylinders in the van, shellstock tags), equipment, staff (W-2, ServSafe Manager and food handler cards), marketing and the first 90 days.",
          'No currency symbol in the workbooks (you type amounts in your own currency), US units with metric alongside, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-24): BBQ Catering Business Plan Kit, edición inglesa (contenido 2.2) del plan-negocio-parrillero-
  // asador-eventos con otro concepto (SPEC business-plans-en-6 D96-D113: off-site BBQ caterer con smoker trailer desde una
  // commissary + calculadora de libras de carne por invitado). Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  // Las cifras no salen aquí: nada que confirmar con la F2 salvo los conteos (13 cortes, 68 tareas).
  'bbq-catering-business-plan': {
    version: '2.2',
    updated: '2026-10-24',
    entries: [
      {
        version: '2.2',
        date: '2026-10-24',
        title: 'First English edition',
        changes: [
          'First English edition of the plan, built from content version 2.2 for a full-service, off-site BBQ caterer that smokes brisket, pulled pork, ribs, chicken and sausage in the commissary yard, holds them hot in insulated carriers and hot boxes, serves a staffed buffet with a carving station and takes the smoker trailer to weddings and premium events as a paid live pit on site: a 10-section business plan in Word, an Excel financial model with 9 sheets, a pricing calculator and a startup checklist, set up for the US with notes for the UK.',
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story, and the plan says plainly that the example is a full-time operator with a pit cook, not a typical first year.',
          'The model runs on events per year, average price per guest (excluding sales tax, with staffing and the service charge included) and average guests per event, with the break-even measured in events per year. Corporate catering marketplace bookings carry their own fee, and client deposits are not counted, which keeps the cash flow on the cautious side.',
          'Revenue and costs excluding sales tax in the P&L, and a 12-month cash flow that includes the sales tax you collect on the whole invoice and remits it quarterly (an 8% example rate you replace with your state and local rate).',
          'Payroll with four roles — the owner as pitmaster and in sales, a pit cook, hourly event staff (servers, buffet attendants, carvers) and a part-time prep cook who drives the van, all on W-2 payroll — employer payroll taxes, a federal and a state or local minimum wage floor, and a check of the event hours you need against the hours you hire.',
          'Startup costs with a new smoker trailer and its upfit, a live-fire rig, commissary storage, a used cargo van and its upfit, permits and certifications, smallwares and pit tools, and holding and service equipment, plus commissary rent with trailer parking: no storefront, and the owner\'s own truck tows the trailer.',
          'Financing sheet with owner equity and your main loan (bank or SBA 7(a)), amortized with no interest-only period by default and the DSCR checked against a 1.25× target; an SBA Microloan, investors and local grants are listed as other sources of funds, without amortization.',
          'New pricing calculator: three packages (drop-off, full-service BBQ buffet and live-fire premium) and a live pit on site switch, from ounces of cooked meat per guest, your meat mix and raw prices, yield, sides, wood, staff hours and mileage to a price per guest and per pound of cooked meat and a quote with service charge, sales tax, a 50% deposit and the balance, with the margin calculated and the voluntary gratuity kept off the price; a Meat Yield & Smoke Schedule with the Food Code minimum and the quality target in separate columns, a Shopping List by Guest Count and three example quotes.',
          "68-task startup checklist in 6 phases: business setup (LLC, EIN, seller's permit, business license, catering contract), pits, fire and permits (written commissary agreement, your county on smoking at the event, fire marshal, DMV, commercial auto and inland marine), equipment, staff (W-2, ServSafe Manager and food handler cards), marketing and the first 90 days.",
          'No currency symbol in the workbooks (you type amounts in your own currency), US units with metric alongside, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-13): Mobile Bar Business Plan Kit, edición inglesa (contenido 2.2) del plan-negocio-cocteleria-
  // eventos con otro concepto (SPEC business-plans-en-5 D81-D95: dry hire mobile bar + calculadora de precios).
  // Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  'mobile-bar-business-plan': {
    version: '2.2',
    updated: '2026-10-13',
    entries: [
      {
        version: '2.2',
        date: '2026-10-13',
        title: 'First English edition',
        changes: [
          "First English edition of the plan, built from content version 2.2 for a dry hire mobile bar (the host buys the alcohol; the bar brings the bartenders, mixers, garnishes, ice and cups) with a converted bar trailer and a portable bar: a 10-section business plan in Word, an Excel financial model with 9 sheets, a pricing calculator and a startup checklist, set up for the US with notes for the UK.",
          'The figures in the Word plan are the ones in the example Excel model, so the two documents tell the same story, and the plan says plainly that the example sits in the upper quarter of the market.',
          'The model runs on events per year, average price per guest (excluding sales tax and alcohol) and average guests per event, with the break-even measured in events per year. Gig marketplace bookings carry their own fee, and client deposits are not counted, which keeps the cash flow on the cautious side.',
          'Revenue and costs excluding sales tax in the P&L, and a 12-month cash flow that includes the sales tax you collect on the whole invoice and remits it quarterly (an 8% example rate you replace with your state and local rate).',
          'Payroll with four roles — owner and lead bartender, a part-time second-crew lead bartender, hourly event bartenders and barbacks, all on W-2 payroll — employer payroll taxes, a federal and a state or local minimum wage floor, and a check of the event hours you need against the hours you hire.',
          'Startup costs with a used bar trailer and its conversion, wrap and bar facade, a portable bar, an inverter generator, glassware and coolers, permits and server certifications, plus a storage unit with trailer parking: no alcohol inventory and no storefront.',
          'Financing sheet with owner equity and your main loan (bank or SBA 7(a)), amortized with no interest-only period by default and the DSCR checked against a 1.25× target; an SBA Microloan, investors and local grants are listed as other sources of funds, without amortization.',
          "New pricing calculator: three bar packages (full and limited bar in dry hire, and a licensed full bar), from staff hours, mixers, garnish, ice, cups and mileage to a price per guest and a quote with service charge, sales tax, deposit and balance, with the gross margin calculated and the voluntary gratuity kept off the price; a drinks and shopping list for the host, 10 signature cocktail specs in oz (with ml) and three example quotes.",
          "68-task startup checklist in 6 phases: business setup (LLC, EIN, seller's permit, business license, dry hire service agreement), trailer and permits (your state's alcohol rules in writing, county health department, venue requirements, DMV, general and liquor liability, workers' comp), equipment, staff (W-2 bartenders and barbacks, alcohol server certification), marketing and the first 90 days.",
          'No currency symbol in the workbooks (you type amounts in your own currency), and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-15): Food Cost + Menu Engineering Guide, edición inglesa (contenido 1.0) de la
  // guia-food-cost-ingenieria-menu (SPEC guia-food-cost-en). Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  'food-cost-menu-engineering-guide': {
    version: '1.0',
    updated: '2026-10-15',
    entries: [
      {
        version: '1.0',
        date: '2026-10-15',
        title: 'First English edition',
        changes: [
          'First English edition of the guide, set up for the US with notes for the UK, Canada and Australia: 20 chapters in PDF and editable DOCX to cost recipes, price the menu and decide what to do with every dish.',
          '8 Excel tools with live formulas: recipe cost card, yield and trim loss, menu pricing calculator, menu engineering matrix, multichannel repricing simulator, beverage menu and beverage cost, prime cost dashboard and a 90-day action plan.',
          'Tax rates live in editable cells and ship at 0%, because US menu prices are pre-tax: enter 20% for UK VAT or 10% for Australian GST to see the printed price including tax. The guide explains when the tax on your purchases is a cost and when you reclaim it.',
          'Examples in US units (lb, oz, fl oz), with bottles in milliliters as on the label; no currency symbol in the workbooks, so you type amounts in your own currency, and every sheet set up to print on US Letter paper.',
          'Bonus: 12 solved exercises step by step, with the same example dishes as the tools, plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-17): How to Open a Pastry Shop, edición inglesa (contenido 1.0) de la guia-pasteleria-obrador
  // (SPEC guia-pasteleria-en). Textos en inglés: los pinta <ProductChangelog lang="en"/>.
  'how-to-open-a-pastry-shop': {
    version: '1.0',
    updated: '2026-10-17',
    entries: [
      {
        version: '1.0',
        date: '2026-10-17',
        title: 'First English edition',
        changes: [
          'First English edition of the guide, set up for the US with notes for the UK, Canada and Australia: 20 chapters and a regulatory appendix updated in October 2026, in PDF and editable DOCX, to decide everything before you open a pastry shop with its own production kitchen.',
          'Permits explained for the US: your retail food permit instead of FDA registration, when wholesale brings FDA registration back, and the cottage food route from home, with four example states (California, Texas, New York and Florida).',
          '8 Excel tools with live formulas: kitchen capacity and site visit checklist, startup cost calculator, seasonal peaks planner, opening menu and recipe costing, 3-year financial plan, permits and licenses checklist, equipment and suppliers checklist, and staff schedule with labor cost.',
          'Square feet, °F and US pay rules (12 pay periods; payroll taxes, workers\' comp and benefits on top of base pay); prices before sales tax, sales tax rates in editable cells at 0% by default, and every sheet set up to print on US Letter paper.',
          'Bonuses: the Sample Business Plan for a Pastry Shop, filled in with the full case (DOCX), and 12 Opening Decisions, Solved (PDF and DOCX), plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },
  'restaurant-checklist-templates': {
    version: '2.0',
    updated: '2026-10-17',
    entries: [
      {
        version: '2.0',
        date: '2026-10-17',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 9 checklist templates plus 2 bonuses with 491 restaurant tasks already written, adapted to the US with notes for the UK.',
          'US roles and areas (line cook, prep cook, server, bartender, porter, front of house, patio), due-by times on a 12-hour clock and initials on every task; the counter on each checklist leaves out the tasks marked N/A.',
          'Food safety in °F under the FDA Food Code 2022: 41 °F cold holding, 0 °F freezers, 135 °F hot holding, 7-day date marking, parasite destruction for fish served raw (−4 °F for 7 days) and the 9 major allergens.',
          'Contracted services for the US on the Quarterly & Annual sheet: pest control, hood cleaning on the NFPA 96 schedule, the hood fire-suppression system every 6 months, fire extinguishers (OSHA), refrigeration by an EPA 608 technician, backflow test, grease trap and used cooking oil.',
          'Cash drawer count in US bills and coins (with quarter and dime rolls), starting bank, card tips kept out of sales and over/short against the POS Z report; a holiday calendar with 22 US dates, from the Super Bowl to New Year\'s Eve.',
          'Every sheet set up to print on US Letter paper, plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },
  'bar-checklist-templates': {
    version: '2.0',
    updated: '2026-10-18',
    entries: [
      {
        version: '2.0',
        date: '2026-10-18',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 9 checklist templates plus 2 bonuses with 342 bar tasks already written, adapted to the US with notes for the UK.',
          'US bar roles and areas (head bartender, bartender, barback, cocktail server, bar station, stockroom, patio), due-by times on a 12-hour clock and initials on every task; the counter on each checklist leaves out the tasks marked N/A.',
          'Responsible alcohol service: 21+ and ID checks, no service to visibly intoxicated guests, last call and closing time checked against your state\'s ABC/liquor authority, responsible-service training (TIPS, ServSafe Alcohol) where your state requires it, and Challenge 25 for the UK.',
          'Draft beer at 38 °F with the CO₂ pressure set by your draft tech or distributor, beer lines cleaned every 2 weeks and an acid clean every 3 months (Brewers Association); ice handled as food under the FDA Food Code (scoop or tongs, never the glass) and wine temperatures in °F.',
          'Contracted services for a US bar on the Quarterly & Annual sheet: pest control, fire extinguishers (OSHA), hood cleaning on the NFPA 96 schedule if you have a kitchen, gas and patio heaters, draft system service, refrigeration by an EPA 608 technician, music licensing (ASCAP, BMI, SESAC, GMR), liquor license and patio permit renewals.',
          'Cash drawer count in US bills and coins (with quarter and dime rolls), starting bank, card tips kept out of sales and over/short against the POS Z report; a bar events calendar with 23 US dates, from Mardi Gras and St. Patrick\'s Day to Thanksgiving Eve and New Year\'s Eve, with a UK note.',
          'Every sheet set up to print on US Letter paper, plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },
  'coffee-shop-checklist-templates': {
    version: '2.0',
    updated: '2026-10-18',
    entries: [
      {
        version: '2.0',
        date: '2026-10-18',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 9 checklist templates plus 2 bonuses with 500 coffee shop and brunch tasks already written, adapted to the US with notes for the UK.',
          'US coffee shop roles and areas (shift lead, barista, baker, server, busser / runner; espresso bar, front of house, patio, kitchen, pastry case), due-by times on a 12-hour clock and initials on every task; the counter on each checklist leaves out the tasks marked N/A.',
          'Espresso bar in barista terms: dial in with a test shot (25–30 s, 25–30 ml, about 1 fl oz), group heads purged, a daily backflush with espresso machine detergent and descaling per the manufacturer; grinder burrs by pounds ground and water hardness (GH/KH) on the Quarterly & Annual sheet.',
          'Food safety under the FDA Food Code: open milk and the refrigerated pastry case at 41 °F or below, 7-day date marking, no bare-hand contact with ready-to-eat food, ice handled as food (scoop, never the glass) and allergen labels with the 9 major allergens (14 noted for the UK).',
          'Contracted services for a US coffee shop on the Quarterly & Annual sheet: pest control, hood cleaning on the NFPA 96 schedule if you cook under a hood, fire extinguishers (OSHA), refrigeration by an EPA 608 technician, the espresso tech, insurance and POS / sales tax settings; the daily inventory uses US units and flags REORDER below your minimum.',
          'Cash drawer count in US bills and coins, starting bank and over/short against the POS Z report; a coffee shop calendar with 22 US dates, from King cake season to National Coffee Day, Thanksgiving pie orders and holiday catering, plus 5 rows for your own and a UK note. Mimosas at brunch only with a license, 21+ with ID.',
          'Every sheet set up to print on US Letter paper, plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },  'catering-checklist-templates': {
    version: '2.0',
    updated: '2026-10-18',
    entries: [
      {
        version: '2.0',
        date: '2026-10-18',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 9 checklist templates plus 2 bonuses with 347 catering and event tasks already written, adapted to the US with notes for the UK.',
          'US catering roles and areas (event chef, banquet captain, server / event runner, bartender; commissary, transport, setup, breakdown, office), BEOs and guaranteed counts, due-by times on a 12-hour clock; the counter on each checklist leaves out the tasks marked N/A.',
          'Food safety off-site under the FDA Food Code: hot food at 135 °F or above and cold at 41 °F or below when loading, every 30 minutes on the road, on the buffet and at unloading; time as a public health control (served within 4 hours, then discarded; cold food up to 6 hours if it never passes 70 °F); chafing dishes hold, they do not reheat (165 °F first); leftovers cooled by the rule or discarded; parasite destruction for fish served raw; buffet signs and tray cards with the 9 major allergens (14 noted for the UK).',
          'Venue setup with a temporary food establishment permit where required, a portable handwashing station, the venue\'s and fire marshal\'s open-flame rules for chafing fuel and tents; open bar under the license your state requires, 21+ with ID and responsible-service training (TIPS, ServSafe Alcohol).',
          'A Quarterly & Annual sheet for the commissary: pest control, hood cleaning (NFPA 96), fire extinguishers (OSHA) and hood suppression, vehicle registration, commercial auto insurance and county permits, refrigeration by an EPA 608 technician, food handler cards and a Certified Food Protection Manager, insurance with the COI, I-9 and W-4, and sales tax settings.',
          'The money for each event in US dollars: deposit, event settlement with the sales tax rate you enter applied to the taxable subtotal, balance due and an OVERDUE status, a billing log for 25 events and an optional cash bar count; a mandatory service charge is kept apart from the gratuity: what you pay out of it to staff is wages (IRS Rev. Rul. 2012-18).',
          'A busy season calendar with 22 US dates, from Super Bowl Sunday and wedding season to July 4 cookouts, Thanksgiving and holiday parties, plus a UK note. Every sheet set up to print on US Letter paper, plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },
  'pizza-shop-checklist-templates': {
    version: '2.0',
    updated: '2026-10-18',
    entries: [
      {
        version: '2.0',
        date: '2026-10-18',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 9 checklist templates plus 2 bonuses with 373 pizza shop tasks already written, adapted to the US with notes for the UK.',
          'US pizza shop roles and areas (pizza maker, line cook, shift manager, server, delivery driver, dishwasher / prep; pizza oven station, make line, apps & pasta, front of house, patio, delivery), due-by times on a 12-hour clock and initials on every task; the counter on each checklist leaves out the tasks marked N/A.',
          'Wood-fired and deck ovens in °F (750–840 °F for Neapolitan, 570 °F for Roman-style), preheat and cool-down per the manufacturer, the hood on before the fire and the ash removed cold into a metal container with a lid; the closing order fixed so the oven is left to cool first and the alarm and lock-up come last.',
          'Food safety under the FDA Food Code: walk-in at 41 °F or below and freezer at 0 °F or below, the make line and cold-fermented dough at 41 °F or below, opened mozzarella date-marked for 7 days, raw meat stored apart, thawing in the walk-in, house-made sauce cooled by the two-stage rule and reheated to 165 °F, slices held at 135 °F or tossed at 4 hours, a menu advisory for raw-egg desserts and the 9 major allergens (wheat is one; 14 noted for the UK).',
          'Delivery with third-party apps (DoorDash, Uber Eats, Grubhub): insulated bags with hot food at 135 °F or above and cold items apart at 41 °F or below, a delivery target under 30 minutes and every order checked against the ticket.',
          'A Quarterly & Annual sheet for a US pizza shop: pest control, hood, duct and chimney cleaning under NFPA 96 (inspected monthly with a solid-fuel oven), a wood-fired oven check, fire extinguishers (OSHA) and hood suppression, gas, refrigeration by an EPA 608 technician (make line included), water, used cooking oil, insurance (with hired and non-owned auto if drivers use their own cars) and POS / sales tax settings with the delivery app integrations.',
          "Cash drawer count in US bills and coins, starting bank and over/short against the POS Z report; a pizza shop calendar with 22 US dates, from Super Bowl Sunday, March Madness and Lent Fridays to Halloween, Thanksgiving Eve and New Year's Eve, plus 5 rows for your own and a UK note. Beer and wine only with a license, 21+ with ID.",
          'Every sheet set up to print on US Letter paper, plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },
  'pastry-shop-checklist-templates': {
    version: '2.0',
    updated: '2026-10-24',
    entries: [
      {
        version: '2.0',
        date: '2026-10-24',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 413 pastry shop tasks already written in 9 checklists and the pre-shift huddle, 4 logs ready to fill in and 2 bonuses, adapted to the US with notes for the UK.',
          'US pastry shop roles and areas (head pastry chef, pastry cook, pastry assistant, counter associate and shift lead; kitchen, ovens, bakery case, counter and walk-ins), who does it and due-by times on a 12-hour clock for a kitchen that starts at 5:00 AM and a shop that opens at 8:00 AM, and a ✓, — or N/A drop-down on every task.',
          'Production and food safety under the FDA Food Code, in °F: bakery cases, anything custard-, cream- or cheese-filled and perishable savory items at 41 °F or below, creams cooled from 135 °F to 70 °F in 2 hours and to 41 °F in 4 more, date marking of 7 days at most (24 hours as the kit\'s quality target for anything made with eggs), mousses made with cooked meringue or pasteurized whites, dough temperatures, proofing and baking in °F, and sanitizer checked with test strips.',
          'Production schedule and waste log with 32 US bakery items in 5 categories (viennoiserie, cakes and pastries, bread, savory, cookies and small cakes), waste cost in your currency and a weekly summary against a waste target you set; leftovers to donate are covered by the Bill Emerson Good Samaritan Food Donation Act.',
          'Cake order form with size in inches, the cake message, the customer\'s allergies with a separate consent, deposit and balance due (a 30–50% deposit as common practice, not law), a US privacy notice and marketing consent under the TCPA and CAN-SPAM, plus a monthly order log, a pickup schedule by time slot and the day\'s order sheet.',
          'Bakery allergen chart with 43 starter items to verify: the 9 major US allergens (FALCPA and the FASTER Act), sulfites and the UK\'s 14, written notice for unpackaged items under FDA Food Code 2022 3-602.12(C) where adopted, a case sign and case labels; a food temperature log by unit, a receiving log with US rejection criteria (41 °F, shell eggs in air at 45 °F), prep labels and a shelf-life chart in °F.',
          "US holidays and events: the holiday season with Three Kings Day and King cake (the baby figurine packed separately), Valentine's Day, Easter, Mother's and Father's Day, celebration cakes for First Communions, graduations and showers, Thanksgiving pies, seasonal staff under the federal rules for minors on bakery machines, and a calendar of 17 key dates and occasions with a UK note.",
          'Cash drawer count in US bills and coins, starting bank and over/short against the POS Z report with a monthly cash log; every sheet set up to print on US Letter paper, plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },
  'chocolate-shop-checklist-templates': {
    version: '2.1',
    updated: '2026-10-24',
    entries: [
      {
        version: '2.1',
        date: '2026-10-24',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.1: 9 checklist templates plus 2 bonuses with 338 chocolate shop tasks already written, adapted to the US with notes for the UK.',
          'US chocolate shop roles and areas (chocolatier, sales associate and shift lead; kitchen, cool room, display case, shop floor and counter), a ✓, — or N/A drop-down on every task, and the counter on each checklist leaves out the tasks marked N/A. The whole-shop checklist comes with who does it and due-by times on a 12-hour clock for a shop that opens mid-morning.',
          "Tempering and molding in °F: the kitchen at 64–68 °F and 50–60% humidity, the cool room at 59–64 °F, the bonbon display case at 60–64 °F, typical curves for dark, milk and white chocolate (your couverture maker's chart rules), molds at 68–72 °F, chilling at 54–57 °F and a shelf-life table by product type.",
          'Food safety under the FDA Food Code: fresh-cream ganache treated as TCS until a lab test of water activity and pH says otherwise (41 °F or below, date marking of 7 days, never in the bonbon case or the cool room), exclusion of staff with vomiting, diarrhea or jaundice, no bare-hand contact with bonbons and samples, one set of tongs per tray, nut and peanut runs last, sanitizer checked with test strips, the written allergen notice for unwrapped items (3-602.12(C), where adopted) and full labels on chocolate wrapped in the shop (3-602.11).',
          "The whole-shop closing checklist in a safe order: the display cases off only once the product is stored, the kitchen temperature logged, a safety check that never unplugs the cool room, the fridges or a melter, HVAC on night mode and the alarm and lock-up last.",
          'A Quarterly & Annual sheet for a US chocolate shop: pest control by a licensed operator, lab tests of water activity and pH for new ganaches and fillings, food handler cards and a certified food protection manager, tempering and panning machine service, refrigeration by an EPA 608 technician, calibration and a legal-for-trade scale, fire extinguishers (OSHA), gas, hood cleaning under NFPA 96 only if you cook with grease, insurance with spoilage coverage, the health permit and any state candy manufacturing license, and the POS and sales tax on candy.',
          "US seasons: the holiday season with Hanukkah gelt, the pre-order deadline and your carrier's shipping cutoff, seasonal staff under the federal limits for minors, Valentine's Day and Easter, plus a 12-month calendar with US dates, from Valentine's Day and Mother's Day to Sweetest Day, National Chocolate Day and Thanksgiving, featured products by month and a UK note; bonbons with alcohol only where state law allows.",
          'Cash drawer count in US bills and coins with sales by the pound (legal-for-trade scale, price per pound, pounds balanced at close) and pre-order deposits rung as deposits; time records under the FLSA in the manager checklist; every sheet set up to print on US Letter paper, plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },
  'ice-cream-shop-checklist-templates': {
    version: '2.0',
    updated: '2026-10-24',
    entries: [
      {
        version: '2.0',
        date: '2026-10-24',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 9 checklist templates plus 2 bonuses with 298 ice cream shop tasks already written, adapted to the US with notes for the UK.',
          'US scoop shop roles and areas (ice cream maker, scooper and shift lead; production, counter, seating area and patio), a ✓, — or N/A drop-down on every task, and the counter on each checklist leaves out the tasks marked N/A. The whole-shop checklist comes with who does it and due-by times on a 12-hour clock for a shop that opens mid-morning.',
          "Production in °F: fats and emulsifiers added while the mix heats, the mix pasteurized at 185 °F for 15 seconds as the kit's target (typical state minimums and your pasteurizer's validated program come first), cooled by the FDA Food Code's two-stage rule and aged at 36–39 °F (never above 41 °F), the draw temperature from your batch freezer maker, pans pre-chilled at −4 °F, hardening and storage at 0 °F or below, yield and overrun (ice cream must weigh at least 4.5 lb per gallon), a shelf-life table in °F and a note on state frozen dessert and dairy licenses.",
          'Counter and food safety under the FDA Food Code: dipping cabinets at 6–10 °F during service and left on at night (never off with product inside; a night setting only if the model has one), scoops in a running-water dipper well or one per flavor, an allergy-order routine (washed hands, fresh gloves, a clean scoop), the 9 major allergens (the UK\'s 14 noted), no bare-hand contact with cones and toppings, samples on single-use tasting spoons, sanitizer checked with test strips, and labels on pints packed ahead for a grab-and-go freezer.',
          "The whole-shop closing checklist in a safe order: the dipping cabinets' night covers and closing temperatures before the register, a safety check that never unplugs a freezer, and the alarm and lock-up last. Weekly upkeep leaves the refrigerant to an EPA 608-certified technician.",
          'A Quarterly & Annual sheet for a US ice cream shop: pest control by a licensed operator, hood and duct cleaning under NFPA 96 only if you cook with grease (waffles, crepes), refrigeration by an EPA 608 technician, thermometer calibration, fire extinguishers (OSHA) with their hydrostatic test, gas and electrical, backflow testing (dipper wells and the ice machine), the health permit and the state frozen dessert license, food handler cards and a certified food protection manager, insurance with equipment breakdown and food spoilage coverage, and the POS and sales tax.',
          "US seasons: peak season from Memorial Day to Labor Day with summer staff (federal hour and equipment limits for 14- and 15-year-olds, work permits by state), pints and quarts to go (sold by weight only on a legal-for-trade scale), the off-season, ice cream catering at 0 °F with product at 10 °F or below on arrival, and a 12-month calendar with US dates, from Valentine's Day and National Ice Cream Day (the third Sunday of July) to Thanksgiving and the holidays, featured flavors by month and a UK note.",
          'Cash drawer count in US bills and coins, starting bank and over/short against the POS Z report; time records under the FLSA in the manager checklist; every sheet set up to print on US Letter paper, plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },
  'hotel-checklist-templates': {
    version: '2.0',
    updated: '2026-10-27',
    entries: [
      {
        version: '2.0',
        date: '2026-10-27',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 17 checklist templates plus 2 bonuses (19 Excel files, 74 sheets) with 636 hotel tasks already written, adapted to the US with notes for the UK.',
          'Every department of a hotel in one kit: breakfast, lunch and dinner buffets, the restaurant, bars and grab-and-go, in-room dining and minibar, banquets and events (BEO), the front desk (AM, PM and night audit shifts, check-in and check-out), concierge and guest experience, housekeeping, public areas, the pool, the patio, preventive maintenance, back office and the spa.',
          'A ✓, — or N/A drop-down on every task, and the counter on each checklist leaves out the tasks marked N/A. Assigned to, due-by and notes are green cells you can edit; every sheet is set up to print on US Letter paper.',
          'Housekeeping for a US hotel: checkout and stayover room cleaning, turndown service, deep cleaning and linen control, with do-not-disturb welfare checks, bed bug inspection when stripping the bed, blood and needle handling under OSHA 1910.1030 and an EPA-registered disinfectant with its contact time.',
          'Food safety under the FDA Food Code in °F (41 °F cold, 135 °F hot), buffet sneeze guards, a clean plate on every trip and buffet supervision, the 9 major allergens (the UK\'s 14 noted) and no glass in the pool area.',
          'Pool and spa logs built on the CDC Model Aquatic Health Code: free chlorine, pH, readings before opening and during the day, records kept 3 years, and your state code first. The spa closing keeps the hot tub filtration and disinfection running 24 hours a day.',
          'A Quarterly & Annual maintenance sheet for a US hotel: pest control, kitchen hood cleaning under NFPA 96, thermometer calibration, water management for Legionella (ASHRAE 188), hot water temperatures, pool and spa water, sprinklers and fire alarm, extinguishers, gas, electrical, elevators and boilers, evacuation drills on every shift and permits.',
          'Daily opening and closing rounds for the F&B outlets and public areas in a safe order, a cash drawer count in US bills and coins with the starting bank and over/short against the POS Z report, time records under the FLSA in the back office, and a 24-date F&B calendar with US dates and a UK note, plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },
  'taco-shop-checklist-templates': {
    version: '2.0',
    updated: '2026-10-31',
    entries: [
      {
        version: '2.0',
        date: '2026-10-31',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 9 checklist templates plus 2 bonuses (11 Excel files, 36 sheets) with 298 taco shop tasks already written, adapted to the US with notes for the UK.',
          'US taqueria roles and areas (shift manager, taquero, griddle cook, tortilla maker, salsa prep cook, counter, delivery driver; kitchen, walk-in, salsa bar, tortilleria, counter, dining area, receiving, storage, office), duties for 6 roles, due-by times on a 12-hour clock and initials on every task; the counter on each checklist leaves out the tasks marked N/A.',
          'The trompo for al pastor: the cone checked as received (0 °F or below frozen, 41 °F or below refrigerated) before it is stacked, the outer layer probed before each carving batch at 145 °F or above (or your county\'s figure if stricter), only the cooked layer carved, carved meat held at 135 °F or above, and the leftover cone and maximum broiler time set by your county.',
          'Food safety under the FDA Food Code in °F: raw salsas, pico de gallo and guacamole at 41 °F or below (or time as a public health control with a written procedure), each salsa timed on and off the salsa bar, restocked in small batches and never topped off; masa from the nixtamal handled as TCS; guisados in the steam table at 135 °F or above, reheated to 165 °F for 15 seconds within 2 hours and cooled by the two-stage rule with 7-day date marking; chicken tinga cooked to 165 °F; raw fish for aguachiles with its parasite-destruction record and the consumer advisory.',
          'Allergens at the salsa bar: the salsa macha (peanuts and/or sesame) separated with its own utensil, flour tortillas (wheat) kept apart from corn, the moles checked, the 9 major allergens (the UK\'s 14 noted), a written allergen notice for unpackaged food, and the blender and molcajete washed, rinsed and sanitized, checked with a test strip.',
          'Nixtamal and tortillas: corn cooked with food-grade lime, the corn mill cleaned and sanitized before and after grinding, the tortilla machine calibrated, the yield from pounds of corn to pounds of masa to tortillas, and purchased tortillas checked at receiving.',
          'Manager, weekly and monthly lists for a US taqueria: orders to your Mexican food distributor, taco costing, tips split by a written tip pool (managers and supervisors don\'t keep tips), time-clock records under the FLSA, mezcal, tequila and beer only with a state license (21+ with ID), gas checks by a licensed professional, hood ducts by a certified contractor (NFPA 96), ice-point thermometer calibration and licensed pest control.',
          "An annual calendar with 27 dates and yearly tasks for a US taco shop, from Three Kings Day, Candelaria and Super Bowl Sunday, Lent Fridays and Cinco de Mayo to Mexican Independence Day, Day of the Dead, Our Lady of Guadalupe, the posadas, Thanksgiving and New Year's Eve, plus 5 rows for your own and a UK note. Every sheet set up to print on US Letter paper, plus the US · UK · Canada · Australia Equivalents Guide.",
        ],
      },
    ],
  },
  'food-truck-checklist-templates': {
    version: '1.1',
    updated: '2026-10-31',
    entries: [
      {
        version: '1.1',
        date: '2026-10-31',
        title: 'First English edition',
        changes: [
          "First English edition of the kit, built from content version 1.1: 9 checklist templates plus 2 bonuses (11 Excel files, one sheet each) with 141 food truck tasks already written, adapted to the US with notes for the UK.",
          "US food truck roles (food truck chef, prep cook, window staff, driver / tech, manager), the time each setup and teardown task takes, and an OK column with a ✓ / — / N/A drop-down that turns the row green on 7 of the checklists.",
          "Setup, teardown and the pre-trip check: parking only in a legal vending spot, the generator outside and away from the window (carbon monoxide), propane cylinders secured with a soapy-water leak test after every swap (NFPA 58), ABC and Class K extinguishers tagged, the hood suppression system every 6 months (NFPA 96), registration with your state DMV and a CDL only at 26,001 lb GVWR or more.",
          "Food safety under the FDA Food Code in °F: cold at 41 °F or below before loading, in transit and on arrival, cooking to 165, 155 or 145 °F, hot holding at 135 °F or time as a public health control, leftovers cooled by the two-stage rule with 7-day date marking, a handwashing sink at 100 °F or above, no bare-hand contact, sanitizer checked with test strips, the 9 major allergens (the UK's 14 noted) and a written allergen notice.",
          "Water and the commissary: potable water from an approved source, a wastewater tank at least 15% larger than the fresh tank and dumped only at the commissary or an approved servicing area, and prep never in a home kitchen.",
          "US permits and events: mobile vending license, mobile food unit health permit and commissary agreement, general liability insurance and a certificate of insurance, business license, seller's permit and EIN, sales tax by vending location, temporary food event permits, and 6 event types from food truck parks to weddings.",
          "Manager, weekly and monthly lists for a US food truck: the route within each city's vending rules, food cost against a 28–35% benchmark, ROI per event, the daily cash reconciliation with a written tip pool (managers and supervisors don't keep tips), food truck apps and a monthly check that every permit is current. Plus a pre-event briefing, a 12-month US calendar of events, menus, maintenance and marketing, every sheet set up to print on US Letter paper, and the US · UK · Canada · Australia Equivalents Guide.",
        ],
      },
    ],
  },
  'bakery-checklist-templates': {
    version: '1.1',
    updated: '2026-10-31',
    entries: [
      {
        version: '1.1',
        date: '2026-10-31',
        title: 'First English edition',
        changes: [
          "First English edition of the kit, built from content version 1.1: 9 checklist templates plus 2 bonuses (11 Excel files, one sheet each) with 135 bread bakery tasks already written, adapted to the US with notes for the UK.",
          "US bakery roles (head baker, baker, bakery assistant, counter staff, manager), the overnight bake shift task by task from 3:00 AM to 2:30 PM on a 12-hour clock, and an OK column with a ✓ / — / N/A drop-down that turns the row green on 7 of the checklists.",
          "Sourdough starter and fermentation: daily 1:1:1 feeding, pH 3.8–4.2, starter at 75–82 °F, the float test, a backup in the refrigerator and the log; dough at 75–79 °F after mixing, bulk time by bakehouse temperature, the windowpane test, a cold retard at 37–41 °F, the final proof and the poke test; fresh yeast at 36–39 °F, poolish and biga, with a column for each reading.",
          "Deck and rack ovens with the process temperatures converted to °F: preheating, the deck checked with an infrared thermometer at 430–500 °F, steam and the damper, and a bake table for 7 breads, from baguette at 465–480 °F to brioche at 355–375 °F.",
          "The shop under the FDA Food Code: labels with name, ingredients, net weight and allergens for everything bagged or boxed on site (3-602.11), a written allergen notice for unwrapped bread where adopted (3-602.12(C)), the 9 major allergens with wheat and sesame, meat empanadas and cream fillings held at 41 °F or 135 °F, gluten-free only under 20 ppm (21 CFR 101.91), organic only under USDA Organic rules and a legal-for-trade scale for sales by weight.",
          "Manager, weekly and monthly lists for a US bread bakery: production planned from sales and orders, waste under 8% (the kit's target), flour quality (protein, ash, falling number), weekly food cost against a 28–35% benchmark, gas ovens serviced by a licensed technician and pest control by a licensed operator.",
          "Seasons and holidays for a US bakery (stollen, panettone and dinner rolls for the holidays, Easter hot cross buns, World Bread Day, Thanksgiving pre-orders) and a 12-month calendar with Mardi Gras king cakes, St. Patrick's soda bread, Rosh Hashanah challah, maintenance and team training. Plus a daily production sheet, every sheet set up to print on US Letter paper, and the US · UK · Canada · Australia Equivalents Guide.",
        ],
      },
    ],
  },
  'seafood-restaurant-checklist-templates': {
    version: '1.1',
    updated: '2026-10-31',
    entries: [
      {
        version: '1.1',
        date: '2026-10-31',
        title: 'First English edition',
        changes: [
          "First English edition of the kit, built from content version 1.1: 9 checklist templates plus 2 bonuses (11 Excel files, one sheet each) with 165 seafood restaurant tasks already written, adapted to the US with notes for the UK.",
          "US seafood restaurant roles (head chef and seafood buyer, fish station, shellfish station, FOH manager, server), opening and closing task by task from 7:00 AM to 11:45 PM on a 12-hour clock, and an OK column with a ✓ / — / N/A drop-down that turns the row green on 7 of the checklists.",
          "The live tank every day: water temperature by species per your supplier and the tank maker, dissolved oxygen, salinity, pH, the filter, mortality and feeding, with a weekly drain, sanitize and refill; a display tank for live molluscan shellfish only with a health department variance and a HACCP plan.",
          "Receiving and traceability under the FDA Food Code in °F: your seafood distributor or dock-to-door supplier, 41 °F cold and 0 °F frozen, shellstock per NSSP rules (45 °F air or 50 °F internal), shellfish only from NSSP-listed shippers with tags kept 90 days, histamine-forming fish rejected if warm, the FDA Seafood List market name, lot traceability and freshness signs.",
          "HACCP with 5 critical control points (receiving, storage, cooking to 145 °F for 15 seconds, the display on drained ice at 41 °F, raw fish with parasite destruction and its 90-day record) and the consumer advisory; allergens with fish and crustacean shellfish as major US allergens and molluscs noted for the UK's 14.",
          "Raw bar and ice display (drained crushed ice, ice every 90 minutes, FIFO, oysters shucked to order with the lot tag kept), manager, weekly and monthly lists (market price items, food cost under 32% as the kit's target, refrigeration by an EPA 608-certified tech, licensed pest control, a written tip pool) and wine pairings for guests 21+ with ID.",
          "US seafood seasons as a guide (dates vary by state: crawfish, soft-shell crabs, wild salmon, lobster, stone and king crab, bay scallops, oysters), key events from Lent Fridays to the Feast of the Seven Fishes, state closures, minimum sizes and IUU seafood. Plus a pre-shift meeting template, a 12-month US calendar, every sheet set up to print on US Letter paper, and the US · UK · Canada · Australia Equivalents Guide.",
        ],
      },
    ],
  },
  'fine-dining-checklist-templates': {
    version: '2.0',
    updated: '2026-10-31',
    entries: [
      {
        version: '2.0',
        date: '2026-10-31',
        title: 'First English edition',
        changes: [
          "First English edition of the kit, built from content version 2.0: 11 checklist templates plus 2 bonuses (13 Excel files, 49 sheets) with 477 fine dining tasks already written, adapted to the US with notes for the UK.",
          "A US fine dining brigade (executive chef, sous chef, chefs de partie on the hot line and in garde manger, creative pastry chef, sommelier, maître d' and tasting menu servers), a counter on every checklist that leaves out the tasks marked N/A, and whole-restaurant and cash drawer files with who does it and a due-by time on a 12-hour clock.",
          "The modernist kitchen under the FDA Food Code in °F: a safe start-up (hood first, then the gas check), walk-ins at 41 °F or below and freezers at 0 °F or below, raw or undercooked fish with parasite destruction (−4 °F for 7 days or −31 °F), its 90-day record and the consumer advisory (citrus acid does not replace freezing), the sous vide egg at 145 °F, sous vide stored in the bag only with a HACCP plan or variance, cooling from 135 °F to 70 °F within 2 hours and to 41 °F within 4 more, 7-day date marking, microgreens washed under running water and the 9 major allergens (the UK's 14 noted).",
          "Tasting menu mise en place by lead time with a plating bible course by course, menu development and R&D with 3 test iterations and recipe documentation, and a freezer shelf-life table at 0 °F.",
          "A Quarterly & Annual sheet of contracted services for a US restaurant: licensed pest control, hood and duct cleaning (NFPA 96), gas, refrigeration by an EPA 608-certified tech, probes calibrated at 32 °F, extinguishers (OSHA) and hood suppression, fire alarm (NFPA 72) and emergency lighting (NFPA 101), insurance, FLSA time records and Form I-9, the POS and sales tax, and permit renewals.",
          "Sommelier and wine pairing with a non-alcoholic pairing and signature cocktails only under your license for guests 21+ with ID; the chef's table, pop-ups and wine dinners with private dinners confirmed in writing and a mandatory service charge billed as business revenue, not a tip (IRS Rev. Rul. 2012-18); food photography, social media and the guides (Michelin Guide in the cities it covers, the 50 Best lists, OAD, James Beard Awards).",
          "A cash drawer count by US bill and coin with the starting bank, the POS Z report and an automatic over/short, plus a monthly cash log; a pre-shift meeting template and a 12-month US calendar of menu changes, key dates, star ingredients and demand. Every sheet set up to print on US Letter paper, plus the US · UK · Canada · Australia Equivalents Guide.",
        ],
      },
    ],
  },
  'ghost-kitchen-checklist-templates': {
    version: '2.0',
    updated: '2026-10-18',
    entries: [
      {
        version: '2.0',
        date: '2026-10-18',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 9 checklist templates plus 2 bonuses with 331 ghost kitchen tasks already written, adapted to the US with notes for the UK.',
          'US ghost kitchen roles and areas (line cooks, hot and cold station cooks, packer, app manager, shift manager, dishwasher / prep; kitchen, packing, driver pickup, office and storage), due-by times on a 12-hour clock and initials on every task; the counter on each checklist leaves out the tasks marked N/A.',
          'Delivery with third-party apps (DoorDash, Uber Eats, Grubhub): order tablets, every brand turned on and off in each app, orders accepted in under 30 seconds, menus, 86s and allergens in each app listing, refunds, reviews, sales by brand and app, and app commissions by plan (some cities, such as New York and San Francisco, cap them). The whole-site checklist in a safe order: brands go live only once the tablets, printers and prep times are checked, and at close they go off before the alarm and the lock-up.',
          "Food safety under the FDA Food Code: hot food held at 135 °F or above until it is packed and cold food at 41 °F or below, in separate bags until pickup; chicken to 165 °F, ground beef to 155 °F for 17 seconds and fish to 145 °F for 15 seconds, checked with a probe; raw fish for poke and sushi only if it was frozen to kill parasites (−4 °F for 7 days or −31 °F plus 15 hours) or the supplier states it in writing, with a consumer advisory on the app listing; sushi rice at 41 °F, under time as a public health control or acidified with a variance and a HACCP plan; cooling by the two-stage rule, reheating to 165 °F, date marking, sanitizer checked with test strips, and the 9 major allergens (the UK's 14 noted, before the order and at delivery).",
          "Tamper-evident seals on every delivery bag (required in California for ready-to-eat food picked up by an app's driver; elsewhere, check local rules), allergen orders labeled and kept apart on the pickup shelf, and a brand launch checklist with the health permit and each brand's trade name (DBA) where the state requires it.",
          'A Quarterly & Annual sheet for a US ghost kitchen: pest control, hood and duct cleaning under NFPA 96 (quarterly for a high-volume kitchen that cooks all day, semiannual if moderate), fire extinguishers (OSHA) with their hydrostatic test and hood suppression, gas, refrigeration by an EPA 608 technician, used fryer oil pickup by a licensed recycler, cardboard and plastic pickup by a hauler, thermometer calibration, insurance with products coverage, and the delivery app contracts, commissions and sales tax (marketplace facilitator rules vary by state). Fryer oil filtered and changed the way the fryer maker says, with no blanket temperature.',
          "Cash drawer count in US bills and coins, starting bank and over/short against the POS Z report; a daily inventory of 32 items in lb, qt, each and sets with par levels, packaging for each brand included; a delivery calendar with 22 US dates, from Super Bowl Sunday, March Madness and Cinco de Mayo to football season, Thanksgiving, holiday office parties and New Year's Eve, plus 5 rows for your own and a UK note.",
          'Every sheet set up to print on US Letter paper, plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },
  'burger-joint-checklist-templates': {
    version: '2.0',
    updated: '2026-10-18',
    entries: [
      {
        version: '2.0',
        date: '2026-10-18',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 9 checklist templates plus 2 bonuses with 346 burger joint tasks already written, adapted to the US with notes for the UK.',
          'US burger joint roles and areas (grill cook, line cook, fry cook, shift manager, server, dishwasher / prep; grill station, make line, fry station, front of house, patio, delivery and takeout), due-by times on a 12-hour clock and initials on every task; the counter on each checklist leaves out the tasks marked N/A.',
          'The flat-top griddle at about 400–450 °F and the fryer oil at 350–355 °F, smash burgers from a 3–3.5 oz ball, and the kitchen opening in a safe order: the hood on and drawing before the gas, the griddle and the fryers; the closing order fixed so the griddles are cleaned and the fryer oil filtered before the hood goes off, and the alarm and lock-up come last.',
          "Food safety under the FDA Food Code: ground beef cooked to 155 °F for 17 seconds and checked with a probe, undercooked only on request with a consumer advisory and never for the kids' menu, chicken to 165 °F; raw ground beef held at 41 °F or below until it hits the griddle and stored below ready-to-eat food, hands washed and gloves changed between raw meat and buns or toppings, thawing in the walk-in; the make line, cut toppings and coleslaw at 41 °F or below and date-marked for up to 7 days, cooked bacon cooled by the two-stage rule or reheated to 165 °F, sanitizer checked with test strips, and the 9 major allergens (the bun usually carries wheat, milk, egg, soy and sesame; the UK's 14 noted).",
          'Fryer oil checked with a TPM tester and filtered or changed the way the fryer maker says, with no blanket temperature; delivery with third-party apps (DoorDash, Uber Eats, Grubhub).',
          'A Quarterly & Annual sheet for a US burger joint: pest control, hood and duct cleaning under NFPA 96 (quarterly for a high-volume or charbroil kitchen, semiannual if moderate), fire extinguishers (OSHA) with their hydrostatic test and hood suppression, gas, refrigeration by an EPA 608 technician (make line included), used fryer oil pickup by a licensed recycler, water, insurance (liquor liability if you serve alcohol), the POS with sales tax and the delivery app integrations, and thermometer calibration.',
          "Cash drawer count in US bills and coins, starting bank and over/short against the POS Z report; a daily inventory of 28 products in lb, oz, qt and each with par levels; a burger joint calendar with 22 US dates, from Super Bowl Sunday, March Madness and National Burger Month to National Cheeseburger Day, Thanksgiving and New Year's Eve, plus 5 rows for your own and a UK note. Beer only with a license, 21+ with ID.",
          'Every sheet set up to print on US Letter paper, plus the US · UK · Canada · Australia Equivalents Guide.',
        ],
      },
    ],
  },

  'kit-plan-financiero': {
    version: '2.0',
    updated: '2026-08-29',
    entries: [
      {
        version: '2.0',
        date: '2026-08-29',
        title: 'Los cálculos que faltaban: tesorería encadenada, informe bancario que calcula y ratios con una sola vara de medir',
        changes: [
          'Tesorería (03): el saldo con el que abre cada mes es ahora el saldo con el que cerró el anterior. Antes arrastraba la línea «Otros pagos», así que once de los doce meses salían mal.',
          'Tesorería (03): pestaña «Parámetros» nueva — % de cobro con tarjeta y su desfase, plazo de pago a proveedores, tipos de IVA y estacionalidad. La liquidación de IVA se calcula sola en abril, julio y octubre (modelo 303), y la Seguridad Social se paga al mes siguiente.',
          'Informe de viabilidad (07): el P&L calcula de verdad. Total gastos, EBITDA, BAI, Impuesto de Sociedades, beneficio neto y cash flow operativo eran ceros escritos a mano.',
          'Informe de viabilidad (07): TIR, VAN y payback reales, sobre los cinco años y con el año 0 de la inversión. Se calculan sobre el dinero que genera el negocio antes de la deuda —es decir, miden si el proyecto se sostiene por sí mismo—, y si puedes pagar la cuota del préstamo te lo dice el DSCR de la pestaña Ratios. La tasa de descuento y el tipo del Impuesto de Sociedades son ahora celdas que puedes cambiar (25 % general; 15 % si eres entidad de nueva creación).',
          'Informe de viabilidad (07): pestaña «Financiación» nueva con el cuadro de amortización del préstamo. De ahí salen los intereses del P&L y el DSCR que mira el banco, que antes había que teclear a mano. Si pides carencia, los primeros años pagas solo intereses y la cuota se recalcula sobre el plazo que queda.',
          'Los tres «Resumen» (01, 01b y 05) consolidan por referencia: cambias un mes o un año y el resumen se mueve. Antes eran ceros fijos con un gráfico plano encima.',
          'P&L mensual (05): el semáforo ya no castiga vender por encima del presupuesto ni gastar de menos, y con EBITDA presupuestado negativo deja de invertir el signo. Las filas de ratios tienen por fin su desviación en puntos porcentuales.',
          'Dashboard (06): el RevPASH se mide por plaza y hora, no por metro cuadrado, y los umbrales viven en una sola tabla numérica — el food cost decía 32 % en un sitio y 33 % en otro.',
          'Punto de equilibrio (02): los cubiertos necesarios se redondean hacia arriba (con «51» no se llegaba), aparece el ticket medio necesario y hay dos umbrales: el operativo y el de caja. La cuota del préstamo sale del EBITDA.',
          'CAPEX (04): cada partida lleva base, IVA y total con IVA — el desembolso real es un 21 % mayor —, coeficiente de amortización por categoría y una pestaña nueva de conceptos de apertura con stock inicial, fianza, imprevistos y fondo de maniobra.',
          'Nuevas líneas de gasto en los P&L: comisiones de las plataformas de delivery y coste de bebida separado del de comida, para que el food cost no se diluya con la barra dentro.',
          'Simulador (BONUS 08): los costes fijos ya no incluían las nóminas dos veces. El escenario base deja de salir en pérdidas.',
          'Checklist (BONUS 09): 54 tareas en 7 fases — la nueva es Personal y obligaciones laborales (SS, RETA, apertura del centro de trabajo, contratos, altas previas, registro de jornada). El porcentaje completado cuenta las tareas que hay, no un 48 escrito a mano.',
          'Gráficos de verdad en 9 de las 10 plantillas, colores que se encienden solos en los semáforos, hojas protegidas sin contraseña con las celdas editables abiertas, y validación de datos que ya no rechaza un saldo negativo.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Formato de impresión (A4), metadatos y versión en los 10 ficheros',
        changes: [
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Metadatos, instrucciones y autoría actualizados en los 10 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas': {
    version: '2.0',
    updated: '2026-08-22',
    entries: [
      {
        version: '2.0',
        date: '2026-08-22',
        title: 'Apertura y cierre de negocio, arqueo de caja y las 491 tareas del kit revisadas',
        changes: [
          'Nueva plantilla 08 — Apertura y Cierre de Negocio: checklist del local completo (no solo cocina), con responsable y hora límite precargados en cada tarea.',
          'Nueva plantilla 09 — Apertura y Cierre de Caja: fondo de caja inicial editable, recuento por denominaciones (con monedas de 0,02 €), y descuadre automático (Total facturado − Z del TPV) resaltado en ámbar si no cuadra.',
          'Registro mensual de caja con columna «Z del TPV» y descuadre calculado por fórmula en las 31 filas.',
          'Contador honesto en los 9 checklists: del total salen las tareas marcadas N/A (no aplican en tu local), pero NO las marcadas «—» (no hechas), que siguen contando como pendientes y bajan el porcentaje. Los dos BONUS no llevan contador porque no son listas de tareas.',
          '5 filas libres con formato y validación dentro del rango contado en cada checklist, para añadir tareas propias sin romper el total.',
          'Plantilla 07 (personalizable) con denominador por fórmula y tres hojas diferenciadas: por franja horaria, por área y por perfil.',
          'Bloque de higiene personal y orden seguro de apertura en Cocina; tarea de prevención de ANISAKIS (congelación ≥24 h a −20 °C), nombrada así en el propio texto, en Fríos/Mise en Place; registro de mermas en cierre de cocina.',
          'Sin duplicidades: el cierre general del local, el cierre de caja y el bloque SISTEMAS de la apertura salen de 01 (Sala) y viven ahora en 08 y 09, con una línea de remisión en su sitio. Por eso «Cierre Sala» y «Apertura Sala» tienen menos tareas que en la v1.1: ninguna se ha perdido, cada una está en el fichero que manda y con una sola hora.',
          'Hoja nueva «Trimestral y Anual» (05): DDD, extracción, extintores, gas, legionela y revisión del TPV/Verifactu con nº de parte y firma.',
          'Validación de datos unificada a «✓, —, N/A» en las 33 hojas de checklist y protección sin contraseña, con las celdas de entrada desbloqueadas, en todas las hojas de datos de los 11 ficheros (las de Instrucciones se dejan libres a propósito).',
          'Línea de autoría anclada en las Instrucciones de los 11 ficheros (9 plantillas + 2 bonus); versión 2.0 · agosto 2026.',
          'Calendario anual (BONUS-02) con 5 fechas nuevas: Día del Padre, comuniones y bautizos, 15 de agosto, Todos los Santos y el puente del 6-8 de diciembre — 22 en total.',
          'Registro mensual de caja: la columna del efectivo pasa a pedir el recuento del cajón TAL CUAL («Efectivo Contado») y el fondo lo descuenta la fórmula, igual que en el cierre; el descuadre del mes se acumula en valor absoluto.',
          'Landing actualizada: 9 plantillas + 2 bonus (11 ficheros), 491 tareas recontadas sobre los propios ficheros y comparación con SaaS de checklists (tipo Trail) generalizada, sin cifras de precio ajenas.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Columna «✓ Completada» con desplegable ✓ / — / N/A, fila en verde al marcar y total que se recalcula en las hojas de checklist si añades o quitas tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Metadatos e instrucciones actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-asador': {
    version: '1.1',
    updated: '2026-08-22',
    entries: [
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Columna «✓ Completada» con desplegable ✓ / — / N/A, fila en verde al marcar y total que se recalcula en las hojas de checklist si añades o quitas tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Metadatos, instrucciones y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-bar': {
    version: '2.0',
    updated: '2026-08-23',
    entries: [
      {
        version: '2.0',
        date: '2026-08-23',
        title: 'Apertura y cierre de negocio, arqueo de caja y las 342 tareas del kit revisadas',
        changes: [
          'Nueva plantilla 08 — Apertura y Cierre de Negocio: checklist del local completo (no solo barra), con responsable y hora límite precargados en las 33 tareas.',
          'Nueva plantilla 09 — Apertura y Cierre de Caja: fondo de caja inicial editable, recuento por denominaciones (con monedas de 0,02 €), y descuadre automático (Total facturado − Z del TPV) resaltado en ámbar si no cuadra.',
          'Registro mensual de caja con columna «Z del TPV» y descuadre calculado por fórmula en las 31 filas del mes.',
          'Contador honesto en los 9 checklists: del total salen las tareas marcadas N/A (no aplican en tu local), pero NO las marcadas «—» (no hechas), que siguen contando como pendientes y bajan el porcentaje. Los dos BONUS no llevan contador porque no son listas de tareas.',
          '5 filas libres con formato y validación dentro del rango contado en cada checklist, para añadir tareas propias sin romper el total.',
          'Bloque de higiene personal al inicio de la apertura de barra, y las cámaras se comprueban (no se encienden): la desviación de temperatura bloquea el género.',
          'Mermas del turno con su consecuencia en el pour cost al cierre de barra, y alérgenos de la carta de cócteles por escrito antes del servicio.',
          'Hoja nueva «Trimestral y Anual»: DDD, extintores y BIE, conductos de extracción, gas, frigorista, legionela, limitador acústico, licencia de terraza, seguro y revisión del TPV/Verifactu, con nº de parte y firma.',
          'Tabla editable de vida útil del producto abierto y elaborado en barra (10 familias) al pie de «Inventario».',
          'Validación de datos unificada a «✓, —, N/A» en las 28 hojas de checklist y protección sin contraseña, con las celdas de entrada desbloqueadas, en todas las hojas de datos de los 11 ficheros (las de Instrucciones se dejan libres a propósito).',
          'Línea de autoría anclada en las Instrucciones de los 11 ficheros (9 plantillas + 2 bonus); versión 2.0 · agosto 2026.',
          'Calendario anual (BONUS-02) con 6 fechas nuevas (Año Nuevo, Carnaval, 1 de mayo, 15 de agosto, puente de diciembre y Nochebuena) y meses en español en vez de en inglés abreviado — 23 en total.',
          'Landing actualizada: 9 plantillas + 2 bonus (11 ficheros), 342 tareas recontadas sobre los propios ficheros y comparación con SaaS de checklists (tipo Trail) generalizada, sin cifras de precio ajenas.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Columna «✓ Completada» con desplegable ✓ / — / N/A, fila en verde al marcar y total que se recalcula en las hojas de checklist si añades o quitas tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-cafeteria': {
    version: '2.0',
    updated: '2026-08-23',
    entries: [
      {
        version: '2.0',
        date: '2026-08-23',
        title: 'Apertura y cierre de negocio, arqueo de caja y las 500 tareas del kit revisadas',
        changes: [
          'Nueva plantilla 08 — Apertura y Cierre de Negocio: checklist del local completo (no solo barra), con responsable y hora límite precargados en las 31 tareas (ancla 06:45, la máquina de espresso).',
          'Nueva plantilla 09 — Apertura y Cierre de Caja: fondo de caja inicial editable, recuento por denominaciones (con monedas de 0,02 €), y descuadre automático (Total facturado − Z del TPV) resaltado en ámbar si no cuadra.',
          'Registro mensual de caja con columna «Z del TPV» y descuadre calculado por fórmula en las 31 filas del mes.',
          'Contador honesto en los 9 checklists: del total salen las tareas marcadas N/A (no aplican en tu local), pero NO las marcadas «—» (no hechas), que siguen contando como pendientes y bajan el porcentaje. Los dos BONUS no llevan contador porque no son listas de tareas.',
          '5 filas libres con formato y validación dentro del rango contado en cada checklist, para añadir tareas propias sin romper el total.',
          'Bloque de higiene personal al inicio de la apertura de cocina (antes quedaba al final) y orden seguro de encendido: campana extractora → llave de gas → fuego, con la comprobación de gas que no existía.',
          'Prevención de ANISAKIS en el salmón ahumado que se sirve sin cocinar (congelación previa ≥24 h a −20 °C) en la partida de Calientes, y registro de mermas del turno en Calientes, Fríos y Pastelería Vitrina.',
          'Hoja nueva «Trimestral y Anual»: DDD, limpieza de conductos de extracción, extintores y BIE, gas, legionela, cambio del filtro de agua de la máquina de espresso y revisión del TPV/Verifactu, con nº de parte y firma.',
          'Tabla editable de vida útil en congelación (8 familias, de la bollería cruda al café en grano) al pie de «FIFO Semanal».',
          'Validación de datos unificada a «✓, —, N/A» en las 33 hojas de checklist y protección sin contraseña, con las celdas de entrada desbloqueadas, en todas las hojas de datos de los 11 ficheros (las de Instrucciones se dejan libres a propósito).',
          'Línea de autoría anclada en las Instrucciones de los 11 ficheros (9 plantillas + 2 bonus); versión 2.0 · agosto 2026.',
          'Calendario anual (BONUS-02) con 5 fechas nuevas: Día del Padre, comuniones y bautizos, 15 de agosto, Todos los Santos y el puente del 6-8 de diciembre — 22 en total.',
          'Landing actualizada: 9 plantillas + 2 bonus (11 ficheros), 500 tareas recontadas sobre los propios ficheros.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Columna «✓ Completada» con desplegable ✓ / — / N/A, fila en verde al marcar y total que se recalcula en las hojas de checklist si añades o quitas tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-catering': {
    version: '2.0',
    updated: '2026-08-23',
    entries: [
      {
        version: '2.0',
        date: '2026-08-23',
        title: 'Apertura y cierre de negocio, cobros y facturación por evento y las 347 tareas del kit revisadas',
        changes: [
          'Nueva plantilla 08 — Apertura y Cierre de Negocio: checklist del obrador y la base de operaciones completa (no solo cocina), con responsable y hora precargados en 33 tareas — traducida al oficio del catering (órdenes de servicio, hoja de ruta de vehículos, carga de isotermos con temperatura de salida, accesos de cada recinto), no al vocabulario de un restaurante con sala.',
          'La plantilla 09 deja de ser un arqueo de caja y pasa a ser «Cobros y Facturación por Evento»: una empresa de catering no tiene mostrador ni turno de TPV — factura por evento y cobra casi siempre por transferencia, con un anticipo del 30-50 % al firmar y el saldo después. El fichero anterior modelaba un negocio que no era el tuyo.',
          'Dos checklists nuevos con 24 tareas: «Antes del Evento» (presupuesto firmado por escrito, comensales y fecha límite de cambios, anticipo cobrado y registrado, forma de pago del saldo, datos de facturación, condiciones de cancelación, proveedores externos, escandallo y margen, seguro de RC, alérgenos por escrito) y «Después del Evento» (comensales reales frente a contratados, extras, cargos por roturas, factura con desglose de IVA, saldo comunicado, cobro registrado, conciliación bancaria, reseña y expediente archivado). La columna «Cuándo» va en días respecto al evento — D-15, D-7, D-3, D-1 y D+0, D+1, D+7, D+30 — porque en catering el calendario lo marca la fecha del evento, no la hora de apertura de un local.',
          'Hoja «Liquidación del Evento»: escribes el presupuesto, los extras y cómo se reparte la base entre el 10 % (alimentos y bebidas no alcohólicas del servicio de catering) y el 21 % (alquileres, decoración, servicios y bebidas alcohólicas), y la hoja calcula los dos IVA, el TOTAL FACTURA, el saldo tras anticipo y el PENDIENTE DE COBRO, que se pone en ámbar mientras quede algo. El ESTADO es automático: «Cobrado», «Pendiente» o «VENCIDO» en rojo cuando la fecha de vencimiento ya ha pasado. Si las dos bases no suman presupuesto + extras te avisa, pero no te bloquea: el reparto lo decides tú con tu asesor.',
          'Hoja «Registro de Eventos»: 25 eventos con base, total, anticipo, cobrado, pendiente, medio de pago, vencimiento y estado, fila de TOTALES y recuento de cuántos eventos están pendientes y cuántos vencidos. Es la vista que dice de un vistazo cuánto dinero hay en la calle.',
          'La barra en efectivo no desaparece, pasa a ser opcional: al final de la liquidación hay una sección «Solo si hubo barra con cobro en EFECTIVO» con el recuento por denominaciones (500 € a 0,01 €), el fondo y el efectivo neto. No se suma sola al cobro del evento, a propósito: en la mayoría de los eventos no hay efectivo y una fórmula fija dejaría un 0 restando donde no debe.',
          'El enlace de descarga del antiguo «09-apertura-cierre-caja.xlsx» redirige al fichero nuevo, así que los accesos ya enviados por email siguen funcionando. Recuento del kit actualizado: 347 tareas (el 09 nuevo entrega 24 frente a las 23 del anterior).',
          'Contador honesto en los 9 checklists: del total salen las tareas marcadas N/A (no aplican en tu operación), pero NO las marcadas «—» (no hechas), que siguen contando como pendientes y bajan el porcentaje. Los dos BONUS no llevan contador porque no son listas de tareas.',
          'Bloque de higiene personal y arranque seguro de la cocina (campana → gas → equipos) al inicio de «Producción»; prevención de ANISAKIS en el pescado que se sirve crudo o semicrudo (ceviche, tartar, marinados, ahumado) en Producción y en las estaciones de cocktail/standing; registro de mermas de producción del día.',
          'Tabla editable de vida útil en congelación (10 familias) al pie de «Producción».',
          'Hoja nueva «Trimestral y Anual» en el fichero del Event Manager: DDD de la cocina central, conductos de extracción, extintores y BIE, certificado ATP del vehículo, calibración de sondas, gas, aceite usado, RGSEAA, carnés de manipulador, póliza de responsabilidad civil de eventos y revisión del TPV/Verifactu, con nº de parte y firma.',
          'Alérgenos e intolerancias por escrito en bodas y corporativos, y señalizados por bandeja en las estaciones de cocktail/standing; en montaje, señalización de los 14 alérgenos declarados en el buffet.',
          'Criterio de sobrantes en el desmontaje: ya no es «lo recuperable», sino si ha salido a sala y ha mantenido la cadena de frío, con la merma anotada.',
          'Calendario anual (BONUS-02) con 2 fechas nuevas — Día del Padre y el puente de diciembre — 22 en total.',
          'Validación de datos unificada a «✓, —, N/A» en las 22 hojas de checklist y protección sin contraseña, con las celdas de entrada desbloqueadas, en los 11 ficheros (las de Instrucciones se dejan libres a propósito).',
          'Línea de autoría anclada en las Instrucciones de los 11 ficheros (9 plantillas + 2 bonus); versión 2.0 · agosto 2026.',
          'Landing actualizada: 9 plantillas + 2 bonus (11 ficheros), 347 tareas recontadas sobre los propios ficheros y comparación con Trail generalizada, sin cifras de precio ajenas.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Resaltado en verde al marcar y contador de tareas completadas en las hojas de checklist.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-chef-privado': {
    version: '1.1',
    updated: '2026-08-22',
    entries: [
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 9 plantillas',
        changes: [
          'Resaltado en verde al marcar y contador de tareas completadas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Metadatos, instrucciones y autoría actualizados en los 9 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-chocolateria': {
    version: '2.1',
    updated: '2026-10-03',
    entries: [
      {
        version: '2.1',
        date: '2026-10-03',
        title: 'Ocho alérgenos declarados uno a uno y humedad del obrador unificada en 50-60 %',
        changes: [
          'Las tres tareas del kit que tratan la declaración de alérgenos en la etiqueta —el etiquetado del expositor en la Apertura (01), el de cada referencia en el perfil del Dependiente (04) y el envasado de la colección de Pascua (06)— enumeran ahora los ocho alérgenos habituales de una bombonería: leche, huevo, cereales con gluten, soja, cacahuetes, frutos de cáscara, sésamo y sulfitos. Cacahuetes, frutos de cáscara y sésamo son tres alérgenos distintos en el Anexo II del Reglamento (UE) n.º 1169/2011, así que cada uno se declara por separado y no bajo «frutos secos»; y se añaden los sulfitos, que no estaban en la lista.',
          'La humedad objetivo del aire del obrador pasa a 50-60 % en las hojas que la indican: la comprobación antes de templar (02, hoja Templado), su explicación en las Instrucciones de esa plantilla y el briefing diario (BONUS-01). Así coinciden con la apertura del negocio (08) y trabajas con un solo valor cada mañana. Las humedades de la vitrina (menos del 55 %) y de la cámara de conservación (50-60 %) no cambian.',
          'Donde «frutos secos» nombra un ingrediente o una familia de producto —las inclusiones del moldeado, los inventarios, la tabla de vida útil o el calendario— se mantiene tal cual: ahí no es una declaración de alérgenos.',
          'La actualización afecta a cinco plantillas, que pasan a la versión 2.1: 01 Apertura y Cierre, 02 Partidas de Producción, 04 Tareas por Perfil, 06 Eventos y Temporada y BONUS-01 Briefing Diario. Las otras seis del kit no cambian. Si trabajas con las hojas impresas, vuelve a descargar e imprimir esas cinco.',
        ],
      },
      {
        version: '2.0',
        date: '2026-08-23',
        title: 'Apertura y cierre de negocio, arqueo de caja y las 338 tareas del kit revisadas',
        changes: [
          'Nueva plantilla 08 — Apertura y Cierre del Negocio: el vocabulario de restaurante (pizarra de menú, sistema de reservas, sillas y mesas, cartas) pasa al de un obrador con tienda — encendido y comprobación de las vitrinas temperadas (16−18 °C, menos del 55 % de humedad), escaparate al sol, encargos comprometidos del día y mobiliario de mostrador —, con responsable y hora precargados en 32 tareas.',
          'Nueva plantilla 09 — Apertura y Cierre de Caja: fondo de caja inicial editable, recuento por denominaciones (con monedas de 0,02 €) y descuadre automático (Total facturado − Z del TPV) resaltado en ámbar si no cuadra, más la báscula de mostrador (tara y peso patrón) y el cuadre del precio por kilo entre cartel y TPV que la venta al peso necesita y el fichero genérico no cubría.',
          'Registro mensual de caja con columna «Z del TPV» y descuadre calculado por fórmula en las 31 filas del mes.',
          'Contador honesto en los 9 checklists: del total salen las tareas marcadas N/A (no aplican en tu obrador), pero NO las marcadas «—» (no hechas), que siguen contando como pendientes y bajan el porcentaje. Los dos BONUS no llevan contador porque no son listas de tareas.',
          '5 filas libres con formato y validación dentro del rango contado en cada checklist, para añadir tareas propias sin romper el total.',
          'Bloque de higiene personal y arranque seguro del obrador (7 tareas) al INICIO de la Apertura —antes quedaba al final—, con el orden extracción → gas → equipos, y las cuatro temperaturas del oficio (cámara, nevera de rellenos, obrador y vitrina) con su objetivo, su humedad y un hueco para la lectura.',
          'Test de templado con criterio de paso/no-paso (cristaliza en 3-5 min a 18-20 °C, con brillo uniforme y sin vetas) extendido a las tres coberturas —negra, con leche y blanca—, que antes solo lo tenía la negra; y tabla de vida útil portada de CONGELACIÓN a CONSERVACIÓN (10 familias), porque congelar chocolate acabado produce sugar bloom.',
          'Hoja nueva «Trimestral y Anual» (05): mantenimiento contratado — DDD, conductos de extracción, extintores y BIE, gas, legionela, SAT de temperadora y cámaras, calibración de sondas y báscula, RGSEAA, póliza de RC por producto y Verifactu — con nº de parte y firma.',
          'Registro y cierre del registro de jornada del equipo (RD-ley 8/2019, conservación 4 años) en el checklist del manager, y sección nueva «Sábado y domingo — Tienda a pleno» en el semanal, que antes terminaba el viernes en una tienda que factura fin de semana.',
          'Confirmación por escrito de alérgenos, hora de recogida, señal y cancelación al tomar un encargo (apertura, perfiles y eventos), etiquetado con los alérgenos reales de una vitrina de bombonería y el precio por kilo de la venta al peso (Rgto. 1169/2011), y fecha límite de encargos y horarios del 24 y el 31 publicados en octubre.',
          'Validación de datos unificada a «✓, —, N/A» en las 24 hojas de checklist y protección sin contraseña, con las celdas de entrada desbloqueadas, en los 11 ficheros (las hojas de Instrucciones se dejan libres a propósito). Línea de autoría anclada en las Instrucciones de las 11 plantillas; versión 2.0 · agosto 2026.',
          'Calendario anual (BONUS-02) reescrito como tabla real de 12 meses (Enero-Diciembre) con 5 campañas nuevas de tienda llena —Reyes, comuniones, 15 de agosto, Todos los Santos y el puente del 6-8 de diciembre— y las Instrucciones dejan de prometer «15 fechas clave» cuando la hoja tiene 12 filas: ahora dicen lo que hay.',
          'Landing actualizada: 9 plantillas + 2 bonus (11 ficheros), 338 tareas recontadas sobre los propios ficheros.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Resaltado en verde al marcar y contador de tareas completadas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-dark-kitchen': {
    version: '2.0',
    updated: '2026-08-23',
    entries: [
      {
        version: '2.0',
        date: '2026-08-23',
        title: 'Apertura y cierre de negocio, arqueo de caja y las 331 tareas del kit revisadas',
        changes: [
          'Nueva plantilla 08 — Apertura y Cierre del Negocio: el vocabulario de restaurante con comedor (reservas, mobiliario de sala, terraza, música ambiente) pasa al de una cocina 100 % delivery (impresoras de plataforma, pedidos programados, zona y puerta de recogida de riders, puesto de empaquetado y etiquetado, activar las marcas), con responsable y hora precargados en 33 tareas.',
          'Nueva plantilla 09 — Apertura y Cierre de Caja: fondo de caja inicial editable, recuento por denominaciones (con monedas de 0,02 €), y descuadre automático (Total facturado − Z del TPV) resaltado en ámbar si no cuadra.',
          'Registro mensual de caja con columna «Z del TPV» y descuadre calculado por fórmula en las 31 filas del mes.',
          'Contador honesto en los 9 checklists: del total salen las tareas marcadas N/A (no aplican en tu marca), pero NO las marcadas «—» (no hechas), que siguen contando como pendientes y bajan el porcentaje. Los dos BONUS no llevan contador porque no son listas de tareas.',
          '5 filas libres con formato y validación dentro del rango contado en cada checklist, para añadir tareas propias sin romper el total.',
          'Bloque de higiene personal al INICIO de la Apertura Cocina (antes quedaba al final) y orden seguro de encendido de equipos: campana extractora → comprobar gas → encender fuego.',
          'Prevención de ANISAKIS del pescado que se sirve crudo o marinado en la Estación Fría (congelación ≥24 h a −20 °C, Rgto. CE 853/2004), y comprobación diaria de los alérgenos publicados en cada marca (RD 126/2015, venta a distancia).',
          'Registro de mermas del turno en Estación Caliente, Estación Fría y Cierre Cocina; el aceite se manipula por debajo de 40 °C y el usado va a gestor autorizado.',
          'Hoja nueva «Trimestral y Anual» (05): mantenimiento contratado — DDD, conductos de extracción, extintores y BIE, gas, legionela, frigorista, gestor de aceite y de cartón, seguro de RC por producto y Verifactu — con nº de parte y firma.',
          'Tabla editable de vida útil en congelación (8 familias) al pie de «FIFO Semanal».',
          'Validación de datos unificada a «✓, —, N/A» en las 28 hojas de checklist y protección sin contraseña, con las celdas de entrada desbloqueadas, en los 11 ficheros (las hojas de Instrucciones se dejan libres a propósito). Línea de autoría anclada en las Instrucciones de las 11 plantillas; versión 2.0 · agosto 2026.',
          'Calendario anual (BONUS-02) con 5 fechas nuevas: Día del Padre, comuniones y bautizos, 15 de agosto, Todos los Santos y el puente del 6-8 de diciembre — 22 en total.',
          'Landing actualizada: 9 plantillas + 2 bonus (11 ficheros), 331 tareas recontadas sobre los propios ficheros.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Columna «✓ Completada» con desplegable ✓ / — / N/A, fila en verde al marcar y total que se recalcula en las hojas de checklist si añades o quitas tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-food-truck': {
    version: '1.1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1.1',
        date: '2027-01-01',
        title: 'Encabezados de las listas de tareas',
        changes: [
          'Las columnas «Responsable» y «Frecuencia» de las hojas de operaciones y seguridad alimentaria se corresponden con el contenido de cada tarea. Los datos se mantienen en su sitio.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Desplegable ✓ / — / N/A y resaltado en verde al marcar en la columna OK.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Metadatos y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-hamburgueseria': {
    version: '2.0',
    updated: '2026-08-23',
    entries: [
      {
        version: '2.0',
        date: '2026-08-23',
        title: 'Higiene, gas y arqueo de caja: revisión de las 346 tareas del kit',
        changes: [
          'Bloque de HIGIENE PERSONAL al inicio del turno en «Apertura Cocina» (5 tareas), antes de tocar carne, pan, queso o salsas; y orden seguro de encendido en «Apertura Cocina» y «Plancha Grill»: campana → comprobar gas → encender equipos.',
          'El filtrado del aceite de la freidora se corrige: primero se apaga el equipo y se deja enfriar, y el filtrado se acota a menos de 40 °C — antes se filtraba con la freidora todavía encendida, inconsistente con la propia partida «Freidora» del kit.',
          'El punto de la carne PICADA se fija en 70 °C de núcleo (75 °C en población de riesgo) y con sonda en «Plancha Grill», en vez de la referencia genérica «medio, hecho, muy hecho»; utillaje de crudo separado y marcado antes del servicio.',
          'Verificación de las cámaras al abrir (con registro de temperatura) antes de sacar la carne picada, y registro DIARIO de mermas (producto, cantidad, motivo) en cierre de cocina y en línea de montaje.',
          'Cierre y validación del registro diario de jornada del equipo (obligatorio desde 2019) en «Diario Manager», con archivo de 4 años de esos registros en «Mensual Manager».',
          'Hoja nueva «Trimestral y Anual» (05): mantenimiento contratado — DDD, conductos de extracción, extintores y BIE, gas, frigorista, aceite usado por gestor autorizado, legionela, agua, seguro y Verifactu — con nº de parte y firma.',
          'Tabla editable de vida útil en congelación por familia de producto (9 familias de una hamburguesería) al pie de «FIFO Semanal».',
          'Apertura y Cierre de Caja (09): fondo de caja inicial editable, recuento por denominaciones (con la de 0,02 €), columna «Z del TPV» y descuadre automático (Total facturado − Z del TPV) resaltado en ámbar si no cuadra; registro mensual con las 31 filas del mes.',
          'Apertura y Cierre de Negocio (08): Responsable y hora límite precargados en las 31 tareas del checklist del local completo.',
          'Contador honesto en los 9 checklists: descuentan las tareas marcadas N/A, pero no las marcadas «—» (pendientes), que siguen bajando el porcentaje; 5 filas libres dentro del rango contado en cada uno para añadir tareas propias.',
          'Calendario anual (BONUS-02) con 5 fechas nuevas — Día del Padre, comuniones y bautizos, 15 de agosto, Todos los Santos y el puente del 6-8 de diciembre — hasta las 22 en total.',
          'Validación de datos unificada a «✓, —, N/A» y protección sin contraseña en las 31 hojas de checklist de los 11 ficheros.',
          'Línea de autoría anclada en las Instrucciones de las 11 plantillas, versión 2.0 · agosto 2026. Landing actualizada: 9 plantillas + 2 bonus (11 ficheros), 346 tareas recontadas sobre los propios ficheros.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Columna «✓ Completada» con desplegable ✓ / — / N/A, fila en verde al marcar y total que se recalcula en las hojas de checklist si añades o quitas tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-heladeria': {
    version: '2.0',
    updated: '2026-08-23',
    entries: [
      {
        version: '2.0',
        date: '2026-08-23',
        title: 'Apertura y cierre de negocio, arqueo de caja y las 298 tareas del kit revisadas',
        changes: [
          'Nueva plantilla 08 — Apertura y Cierre de Negocio: checklist del local completo (no solo obrador), con responsable y hora límite precargados en las 33 tareas.',
          'Nueva plantilla 09 — Apertura y Cierre de Caja: fondo de caja inicial editable, recuento por denominaciones (con monedas de 0,02 €), y descuadre automático (Total facturado − Z del TPV) resaltado en ámbar si no cuadra.',
          'Registro mensual de caja con columna «Z del TPV» y descuadre calculado por fórmula en las 31 filas del mes.',
          'Contador honesto en los 9 checklists: del total salen las tareas marcadas N/A (no aplican en tu local), pero NO las marcadas «—» (no hechas), que siguen contando como pendientes y bajan el porcentaje. Los dos BONUS no llevan contador porque no son listas de tareas.',
          '5 filas libres con formato y validación dentro del rango contado en cada checklist, para añadir tareas propias sin romper el total.',
          'Bloque de higiene personal y arranque seguro al inicio de la apertura de obrador (extracción antes de encender y comprobación del gas si lo hay); las cámaras y la vitrina se comprueban desde la noche anterior, no se «encienden», y quedan diferenciados los tres niveles de temperatura de una heladería: conservación (−18 °C), servicio de vitrina (−14 a −12 °C) y maduración de la mezcla (2-4 °C).',
          'Alérgenos de mostrador: un porcionador por cubeta para pistacho, avellana y almendra, y carta de alérgenos contrastada con la vitrina del día; fruta cruda de los toppings con desinfección y aclarado antes de servir. Mermas del día registradas con sabor, kg y motivo al cierre.',
          'Hoja nueva «Trimestral y Anual»: DDD, conductos de extracción, gases fluorados, calibración de sondas, extintores, gas, legionela, registro sanitario, formación en alérgenos, póliza del frío y facturación, con nº de parte y firma.',
          'Validación de datos unificada a «✓, —, N/A» en las 25 hojas de checklist y protección sin contraseña, con las celdas de entrada desbloqueadas, en todas las hojas de datos de los 11 ficheros (las de Instrucciones se dejan libres a propósito).',
          'Línea de autoría anclada en las Instrucciones de los 11 ficheros (9 plantillas + 2 bonus); versión 2.0 · agosto 2026.',
          'Calendario anual (BONUS-02) reescrito como tabla de los 12 meses del año con las fechas señaladas de heladería dentro de cada mes: 7 meses con fechas que faltaban (Día del Padre, comuniones, San Juan, 15 de agosto, Todos los Santos y puente del 6-8 de diciembre) y el Día de la Madre corregido de junio a mayo.',
          'Landing actualizada: 9 plantillas + 2 bonus (11 ficheros), 298 tareas recontadas sobre los propios ficheros y comparación con el software de gestión generalizada, sin cifras de precio ajenas.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Resaltado en verde al marcar y contador de tareas completadas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-hotel': {
    version: '2.0',
    updated: '2026-08-23',
    entries: [
      {
        version: '2.0',
        date: '2026-08-23',
        title: 'Higiene, anisakis, mantenimiento legal y arqueo de caja revisados en las 53 hojas de checklist',
        changes: [
          'Nueva sección «Higiene personal y arranque seguro de la cocina» en el buffet de desayuno: uniforme, lavado de manos, comprobación nocturna de cámaras y el orden campana → gas → equipos antes de encender nada.',
          'Prevención de ANISAKIS (Rgto. CE 853/2004) en el pescado crudo, marinado o ahumado del buffet de desayuno, del buffet de almuerzo/cena y de los outlets (carpaccio, salmón, tartar, ceviche).',
          'Hoja nueva «Trimestral y Anual» en Mantenimiento: DDD, conductos de extracción, extintores y BIE, revisión de gas, legionela, OCA de baja tensión, ascensores y RITE, cada una con su periodicidad contratada y espacio para nº de parte y firma.',
          'Banquetes y Eventos: bloque nuevo «Al confirmar la reserva del evento» — alérgenos por escrito, nº garantizado, precio por comensal y qué incluye, condiciones de cancelación y aforo — antes de la coordinación pre-evento.',
          'RRHH Operativo: el fichaje se cierra y se valida a diario (con los extras de banquete y los turnos de noche nombrados) y se archiva el registro de jornada al cerrar el mes, con la obligación legal de conservarlo 4 años (RD-ley 8/2019).',
          'Apertura y Cierre de Caja: recuento por denominaciones (incluida la de 0,02 €), descuadre automático (Total facturado − Z del TPV) resaltado en ámbar si no cuadra, y Registro Mensual con columna «Z del TPV» y descuadre por fórmula en las 31 filas.',
          'Apertura y Cierre del Negocio: Responsable y Hora Límite precargados en cada tarea (ancla 05:30) y contador agrupado con filas libres para añadir tareas propias.',
          'Contador honesto en las 53 hojas de checklist: las filas de rótulo repetidas por sección dejan de contar como tarea y el numerador exige texto real en la columna «Tarea».',
          'Validación de datos unificada a «✓, —, N/A» en las 53 hojas de checklist de los 19 ficheros (antes convivían dos listas distintas, una de ellas sin N/A).',
          'Calendario Anual (BONUS-02) con 4 fechas nuevas de hotel: Día del Padre, comuniones y bautizos, el puente de Todos los Santos y el puente de la Constitución — 24 fechas en total.',
          'Línea de autoría anclada en las Instrucciones de los 19 ficheros; versión 2.0 · agosto 2026.',
          'Landing actualizada: 53 hojas de checklist en 19 ficheros (antes se anunciaban 46 checklists en 15 plantillas), 636 tareas recontadas sobre los propios ficheros y comparación con Trail generalizada con la cifra nueva.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 19 plantillas',
        changes: [
          'Resaltado en verde al marcar y contador de tareas completadas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 19 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-marisqueria': {
    version: '1.1',
    updated: '2026-08-22',
    entries: [
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Desplegable ✓ / — / N/A y resaltado en verde al marcar en la columna OK.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Metadatos y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-panaderia': {
    version: '1.1',
    updated: '2026-08-22',
    entries: [
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Desplegable ✓ / — / N/A y resaltado en verde al marcar en la columna OK.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Metadatos y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-pizzeria': {
    version: '2.0',
    updated: '2026-08-23',
    entries: [
      {
        version: '2.0',
        date: '2026-08-23',
        title: 'Motor 2.0: 373 tareas ordenadas, hoja Trimestral y Anual y arqueo de caja con descuadre automático',
        changes: [
          'Contador honesto de tareas completadas: la casilla "N/A" ya no cuenta como pendiente en el recuento de cada checklist.',
          'Línea de autoría: bio del creador y versión 2.0 ancladas en la hoja de Instrucciones de los 11 ficheros.',
          'Bloque «HIGIENE PERSONAL» al inicio de la Apertura de Cocina (5 tareas), antes de tocar masa, salsa, mozzarella o toppings — y el lavado de manos del cierre ya no repite el mismo gesto, cubre el cruce reparto/dinero → masa.',
          'Orden seguro de encendido del horno de leña/piedra: campana y tiro → comprobar gas → encender, con el aviso de "si huele a gas, no enciendas" en la propia tarea.',
          'Hoja nueva «Trimestral y Anual» en el fichero de Semanales y Mensuales: mantenimiento contratado con nº de parte y firma — control de plagas (DDD), conductos y chimenea del horno de leña, extintores y BIE, instalación de gas, legionela, agua, seguro y Verifactu.',
          'Ficha de Apertura y Cierre de Caja rehecha: recuento de efectivo por 15 denominaciones (incluida la de 0,02 €), fondo de caja editable y descuadre automático frente al Z del TPV con aviso en ámbar.',
          'Ficha de Apertura y Cierre de Negocio con responsable y hora precargados en las 31 tareas del checklist del local completo (luces, alarma, TPV, terraza).',
          'Las 3 plantillas personalizables (por franja horaria, por área y por perfil) dejan de ser una única plantilla en blanco repetida: cada una tiene ya sus propias secciones y columnas.',
          'Calendario Anual ampliado de 17 a 22 fechas: se añaden Día del Padre, comuniones, 15 de agosto, Todos los Santos y el puente de diciembre.',
          'Higiene alimentaria: lavado y desinfección con dosis y aclarado de los vegetales de consumo crudo (ensaladas y guarniciones) y de la rúcula/albahaca que va cruda tras el horno; registro diario de mermas por producto, cantidad y motivo.',
          'Registro diario de jornada del equipo (obligatorio desde 2019) con cierre y validación en la hoja del manager, y archivo mensual con conservación de 4 años.',
          'Impresión en A4 configurada en las 31 hojas de checklist: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Columna «✓ Completada» con desplegable ✓ / — / N/A, fila en verde al marcar y total que se recalcula en las hojas de checklist si añades o quitas tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-restaurante-creativo': {
    version: '2.0',
    updated: '2026-08-23',
    entries: [
      {
        version: '2.0',
        date: '2026-08-23',
        title: 'Apertura y cierre de negocio, arqueo de caja y las 477 tareas del kit revisadas',
        changes: [
          'Apertura y Cierre de Negocio (10) y Apertura y Cierre de Caja (11) rediseñados: responsable y hora límite precargados en 33 tareas, columna «Firma», recuento de caja por denominaciones (con monedas de 0,02 €) y descuadre automático (Total facturado − Z del TPV) resaltado en ámbar si no cuadra; Registro Mensual con columna «Z del TPV» y descuadre por fórmula.',
          'Contador honesto en las 34 hojas de checklist: el denominador ya no cuenta las cabeceras repetidas de cada sección y el numerador exige texto en «Tarea»; desplegable unificado a «✓, —, N/A» (antes «✓, ✗, —», sin N/A).',
          'Bloque nuevo «🧼 Apertura — Higiene Personal y Arranque Seguro» en Apertura AM (01): 8 tareas delante del equipamiento, con el orden seguro campana → gas → equipos y comprobación nocturna de cámaras frigoríficas y de congelación con objetivo de temperatura.',
          'Registro de jornada de la brigada (RD-ley 8/2019, conservación 4 años) en el cierre de Apertura y Cierre (01) y su archivo mensual en Semanales y Mensuales (05).',
          'Prevención de ANISAKIS (congelación previa ≥24 h a −20 °C) para el pescado que se sirve crudo o semicrudo en Mise en Place Degustación (02), remitida también desde la hoja de rol de Partida Fría en Tareas por Brigada Creativa (04).',
          'Hoja nueva «Trimestral y Anual» en Semanales y Mensuales (05): mantenimiento y documentación que se contrata (DDD, conductos de extracción, extintores y BIE, gas, legionela, calibración de básculas y sondas, RGSEAA, carnés de manipulador y revisión del TPV/Verifactu), con nº de parte y firma. Tabla editable de vida útil en congelación (10 familias) al pie de la misma hoja.',
          'Bloque nuevo «📝 Al Confirmar la Reserva» en Cenas Especiales (Chef\'s Table y Eventos, 07): alérgenos por escrito, número cerrado, precio por comensal, señal y condiciones de cancelación; las tareas que antes duplicaban ese control pasan a cubrir la producción del menú, el servicio en el pase y el cierre de factura.',
          'Plantilla Personalizable (09) deja de ser la misma hoja en blanco repetida tres veces: cada plantilla va ahora por un eje distinto —A por franja horaria, B por partida, C por perfil— con 3 filas de ejemplo marcadas N/A para que no cuenten.',
          'Calendario Anual (BONUS: Calendario Anual de Eventos y Carta) con 7 fechas del calendario español que faltaban: Día del Padre, comuniones, Día de la Madre, 15 de agosto, 1 de noviembre y el puente del 6-8 de diciembre.',
          'Línea de autoría anclada en las Instrucciones de las 13 plantillas; versión 2.0 · agosto 2026.',
          'Landing actualizada: 11 plantillas + 2 bonus (13 ficheros), 477 tareas recontadas sobre los propios ficheros.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 13 plantillas',
        changes: [
          'Resaltado en verde al marcar y contador de tareas completadas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 13 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-sushi-bar': {
    version: '1.1',
    updated: '2026-08-22',
    entries: [
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Columna «✓ Completada» con desplegable ✓ / — / N/A, fila en verde al marcar y total que se recalcula en las hojas de checklist si añades o quitas tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Metadatos, instrucciones y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  'kit-tareas-taqueria': {
    version: '2.0',
    updated: '2026-09-20',
    entries: [
      {
        version: '2.0',
        date: '2026-09-20',
        title: 'Lanzamiento del Kit de Tareas: Taquería Mexicana (nace en la versión 2.0 de la familia: contador honesto, hojas protegidas y calendario anual)',
        changes: [
          '11 checklists operativos: apertura y cierre, trompo al pastor, nixtamal y tortillería, barra de salsas, APPCC y alérgenos, tareas del manager, 6 perfiles, semanales y mensuales, eventos y temporadas, plantilla personalizable.',
          'Marco normativo español (RD 1021/2022): mantenimiento en caliente ≥ 63 °C, recalentado ≥ 74 °C/15 s, refrigeración ≤ 4 °C, congelación ≤ −18 °C.',
          'BONUS: Briefing de Servicio y Calendario Anual de Tareas con festividades mexicanas y campañas españolas.',
        ],
      },
    ],
  },
  'kit-tareas-tapas-bar': {
    version: '1.1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1.1',
        date: '2027-01-01',
        title: 'Encabezados de las listas de tareas',
        changes: [
          'Las columnas «Responsable» y «Frecuencia» de la hoja de barra y pinchos se corresponden con el contenido de cada tarea. Los datos se mantienen en su sitio.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de las 11 plantillas',
        changes: [
          'Desplegable ✓ / — / N/A y resaltado en verde al marcar en la columna OK.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Metadatos y autoría actualizados en los 11 ficheros.',
        ],
      },
    ],
  },
  // Tienda EN (2026-10-03): HACCP Food Safety Kit Pro, primera edición inglesa del contenido 2.0
  // del Pack Plantillas APPCC (SPEC haccp-kit §1). Textos en inglés: los pinta
  // <ProductChangelog lang="en"/> en src/pages/HaccpKitDashboard.tsx.
  'haccp-templates': {
    version: '2.0',
    updated: '2026-10-03',
    entries: [
      {
        version: '2.0',
        date: '2026-10-03',
        title: 'First English edition',
        changes: [
          'First English edition of the kit, built from content version 2.0: 19 food safety templates plus 2 bonuses, adapted to the US and the UK.',
          'FDA Food Code 2022 limits in degrees Fahrenheit in every formula: cold holding at 41 °F or below, hot holding at 135 °F or above, cooking at 165, 155, 145 or 135 °F, reheating to 165 °F within 2 hours and two-stage cooling (135 to 70 °F in 2 hours, to 41 °F in 6 hours).',
          'Allergen matrix and allergen chart with the 14 UK allergens and the US Big 9 marked; the matrix checks that the specific tree nut, fish and crustacean shellfish are named.',
          'Health inspection self-checklist with the Food Code categories (Priority, Priority foundation and Core), parasite destruction for fish served raw (−4 °F for 168 hours or −31 °F for 15 hours) and thermometer calibration corrected for altitude in feet.',
          'UK notes wherever the rules differ (FSA Safer Food Better Business, 14 allergens, Food Hygiene Rating Scheme), sample data with US vendors and units, 12-hour times, and every sheet set up to print on US Letter paper.',
        ],
      },
    ],
  },
  'pack-appcc': {
    editionYear: 2027,
    version: '2.1',
    updated: '2026-12-31',
    entries: [
      {
        version: '2.1',
        date: '2026-12-31',
        title: 'Edición 2027. Temperaturas, lotes y decisiones en cocina',
        changes: [
          'Elige el proceso para comprobar el tiempo y la temperatura de regeneración. El enfriamiento y la congelación por anisakis cuentan los segundos completos.',
          'La recepción distingue las familias de alimentos y señala cuándo retener una entrega. El registro de incidencias permite comprobar el cierre.',
          'La matriz separa los cereales de los frutos de cáscara. La autoevaluación admite controles que no se aplican al local.',
          'Las instrucciones enlazan las referencias de España. La guía internacional añade ejemplos de cocina y conserva las fechas de consulta de sus fichas.',
          'Guarda tus registros anteriores. Descarga la nueva edición por separado y retira los ejemplos antes de empezar.',
        ],
      },
      {
        version: '2.0',
        date: '2026-08-22',
        title: 'De 15 a 19 registros (21 ficheros con los 2 bonos) + normativa vigente actualizada',
        changes: [
          '4 registros nuevos: Cocción y Regeneración, Enfriamiento y Descongelación, Congelación Anisakis y Verificación de Termómetros — cerraban los PCC que el análisis de peligros ya citaba y no tenían ficha detrás.',
          'Semáforo de color (verde/ámbar/rojo) en todas las columnas de estado, en los 19 registros.',
          'Análisis de Peligros ampliado a 21 peligros en 7 fases del proceso, con nivel de riesgo calculado automáticamente y descongelación, huevo fresco, Anisakis, plagas, agua de consumo y aceite de fritura incorporados: ya no hay ningún registro del pack sin su peligro analizado detrás.',
          'Nivel de gravedad de las sanciones actualizado a la Ley 17/2011 (Leve / Grave / Muy grave), sustituyendo la escala anterior.',
          'Aceite de fritura y agua potable: referencias normativas actualizadas (Orden de 26 de enero de 1989 y RD 3/2023).',
          'Comidas preparadas: las citas al RD 3484/2000 pasan al RD 1021/2022, que lo derogó. Los 75 °C de cocción y regeneración y el 60 → 10 °C en 2 horas se presentan ya como el límite crítico que fija tu propio APPCC, que es justo lo que exige la norma nueva.',
          'Recepción: la carne picada (máx. 2 °C) y los preparados de carne (máx. 4 °C) se separan en dos familias, igual que hace el Reglamento 853/2004, y la caza mayor pasa a 7 °C. Antes el registro rechazaba entregas perfectamente legales.',
          'Registro de cocción: en regeneración el veredicto mira también el tiempo. Más de una hora en llegar a los 75 °C es REPETIR aunque los alcance.',
          'Verificación de termómetros: casilla de altitud en la cabecera. Con el método de la ebullición, la referencia se corrige sola (en Madrid el agua hierve a 97,8 °C, no a 100), así que una sonda buena deja de salir NO APTA.',
          'Cartel de alérgenos: el protocolo de reacción se reordena por urgencia. Primero el 112 y la adrenalina; guardar el plato y la etiqueta, después.',
          'Higiene personal: formación acreditada por la empresa en vez del carné de manipulador, suprimido desde 2010.',
          'Guía de Inspección con los 25 puntos reales (antes numeraba 25 y traía 23) y resumen automático que distingue incumplimientos muy graves de graves.',
          'Plan de Limpieza y Desinfección ampliado con el bloque exterior, lavamanos, maquinaria y pestaña de productos químicos; corregida la mezcla de ácido y lejía.',
          'Registro de trazabilidad con pestaña de salida/uso interno para cerrar el rastreo hasta el plato servido.',
          'Ejemplos sembrados en cada registro que se entrega vacío, todos marcados «(ejemplo)» para que no se archiven como reales, y pie con la frecuencia de conservación de registros en los 21 ficheros.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 17 ficheros',
        changes: [
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión actualizado a 1.1 en la hoja de instrucciones de cada fichero.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 17 ficheros.',
        ],
      },
    ],
  },
  'plan-catering-tematico-eventos': {
    version: '2.3',
    updated: '2027-01-01',
    entries: [
      {
        version: '2.3',
        date: '2027-01-01',
        title: 'Edición 2027 · Mercado y presupuesto de personal',
        changes: [
          'La ficha inicial del documento explica cómo contrastar la demanda local con el Directorio Central de Empresas del INE, con datos a 1 de enero de 2026.',
          'El plan incluye un cálculo de coste laboral con el SMI de 2027, la jornada y el convenio aplicable.',
          'El Excel de planificación financiera compara los sueldos con 18.004 € brutos anuales a jornada completa y ajusta la referencia a la jornada de cada puesto.',
        ],
      },
      {
        version: '2.2',
        date: '2026-10-12',
        title: 'Modelo rehecho: plan financiero de 9 hojas, calculadora nueva, checklist de 82 tareas y plan de negocio reescrito',
        changes: [
          'Plan financiero Excel rehecho en 9 hojas: supuestos, inversión inicial, PyG a 3 años, punto de equilibrio, escenarios, personal, tesorería de 12 meses, financiación e instrucciones. Las ventas salen ahora de una fórmula —eventos al año × invitados por evento × precio por invitado sin IVA—, con el IVA del catering con servicio al 10 % y el Impuesto de Sociedades.',
          'Lo que corregimos de la versión anterior: el punto de equilibrio no contaba la amortización, el sueldo del dueño ni el alquiler de la cocina, y salía muy por debajo de la realidad; las cifras de inversión del Excel, del Word y de la ficha del producto no cuadraban entre sí; los ingresos mensuales estaban tecleados en lugar de calcularse, y no había IVA, impuestos, tesorería ni financiación.',
          'El modelo recoge lo que de verdad cuesta un catering: el alquiler de una cocina central compartida y autorizada (para eventos no se puede cocinar en casa, RD 1021/2022), el sueldo del dueño, la amortización de la furgoneta y del equipo y un fondo de maniobra. El punto de equilibrio se lee en invitados por evento y en ingresos, y el plan en Word lo traduce a eventos al año.',
          'Personal con tres puestos fijos y una bolsa de extras de eventos contratados como fijos discontinuos (art. 16 del Estatuto de los Trabajadores), con la Seguridad Social de la empresa y la comprobación de que las horas contratadas cubren las de los eventos. Tesorería mes a mes con la estacionalidad de bodas y Navidad de empresa y la liquidación trimestral del IVA, y hoja de financiación con recursos propios, préstamo con carencia, cuadro de amortización y comprobación de la capacidad de pago (DSCR).',
          'Calculadora de precios nueva: del escandallo, el personal con su Seguridad Social, las estaciones temáticas en directo, los kilómetros de ida y vuelta y los alquileres, al precio por invitado sin IVA y con IVA (10 %), con mínimo facturable, anticipo del 40 %, importes por tramo de cancelación para particulares y empresas y el margen bruto calculado, no tecleado. La propina voluntaria queda fuera del total, los campos de texto tienen desplegable y los 3 presupuestos de ejemplo se calculan con las mismas fórmulas.',
          'Checklist de apertura de 82 tareas en 6 fases, cada una con responsable, plazo y nota: constitución y fiscalidad (IAE 677.9, Veri*factu, IVA al 10 %, modelos 390, 347 y 349, RGPD y LSSI); cocina central autorizada, registro sanitario de tu comunidad autónoma previa declaración responsable (el RGSEAA, sólo si suministras a otros establecimientos), APPCC, seguros y permisos; equipamiento y proveedores; personal y formación; marca y captación, y primer evento y primeros 90 días.',
          'Plan de negocio en Word reescrito: 10 secciones con encabezados navegables, más de 7.000 palabras en A4 y las mismas cifras que el Excel. Fuera las cifras de mercado sin una fuente que las respalde y el resumen por comunidades autónomas: en su lugar, la norma estatal común y qué confirmar con tu comunidad y tu ayuntamiento.',
          'Los otros 7 ficheros, revisados: el personal de eventos aparece contratado como fijo discontinuo, no como autónomo; el manual técnico habla del registro sanitario autonómico en lugar del RGSEAA; la furgoneta del catálogo cuadra con la del plan financiero; el IVA de los contratos queda aclarado (10 % el catering y lo accesorio, 21 % lo que se facture aparte); la plantilla de proveedores trae la columna de estado en «Por verificar», y sale el sello de validación «España 2026», que no tenía respaldo.',
          'Número de versión (2.2) en el plan financiero, el checklist, la calculadora y el plan de negocio.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 4 ficheros',
        changes: [
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Metadatos y autoría actualizados en los 4 ficheros.',
        ],
      },
    ],
  },
  'plan-chef-privado-showcooking-eventos': {
    version: '1.2',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.2',
        date: '2027-01-01',
        title: 'Edición 2027 · Mercado y presupuesto de personal',
        changes: [
          'La ficha inicial del documento explica cómo contrastar la demanda local con el Directorio Central de Empresas del INE, con datos a 1 de enero de 2026.',
          'El plan incluye un cálculo de coste laboral con el SMI de 2027, la jornada y el convenio aplicable.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 4 ficheros',
        changes: [
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Metadatos y autoría actualizados en los 4 ficheros.',
        ],
      },
    ],
  },
  'plan-negocio-bar-restaurante': {
    version: '2.3',
    updated: '2027-01-01',
    entries: [
      {
        version: '2.3',
        date: '2027-01-01',
        title: 'Edición 2027 · Mercado y presupuesto de personal',
        changes: [
          'La ficha inicial del documento explica cómo contrastar la demanda local con el Directorio Central de Empresas del INE, con datos a 1 de enero de 2026.',
          'El plan incluye un cálculo de coste laboral con el SMI de 2027, la jornada y el convenio aplicable.',
          'El Excel de planificación financiera compara los sueldos con 18.004 € brutos anuales a jornada completa y ajusta la referencia a la jornada de cada puesto.',
        ],
      },
      {
        version: '2.2',
        date: '2026-09-05',
        title: 'El payback y la cobertura de la deuda, con la vara del banco: el proyecto se mide antes de la deuda y después de impuestos',
        changes: [
          'Payback del proyecto: la inversión a recuperar es el CAPEX más el fondo de maniobra (sin el IVA, que se recupera por el modelo 303) y se compara con lo que el negocio genera ANTES de pagar al banco (resultado neto más amortización más intereses), con la misma base los tres años. La 2.1 dividía la necesidad total de caja, financiación incluida, entre un flujo al que ya se le había quitado la cuota: contaba la deuda dos veces y daba 2,75 años. En el ejemplo son 2,3 años; sobre el CAPEX solo, 1,6 (fila informativa nueva).',
          'Cobertura de la deuda (DSCR) después de impuestos, como la mira una entidad: en el ejemplo el mínimo del cuadro pasa de 3,79 a 3,31. En la hoja de Financiación, los años 4 a 7 del cuadro mantienen el flujo del año 3 y la nota lo declara.',
          'Escenarios comparables: el saldo de caja al cierre del año 1 se calcula con el mismo método en las tres columnas (118.187 € en el realista) y el saldo real de la tesorería mensual (155.793 €) tiene ahora su propia fila.',
          'Los imprevistos de obra se calculan sólo sobre las partidas de obra del bloque de local, no sobre todo el bloque, y capitalizan con la obra: 3.650 € en el ejemplo (antes 3.800 €), amortización 8.761 €/año, inversión total sin IVA 179.014,80 €.',
          'IVA por línea de venta: cada línea de ingreso del P&L lleva su tipo en la columna de al lado (10 % en sala, alcohol incluido; el alcohol repartido, al 21 %) y de ahí salen los cobros, el IVA repercutido y el PVP equivalente. Los valores del ejemplo no cambian.',
          'El punto de equilibrio explica sus dos lecturas en una frase: 66 cubiertos al día para no perder dinero (con la amortización dentro) y 63 para que la caja aguante (sin amortización y con la cuota del préstamo del año). Notas afinadas: SMI 2026 sin cita de norma no verificada, refrescos azucarados al 21 % también en la compra, notaría con IVA, redacción de la renta previa, leyenda ☐ del checklist, tildes y títulos del fichero.',
          'Número de versión (2.2) en los dos ficheros.',
        ],
      },
      {
        version: '2.1',
        date: '2026-09-05',
        title: 'El IVA de la bebida servida en sala es el 10 %: el plan financiero repercutía el 21 % a la parte alcohólica',
        changes: [
          'Plan financiero: la bebida alcohólica servida en sala tributa al 10 %, igual que la comida (art. 91.Uno.2.2.º de la Ley 37/1992 del IVA: servicios de hostelería y suministro de comidas y bebidas para consumir en el acto, sin excluir el alcohol). El libro repercutía el 21 % a la parte alcohólica de la bebida en el IVA del año, y a TODA la bebida en el PVP equivalente del ticket (de ahí los 20,72 €): el 21 % es el tipo general y en hostelería sólo alcanza al alcohol y a los refrescos con azúcares añadidos que salen para llevar o a domicilio.',
          'Celda nueva en «0. Supuestos», «IVA de la bebida ALCOHÓLICA servida en sala», con la referencia legal en su nota. El alcohol que sale por delivery sí va al 21 %, y el libro se lo aplica solo según el peso que pongas en «Ventas por delivery sobre el total» (a cero por defecto). El tipo general del libro queda para el alcohol que compras al proveedor y para ese alcohol repartido; suministros, equipamiento y servicios tienen su propia celda de IVA soportado.',
          'Efecto en el caso de ejemplo: el PVP equivalente del ticket pasa de 20,72 € a 20,02 €; el IVA repercutido del año 1, de 55.562 € a 45.136 €; y los cobros, el flujo de caja del año y el saldo de cierre bajan esos mismos 10.426 € (el saldo mínimo del año baja 983 €, de 61.957 € a 60.974 €). La versión anterior repercutía un IVA que la ley no permite cobrar al cliente, y lo guardaba en caja los doce meses porque el IVA de la inversión absorbe las liquidaciones del año 1. Por la misma razón el payback del proyecto pasa de 2,58 a 2,75 años: ahora es el número defendible ante un banco. El P&L y el punto de equilibrio no cambian porque van sin IVA; en «4. Escenarios» sólo se mueve el saldo de caja al cierre del escenario realista, que lee la tesorería.',
          'El IVA soportado en compras no cambia: el proveedor sigue facturando el alcohol al 21 % y la tesorería lo sigue deduciendo así. La partida de suministros avisa ahora de que la factura del agua va al 10 %.',
          'Instrucciones: para pasar un PVP a precio sin IVA se divide entre 1,10 en sala (comida y bebida); el 21 % sólo alcanza a lo que sale del local como entrega de bienes excluida del tipo reducido (alcohol y refrescos con azúcares añadidos para llevar o a domicilio; la comida para llevar sigue al 10 %). La tabla de recalibrado dice ya el ticket real del libro (18,20 € sin IVA, 20,02 € de PVP), la plantilla y el alquiler reales (7 puestos y 3.000 €/mes), y explica cada cambio en lenguaje llano, sin códigos internos. El punto 3 llama a la hoja «3. Punto Equilibrio» por su nombre exacto y el bloque «ARRANQUE Y AFORO» de la hoja de supuestos recupera su título.',
          'Número de versión (2.1) en los dos ficheros.',
        ],
      },
      {
        version: '2.0',
        date: '2026-08-29',
        title: 'El plan financiero pasa a ser un modelo: una hoja de supuestos manda y el resto del libro se calcula',
        changes: [
          'Hoja nueva «0. Supuestos»: cubiertos, ticket sin IVA, días de apertura, mezcla de comida y bebida, coste de mercancía, alquiler, financiación e impuestos se teclean una sola vez en celdas verdes y las demás hojas se derivan por fórmula (766 fórmulas). Antes había cifras escritas a mano que no se movían al cambiar un supuesto.',
          'Hojas nuevas «6. Tesorería 12 meses» (cobros con su desfase, pagos por partida, IVA repercutido y soportado con liquidación trimestral, devolución del préstamo y saldo acumulado con su mínimo) y «7. Financiación» (cuadro de amortización francés con carencia, del que salen los intereses del P&L).',
          'El coste de personal del P&L sale de la hoja «5. Personal», con la Seguridad Social a cargo de la empresa en una celda, no de una cifra aparte; la bebida ya no se contaba dos veces; el Impuesto de Sociedades aplica el 15 % de entidad de nueva creación en los dos primeros ejercicios con base imponible positiva y compensa las bases negativas.',
          'Punto de equilibrio derivado del P&L con dos lecturas: la contable, que incluye la amortización (65,10 cubiertos/día en el caso de ejemplo), y la de caja, que la quita y añade la cuota del préstamo (62,93); las existencias iniciales ya no se amortizan.',
          'Inversión inicial: cada partida declara si lleva IVA (la fianza, las licencias y tasas y el colchón operativo ya no lo soportan), con imprevistos de obra y meses de alquiler previos a la apertura en celda. Aforo, rampa de arranque y rotación implícita calculada en «0. Supuestos».',
          'Checklist de apertura: 64 ítems con desplegable ✓ / — / N/A y resaltado al marcar.',
          'Número de versión (2.0) en los dos ficheros.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 2 ficheros',
        changes: [
          'Corregidas dos etiquetas que Excel abría con error (#¿NOMBRE?): ahora se guardan como texto, no como fórmula rota.',
          'Desplegable ✓ / — / N/A y resaltado en verde al marcar en la columna OK.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 2 ficheros.',
        ],
      },
    ],
  },
  'plan-negocio-cafeteria': {
    version: '2.3',
    updated: '2027-01-01',
    entries: [
      {
        version: '2.3',
        date: '2027-01-01',
        title: 'Edición 2027 · Mercado y presupuesto de personal',
        changes: [
          'La ficha inicial del documento explica cómo contrastar la demanda local con el Directorio Central de Empresas del INE, con datos a 1 de enero de 2026.',
          'El plan incluye un cálculo de coste laboral con el SMI de 2027, la jornada y el convenio aplicable.',
          'El Excel de planificación financiera compara los sueldos con 18.004 € brutos anuales a jornada completa y ajusta la referencia a la jornada de cada puesto.',
        ],
      },
      {
        version: '2.2',
        date: '2026-09-05',
        title: 'Plan financiero reconstruido: 9 hojas y 742 fórmulas, con tesorería, financiación y el oficio de la cafetería',
        changes: [
          'El plan financiero pasa de 6 hojas de cifras tecleadas a 9 hojas enlazadas por fórmula (742 en total): cambias una celda verde de «0. Supuestos» y se recalcula el libro entero.',
          'Hojas nuevas: «Tesorería 12 meses» (cobros, pagos, liquidación de IVA por trimestres y saldo mes a mes) y «Financiación» (origen de fondos, cuadro de amortización francés con carencia y cobertura de la deuda).',
          'El coste de personal sale ya de su propia hoja: 6 puestos —propietario-barista, baristas de mañana y tarde, ayudante de brunch, extra de fin de semana y suplencias—, 100.083 €/año, con dos avisos automáticos: ningún sueldo por debajo del SMI según su jornada, y la plantilla cubriendo el 100 % de las horas de servicio de barra, sala y terraza.',
          'Caso base recalibrado con datos defendibles: 100 clientes al día y 9,80 € de ticket sin IVA (10,78 € de PVP), con los cinco ratios del sector cumplidos los tres años; punto de equilibrio en 84 clientes/día (79 en el umbral de caja) e inversión inicial de 130.176 € (91.650 € de CAPEX más 38.526 € de fondo de maniobra).',
          'IVA propio de la barra: el consumo en sala tributa al 10 % con el alcohol incluido (art. 91.Uno.2.2.º de la Ley 37/1992), y el IVA de la inversión se adelanta y se compensa en la hoja de tesorería.',
          'Checklist de apertura: de 69 a 75 trámites, con el registro sanitario autonómico —sustituye al RGSEAA estatal, que no aplica al minorista que sirve al consumidor final—, RGPD, adaptación a Veri*factu, gestor de residuos, DDD y registro horario.',
          'El documento Word sigue en la versión anterior por ahora: las cifras válidas son las del Excel (se actualizará en la próxima versión).',
          'Número de versión (2.2) en los dos ficheros.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 2 ficheros',
        changes: [
          'Desplegable ✓ / ☐ / N/A en la columna de marca, resaltado en verde al marcar y contador de tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Metadatos, instrucciones y autoría actualizados en los 2 ficheros.',
        ],
      },
    ],
  },
  'plan-negocio-cocteleria-eventos': {
    version: '1.2',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.2',
        date: '2027-01-01',
        title: 'Edición 2027 · Mercado y presupuesto de personal',
        changes: [
          'La ficha inicial del documento explica cómo contrastar la demanda local con el Directorio Central de Empresas del INE, con datos a 1 de enero de 2026.',
          'El plan incluye un cálculo de coste laboral con el SMI de 2027, la jornada y el convenio aplicable.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 4 ficheros',
        changes: [
          'Desplegable ✓ / ☐ / N/A en la columna de marca, resaltado en verde al marcar y contador de tareas en las hojas de checklist (la plantilla de proveedores lleva desplegable pero no contador).',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Datos de autoría actualizados con la biografía vigente del creador.',
          'Metadatos, instrucciones y autoría actualizados en los 4 ficheros.',
        ],
      },
    ],
  },
  'plan-negocio-food-truck': {
    version: '2.3',
    updated: '2027-01-01',
    entries: [
      {
        version: '2.3',
        date: '2027-01-01',
        title: 'Edición 2027 · Mercado y presupuesto de personal',
        changes: [
          'La ficha inicial del documento explica cómo contrastar la demanda local con el Directorio Central de Empresas del INE, con datos a 1 de enero de 2026.',
          'El plan incluye un cálculo de coste laboral con el SMI de 2027, la jornada y el convenio aplicable.',
          'El Excel de planificación financiera compara los sueldos con 18.004 € brutos anuales a jornada completa y ajusta la referencia a la jornada de cada puesto.',
        ],
      },
      {
        version: '2.2',
        date: '2026-09-05',
        title: 'El plan financiero pasa a ser un modelo de verdad',
        changes: [
          'Hoja nueva de Supuestos: cambias los clientes al día, el ticket o el coste de mercancía y se recalculan el P&L, el punto de equilibrio, los escenarios, la tesorería y la financiación (722 fórmulas enlazadas; antes el libro eran cifras tecleadas).',
          'Hoja nueva de Tesorería 12 meses: cobros, pagos, liquidación trimestral de IVA y saldo acumulado mes a mes, para saber de un vistazo si la caja aguanta.',
          'Hoja nueva de Financiación: origen y usos de los fondos (25.000 € de recursos propios más 72.000 € de préstamo), cuadro de amortización del préstamo año a año y cobertura del servicio de la deuda (DSCR).',
          'El coste de personal del P&L ya sale de la hoja de Personal: 42.081 € al año con 4 puestos dimensionados para los 250 días de servicio (propietario/a a jornada completa, ayudante de cocina y servicio al 45 %, refuerzo de festivales al 10 % y suplencias de vacaciones al 6 %). Antes la cuenta de resultados tecleaba 42.000 € mientras su propia hoja sumaba 76.566 €.',
          'El aparcamiento y la base del vehículo tienen ahora su propia partida (400 €/mes, 4.800 € al año) en vez del alquiler que este negocio no paga, y la amortización se calcula sobre lo que de verdad es inmovilizado: el vehículo y su adaptación a 8 años, el equipamiento a 10, con el Impuesto de Sociedades al 15 % los dos primeros ejercicios con beneficio.',
          'El checklist pasa de 59 a 68 trámites: Veri*factu, registro horario, RGPD, hojas de reclamaciones, gestor de residuos y aceite usado, DDD y canon de música. El registro sanitario ya no es el estatal (RGSEAA) sino el de tu comunidad autónoma, y el epígrafe de IAE deja de ser el de un restaurante fijo.',
          'El documento Word sigue en la versión anterior: las cifras válidas hoy son las del Excel actualizado (el Word se pondrá al día en la próxima versión).',
          'Número de versión (2.2) en los dos ficheros.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 2 ficheros',
        changes: [
          'Desplegable ✓ / ☐ / N/A en la columna de marca, resaltado en verde al marcar y contador de tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Metadatos, instrucciones y autoría actualizados en los 2 ficheros.',
        ],
      },
    ],
  },
  'plan-negocio-paellero-eventos': {
    version: '2.3',
    updated: '2027-01-01',
    entries: [
      {
        version: '2.3',
        date: '2027-01-01',
        title: 'Edición 2027 · Mercado y presupuesto de personal',
        changes: [
          'La ficha inicial del documento explica cómo contrastar la demanda local con el Directorio Central de Empresas del INE, con datos a 1 de enero de 2026.',
          'El plan incluye un cálculo de coste laboral con el SMI de 2027, la jornada y el convenio aplicable.',
          'El Excel de planificación financiera compara los sueldos con 18.004 € brutos anuales a jornada completa y ajusta la referencia a la jornada de cada puesto.',
        ],
      },
      {
        version: '2.2',
        date: '2026-10-12',
        title: 'Modelo rehecho: plan financiero de 9 hojas, calculadora nueva, checklist de 83 tareas y plan de negocio reescrito',
        changes: [
          'Plan financiero Excel rehecho en 9 hojas: supuestos, inversión inicial, PyG a 3 años, punto de equilibrio, escenarios, personal, tesorería de 12 meses, financiación e instrucciones. Las ventas salen de una fórmula —eventos al año × raciones por evento × precio por ración sin IVA—, con el IVA del catering con servicio al 10 % y el Impuesto de Sociedades de una SL (si arrancas como autónomo, el resultado tributa en el IRPF).',
          'Lo que corregimos de la versión anterior: el modelo no tenía sueldo del dueño, personal contratado, amortización, IVA, impuestos, préstamo ni tesorería, así que su punto de equilibrio salía muy por debajo de la realidad; los ayudantes figuraban como autónomos que facturan en lugar de contratados; los porcentajes de coste estaban tecleados dentro de las fórmulas, y las cifras de inversión y de beneficio del Excel, del Word y de la ficha del producto no cuadraban entre sí.',
          'El modelo recoge lo que de verdad cuesta un servicio itinerante de paellas: una cocina de apoyo autorizada para la mise en place, los caldos y el almacén de paelleras y bombonas (para eventos no se puede preparar en casa, RD 1021/2022), el sueldo del dueño, la amortización de la furgoneta y del equipo y un fondo de maniobra. Caso de ejemplo: 105 eventos al año con una media de 94 raciones a 16 € por ración sin IVA, la media de mezclar bodas, comidas de empresa, fiestas privadas y fiestas populares de ayuntamiento. El punto de equilibrio se lee en raciones por evento y en ingresos, y el plan de negocio lo traduce a eventos al año.',
          'Personal: el dueño-paellero, un ayudante que hace de segundo paellero y dos auxiliares de evento, los tres contratados como fijos discontinuos (art. 16 del Estatuto de los Trabajadores) y no como autónomos que te facturan, con la Seguridad Social de la empresa y la comprobación de que las horas contratadas cubren las de los eventos. Tesorería mes a mes con la estacionalidad de bodas y fiestas y la liquidación trimestral del IVA, y hoja de financiación con recursos propios, préstamo con carencia, cuadro de amortización y comprobación de la capacidad de pago (DSCR).',
          'Calculadora de presupuestos nueva: de los invitados y el diámetro de paellera saca las paelleras y los paelleros que necesitas (uno por cada tres paelleras), los kilos de arroz, los litros de caldo y el gas; suma materia prima, menaje, personal con su Seguridad Social y alquileres, y da el precio por invitado sin IVA y con IVA (10 %), el desplazamiento a 0,95 €/km en una línea aparte, el anticipo del 30 %, los importes por tramo de cancelación de particulares y empresas y el margen bruto calculado, no tecleado. Los 3 presupuestos de ejemplo —una boda, una comida de empresa con show cooking y una fiesta popular de ayuntamiento— se calculan con las mismas fórmulas y sustituyen a los ejemplos de valores fijos de la versión anterior.',
          'Checklist de apertura de 83 tareas en 6 fases, cada una con responsable, plazo y nota, en lugar de la lista de una sola hoja: constitución y fiscalidad (IAE 677.9, Veri*factu, IVA al 10 %, RGPD y LSSI); cocina de apoyo autorizada, registro sanitario de tu comunidad autónoma previa declaración responsable (el RGSEAA, sólo si suministras a otros establecimientos), APPCC, gas (aparatos con marcado CE, transporte de las botellas en la furgoneta y extintores), época de peligro de incendios, seguros y permisos; equipamiento y proveedores; personal y formación en higiene alimentaria; marca y captación, con los ayuntamientos por contrato menor y factura electrónica por FACe, y primer evento y primeros 90 días.',
          'Plan de negocio en Word reescrito: 10 secciones con encabezados navegables, más de 7.000 palabras en A4 y las mismas cifras que el Excel. El anexo del fuego al aire libre en 8 comunidades, revisado: los nombres de los planes de incendios, la franja alrededor del monte (donde la licencia de la finca no levanta la restricción) y las paellas de Fallas y de las fiestas en la calle, que dependen del bando de cada municipio. Fuera las cifras de mercado sin una fuente que las respalde y la tabla de competidores con nombres sin verificar.',
          'Los otros 7 ficheros, revisados sobre la 1.2, que ya traía el manual técnico ampliado: los contratos pasan a ser plantillas orientativas para revisar con tu asesor; el de particulares avisa de que no hay derecho de desistimiento en un servicio con fecha y limita el pago en efectivo a 1.000 €, y los dos llevan fuerza mayor con plan B si una alerta de incendios prohíbe el fuego o el gas. La carta da el food cost y el PVP orientativo por ración (bodas y empresas) y explica el precio de las fiestas populares por volumen; el catálogo, precios orientativos, y la plantilla de proveedores trae la columna de estado en «Por verificar» y pierde el sello «España 2026» de la cabecera, que no tenía respaldo.',
          'Número de versión (2.2) en el plan financiero, el checklist, la calculadora y el plan de negocio.',
        ],
      },
      {
        version: '1.2',
        date: '2026-10-11',
        title: 'Revisión de los 11 ficheros: fórmulas comprobadas, desplegables y contrato al día',
        changes: [
          'Calculadora de precios: el anticipo se muestra en euros (antes salía como porcentaje), el precio por comensal ya no da error si el número de invitados está en blanco o a cero, y los campos de texto que leen las fórmulas (canal B2C/B2B, tipo de paella, opciones sí/no, clima) tienen desplegable, para que una tilde de menos no lleve a un precio equivocado.',
          'Plan financiero: el número de eventos de la proyección a 3 años se muestra como recuento, no en euros. Todas las fórmulas de los Excel comprobadas, sin errores.',
          'Checklist de apertura: columna OK con desplegable (✓, ☐, N/A), contador de progreso y color verde al completar. El recuento real es de 104 hitos en 6 fases.',
          'Plantilla de proveedores: la pestaña se llama ahora «88 proveedores», el número real que contiene.',
          'Modelos de contrato: IVA del servicio al 10 % (hostelería) en lugar del 21 %, cancelación del cliente particular escalonada y con indemnización simétrica si cancela el paellero, y tribunales del domicilio del consumidor en el contrato B2C.',
          'Manual técnico ampliado (de unas 1.100 a más de 4.000 palabras y de 2 a 10 tablas): escalado por diámetro de paellera (raciones, arroz, caldo y quemador) y cómo cubrir 50, 100 o 200 invitados; gas frente a leña y trabajo con anillos; caldo vegetal; cronograma hora a hora de un evento; seguridad alimentaria en exterior; alérgenos de las 12 paellas y de las salsas; tabla de problemas y soluciones y checklist de material. La tabla de cocción conserva sus tiempos, ahora iguales a la suma de sus fases, y el alioli lleva su aviso de seguridad alimentaria.',
          'Catálogo de equipamiento: las raciones de las tres paelleras Garcima, alineadas con la tabla de escalado del manual (estaban sobrestimadas).',
          'Plan de negocio y guía de sistemas: nombres de los planes autonómicos de incendios y de las leyes de venta ambulante revisados uno a uno, mix B2C/B2B unificado en 35/65, inversión del roadmap de food truck cuadrada con su tabla y erratas corregidas. Los 7 documentos Word pasan a tamaño A4.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 4 ficheros',
        changes: [
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Metadatos y autoría actualizados en los 4 ficheros.',
        ],
      },
    ],
  },
  'plan-negocio-panaderia': {
    version: '2.3',
    updated: '2027-01-01',
    entries: [
      {
        version: '2.3',
        date: '2027-01-01',
        title: 'Edición 2027 · Mercado y presupuesto de personal',
        changes: [
          'La ficha inicial del documento explica cómo contrastar la demanda local con el Directorio Central de Empresas del INE, con datos a 1 de enero de 2026.',
          'El plan incluye un cálculo de coste laboral con el SMI de 2027, la jornada y el convenio aplicable.',
          'El Excel de planificación financiera compara los sueldos con 18.004 € brutos anuales a jornada completa y ajusta la referencia a la jornada de cada puesto.',
        ],
      },
      {
        version: '2.2',
        date: '2026-09-05',
        title: 'El plan financiero pasa a ser un modelo completo: personal por fórmula, tesorería y financiación nuevas, y el pan común al 4 % de IVA',
        changes: [
          'El coste de personal del P&L sale ahora de la hoja Personal, calculado puesto por puesto y no a mano aparte: seis puestos —maestro panadero, oficial panadero, ayudante de obrador, dependienta, un refuerzo de fin de semana y una línea de suplencias de vacaciones— por 113.861 € al año, con la comprobación de que las horas contratadas cubren el turno de madrugada del obrador y el horario de la tienda.',
          'Dos hojas nuevas: «Tesorería 12 meses» (cobros, pagos y liquidación trimestral del IVA, mes a mes) y «Financiación» (origen de los fondos, cuadro de amortización del préstamo con carencia y comprobación de la capacidad de pago año a año).',
          'El IVA se reparte ahora por línea de venta: el pan común y las harinas panificables al 4 % —el tipo superreducido del art. 91.Dos.1.1.º de la Ley del IVA—, y la bollería, la pastelería y el café al 10 %, con una celda para ajustar el peso del pan común según tu carta.',
          'Un solo calendario de apertura (310 días al año) y el ticket declarado sin IVA (5,50 €), con el caso base recalculado: los cinco ratios del libro —coste de mercancía, personal, alquiler, resultado neto y margen bruto— cumplen en los tres años.',
          'El punto de equilibrio pasa a expresarse en transacciones diarias de mostrador, no en kilos de pan: 162 al día para cubrir los costes y 155 en términos de caja.',
          'Checklist de apertura ampliado a 66 trámites en 6 fases: RGPD, Veri*factu, gestor de residuos autorizado, control de plagas, registro horario y licencia de música ambiental, con el epígrafe de IAE corregido (644.1 para la venta en tienda, con aviso del 419.1 si el canal mayorista crece) y el registro sanitario correcto: el de tu Comunidad Autónoma, no el RGSEAA estatal, salvo que tu volumen mayorista te obligue a consultarlo con tu gestoría.',
          'El plan de negocio en Word sigue siendo el de la versión 1.1 —no se ha actualizado en este lanzamiento— y sus cifras (facturación, inversión, plantilla) no coinciden con las del Excel: mientras tanto, las cifras válidas son las del plan financiero Excel; el documento Word se actualizará en la próxima versión.',
          'Número de versión (2.2) en los dos ficheros.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 2 ficheros',
        changes: [
          'Desplegable ✓ / ☐ / N/A en la columna de marca, resaltado en verde al marcar y contador de tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Metadatos, instrucciones y autoría actualizados en los 2 ficheros.',
        ],
      },
    ],
  },
  'plan-negocio-heladeria': {
    version: '1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'La nota inicial relaciona la demanda local con los datos del INE a 1 de enero de 2026. La hoja de supuestos incorpora el salario mínimo de 2027 a jornada completa y recuerda revisar el convenio aplicable.',
        ],
      },
      {
        version: '1.0',
        date: '2026-10-25',
        title: 'Primera edición',
        changes: [
          'Primera edición del Plan de Negocio: Heladería Artesanal, con sus cuatro ficheros: plan de negocio en Word de 10 secciones, plan financiero en Excel de 9 hojas con fórmulas vivas, checklist de apertura de 80 tareas en 6 fases y la Guía de Equivalencias para Latinoamérica.',
        ],
      },
    ],
  },
  'plan-negocio-finca-eventos-bodas': {
    version: '1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'La nota inicial relaciona la demanda local con los datos del INE a 1 de enero de 2026. La hoja de supuestos incorpora el salario mínimo de 2027 a jornada completa y recuerda revisar el convenio aplicable.',
        ],
      },
      {
        version: '1.0',
        date: '2026-10-25',
        title: 'Primera edición',
        changes: [
          'Primera edición del Plan de Negocio: Finca de Eventos y Bodas, con sus seis ficheros: plan de negocio en Word de 10 secciones, plan financiero en Excel de 9 hojas con fórmulas vivas, checklist de apertura de 84 tareas en 6 fases, calculadora de presupuesto del espacio, modelos de contrato y la Guía de Equivalencias para Latinoamérica.',
        ],
      },
    ],
  },
  'plan-negocio-cafeteria-movil-eventos': {
    version: '1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'La nota inicial relaciona la demanda local con los datos del INE a 1 de enero de 2026. La hoja de supuestos incorpora el salario mínimo de 2027 a jornada completa y recuerda revisar el convenio aplicable.',
        ],
      },
      {
        version: '1.0',
        date: '2026-10-28',
        title: 'Primera edición',
        changes: [
          'Primera edición del Plan de Negocio: Cafetería Móvil para Eventos, con sus seis ficheros: plan de negocio en Word de 10 secciones, plan financiero en Excel de 9 hojas con fórmulas vivas, checklist de apertura de 80 tareas en 6 fases, calculadora de escandallo y presupuesto por evento, modelo de contrato de servicio (particular y anexo para empresas y ferias) y la guía de equivalencias para 21 países.',
        ],
      },
    ],
  },
  'plan-negocio-pizzeria': {
    version: '1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'La nota inicial relaciona la demanda local con los datos del INE a 1 de enero de 2026. La hoja de supuestos incorpora el salario mínimo de 2027 a jornada completa y recuerda revisar el convenio aplicable.',
        ],
      },
      {
        version: '1.0',
        date: '2026-10-25',
        title: 'Primera edición',
        changes: [
          'Primera edición del Plan de Negocio: Pizzería Napolitana, con sus cinco ficheros: plan de negocio en Word de 10 secciones, plan financiero en Excel de 9 hojas con fórmulas vivas, checklist de apertura de 80 tareas, calculadora de masa y escandallo por pizza y la guía de equivalencias para Hispanoamérica.',
        ],
      },
    ],
  },
  'plan-negocio-taqueria': {
    version: '1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'La nota inicial relaciona la demanda local con los datos del INE a 1 de enero de 2026. La hoja de supuestos incorpora el salario mínimo de 2027 a jornada completa y recuerda revisar el convenio aplicable.',
        ],
      },
      {
        version: '1.0',
        date: '2026-10-29',
        title: 'Primera edición',
        changes: [
          'Primera edición del Plan de Negocio: Taquería, con sus cinco ficheros: plan de negocio en Word de 10 secciones, plan financiero en Excel de 9 hojas con fórmulas vivas, checklist de apertura de 80 tareas en 6 fases, calculadora del trompo y escandallo por taco de 4 hojas y la guía de equivalencias para Hispanoamérica.',
        ],
      },
    ],
  },
  'plan-negocio-polleria': {
    version: '1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'La nota inicial relaciona la demanda local con los datos del INE a 1 de enero de 2026. La hoja de supuestos incorpora el salario mínimo de 2027 a jornada completa y recuerda revisar el convenio aplicable.',
        ],
      },
      {
        version: '1.0',
        date: '2026-10-29',
        title: 'Primera edición',
        changes: [
          'Primera edición del Plan de Negocio: Pollería y Asador de Pollos, con sus cinco ficheros: plan de negocio en Word de 10 secciones con las cinco corrientes del pollo asado, plan financiero en Excel de 9 hojas con fórmulas vivas, checklist de apertura de 80 tareas en 6 fases, calculadora del pollo, el asador y el escandallo de 4 hojas y la guía de equivalencias para Hispanoamérica.',
        ],
      },
    ],
  },
  'plan-negocio-sushi-bar': {
    version: '1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'La nota inicial relaciona la demanda local con los datos del INE a 1 de enero de 2026. La hoja de supuestos incorpora el salario mínimo de 2027 a jornada completa y recuerda revisar el convenio aplicable.',
        ],
      },
      {
        version: '1.0',
        date: '2026-10-31',
        title: 'Primera edición',
        changes: [
          'Primera edición del Plan de Negocio: Sushi Bar, con sus cinco ficheros: plan de negocio en Word de 10 secciones, plan financiero en Excel de 9 hojas con fórmulas vivas, checklist de apertura de 80 tareas en 6 fases, calculadora del pescado, el arroz y el escandallo de 4 hojas y la guía de equivalencias para Hispanoamérica.',
        ],
      },
    ],
  },
  'plan-negocio-hamburgueseria': {
    version: '1.1',
    updated: '2027-01-01',
    entries: [
      {
        version: '1.1',
        date: '2027-01-01',
        title: 'Revisión de mercado y personal para 2027',
        changes: [
          'La nota inicial relaciona la demanda local con los datos del INE a 1 de enero de 2026. La hoja de supuestos incorpora el salario mínimo de 2027 a jornada completa y recuerda revisar el convenio aplicable.',
        ],
      },
      {
        version: '1.0',
        date: '2026-10-31',
        title: 'Primera edición',
        changes: [
          'Primera edición del Plan de Negocio: Hamburguesería Smash, con sus cinco ficheros: plan de negocio en Word de 10 secciones, plan financiero en Excel de 9 hojas con fórmulas vivas, checklist de apertura de 80 tareas en 6 fases, calculadora de la carne, las patatas y el escandallo de 4 hojas y la guía de equivalencias para Hispanoamérica.',
        ],
      },
    ],
  },
  'plan-negocio-parrillero-asador-eventos': {
    version: '2.3',
    updated: '2027-01-01',
    entries: [
      {
        version: '2.3',
        date: '2027-01-01',
        title: 'Edición 2027 · Mercado y presupuesto de personal',
        changes: [
          'La ficha inicial del documento explica cómo contrastar la demanda local con el Directorio Central de Empresas del INE, con datos a 1 de enero de 2026.',
          'El plan incluye un cálculo de coste laboral con el SMI de 2027, la jornada y el convenio aplicable.',
          'El Excel de planificación financiera compara los sueldos con 18.004 € brutos anuales a jornada completa y ajusta la referencia a la jornada de cada puesto.',
        ],
      },
      {
        version: '2.2',
        date: '2026-10-12',
        title: 'Modelo rehecho: plan financiero de 9 hojas, calculadora de presupuestos, checklist de 83 tareas y plan de negocio en Word',
        changes: [
          'Plan financiero Excel rehecho en 9 hojas: supuestos, inversión inicial, cuenta de resultados a 3 años, punto de equilibrio, escenarios, personal, tesorería de 12 meses, financiación e instrucciones. Las ventas salen de una fórmula —eventos al año × invitados por evento × precio por invitado sin IVA—, con el IVA del servicio al 10 % y el Impuesto de Sociedades de una SL (si arrancas como autónomo, el resultado tributa en el IRPF).',
          'Lo que corregimos de la versión anterior: el modelo no sumaba como un plan financiero de verdad, porque no tenía sueldo del dueño, personal contratado, amortización, IVA, impuestos, préstamo ni tesorería; los ayudantes figuraban como autónomos que facturan en lugar de contratados como fijos discontinuos; y las cifras de inversión y de beneficio del Excel, del Word y de la ficha del producto no cuadraban entre sí.',
          'El modelo recoge lo que de verdad cuesta un servicio itinerante de parrilla: una cocina de apoyo autorizada para la mise en place y el almacén (para eventos no se puede preparar en casa), el sueldo del dueño, la amortización de la furgoneta, las parrillas y el equipo, y un fondo de maniobra. El punto de equilibrio se lee en invitados por evento y en ingresos, y el plan de negocio lo traduce a eventos al año. Tesorería mes a mes con la estacionalidad de bodas y fiestas y la liquidación trimestral del IVA, y hoja de financiación con recursos propios, préstamo con carencia, cuadro de amortización y comprobación de la capacidad de pago.',
          'Calculadora de presupuestos nueva: de los invitados saca la carne cruda, las parrillas, los parrilleros y el carbón que necesitas, suma materia prima, menaje, personal con su Seguridad Social y alquileres, y da el precio por invitado sin IVA y con IVA (10 %), el cobro por adelantado y los importes por tramo de cancelación de particulares y empresas. Los 3 presupuestos de ejemplo —una boda de 110 invitados, un evento de empresa de 70 y una fiesta municipal de 300— se calculan con las mismas fórmulas y sustituyen a los ejemplos de valores fijos de la versión anterior.',
          'Checklist de apertura de 83 tareas en 6 fases, cada una con responsable, plazo y nota: constitución y fiscalidad; cocina de apoyo autorizada, registro sanitario, APPCC, gas, extintores y permisos de fuego, seguros; equipamiento y proveedores; personal y formación; marca y captación; primer evento y primeros 90 días.',
          'Plan de negocio en Word de 10 secciones con encabezados navegables, en A4 y con las mismas cifras que el Excel, más un anexo del fuego al aire libre en 8 comunidades: en terreno forestal o en su franja la restricción se aplica aunque la finca tenga licencia. Fuera las cifras de mercado sin una fuente que las respalde.',
          'Los otros 7 ficheros, revisados: los contratos pasan a ser plantillas orientativas para revisar con tu asesor; el de particulares avisa de que no hay derecho de desistimiento en un servicio con fecha, y los dos llevan fuerza mayor con plan B si una alerta de incendios prohíbe el fuego o el gas. La plantilla de proveedores trae 93 con la columna de estado en «Por verificar», el manual técnico suma la sección de escalado y las temperaturas de la carne, y el catálogo y las experiencias pasan a precios orientativos. Todo en A4.',
          'Número de versión (2.2) en el plan financiero, el checklist, la calculadora y el plan de negocio.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 4 ficheros',
        changes: [
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Metadatos, instrucciones y autoría actualizados en los 4 ficheros.',
        ],
      },
    ],
  },
  'plan-negocio-tapas-bar': {
    version: '2.3',
    updated: '2027-01-01',
    entries: [
      {
        version: '2.3',
        date: '2027-01-01',
        title: 'Edición 2027 · Mercado y presupuesto de personal',
        changes: [
          'La ficha inicial del documento explica cómo contrastar la demanda local con el Directorio Central de Empresas del INE, con datos a 1 de enero de 2026.',
          'El plan incluye un cálculo de coste laboral con el SMI de 2027, la jornada y el convenio aplicable.',
          'El Excel de planificación financiera compara los sueldos con 18.004 € brutos anuales a jornada completa y ajusta la referencia a la jornada de cada puesto.',
        ],
      },
      {
        version: '2.2',
        date: '2026-09-05',
        title: 'El plan financiero se convierte en un modelo con fórmulas, con el IVA de sala del tapas bar al 10 %',
        changes: [
          'El Excel pasa de 6 hojas con cifras fijas a 9 hojas con 742 fórmulas: cambias un dato en una celda verde —el ticket, los clientes al día, el alquiler— y el libro entero se recalcula solo.',
          'Tres hojas nuevas: «0. Supuestos», que concentra todos los datos de partida en un único sitio; «Tesorería 12 meses», con la liquidación del IVA mes a mes; y «Financiación», con el cuadro de amortización del préstamo.',
          'El coste de personal del P&L ya sale de la hoja «Personal» —108.368 € al año para los 7 puestos del tapas bar, con semáforo si un sueldo baja del salario mínimo según su jornada—, y no de una cifra escrita aparte.',
          'IVA por línea de venta: en sala todo va al 10 %, alcohol incluido (art. 91.Uno.2.2.º de la Ley 37/1992 del IVA); el 21 % general sólo alcanza al alcohol que sale por delivery.',
          'Impuesto de Sociedades al 15 % en los dos primeros ejercicios con beneficio, compensando pérdidas anteriores: el tipo que corresponde a una empresa de nueva creación.',
          'El checklist de apertura pasa de 63 a 73 trámites: suma RGPD, registro horario, Veri*factu, gestor de residuos, desinsectación/desratización (DDD) y derechos de autor por la música ambiental de la barra.',
          'El documento Word (plan de negocio DOCX) sigue en la versión anterior y no se ha actualizado en esta revisión: las cifras válidas de este plan son las del Excel; el Word se pondrá al día en la próxima versión.',
          'Número de versión (2.2) en los dos ficheros.',
        ],
      },
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión completa de los 2 ficheros',
        changes: [
          'Desplegable ✓ / ☐ / N/A en la columna de marca, resaltado en verde al marcar y contador de tareas.',
          'Impresión en A4 configurada en todas las hojas: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Número de versión (1.1) en la hoja de instrucciones de los ficheros que la incluyen.',
          'Metadatos, instrucciones y autoría actualizados en los 2 ficheros.',
        ],
      },
    ],
  },
  'mega-pack-tareas': {
    version: '1.1',
    updated: '2026-08-22',
    entries: [
      {
        version: '1.1',
        date: '2026-08-22',
        title: 'Revisión 1.1 de todos los kits incluidos',
        changes: [
          'Los totales de los checklists se ven también en el móvil y en visores que no recalculan (valores guardados en el fichero).',
          'Impresión en A4 configurada en todas las hojas de los 13 kits: ajuste a una página de ancho, cabecera repetida en cada página y pie con numeración.',
          'Columna de marca con desplegable y resaltado en verde al marcar en todos los kits; el total de tareas completadas se recalcula en las hojas de checklist (en marisquería, panadería, food truck y tapas bar la marca va en la columna OK, sin contador).',
          'Metadatos y autoría actualizados en los ficheros de los 13 kits.',
          'El Kit Pastelería incluido pasa a su versión 2.0, con cuatro plantillas nuevas.',
        ],
      },
    ],
  },
};

const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

/** Mismo registro para la nota de la ficha y el historial de descargas. */
export function kitUpdateNote(id: import('./kit-items').KitId): string {
  const { version, updated } = PRODUCT_CHANGELOGS[id];
  const [year, month] = updated.split('-').map(Number);
  return `Producto actualizado · Versión ${version} · ${MESES[month - 1]} ${year}`;
}

/** "18 de agosto de 2026" a partir de "2026-08-18" (sin depender de Intl/timezone). */
export function formatFechaLarga(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${d} de ${MESES[m - 1]} de ${y}`;
}

/** "18/08/2026" a partir de "2026-08-18". */
export function formatFechaCorta(iso: string): string {
  const [y, m, d] = iso.split('-');
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}

// Tienda internacional EN (2026-09-24): fechas en inglés para los dashboards EN. Sin formato
// numérico (09/24 en EE. UU. y 24/09 en el Reino Unido se leen al revés): mes con letras.
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** "August 18, 2026" a partir de "2026-08-18" (sin depender de Intl/timezone). */
export function formatDateLong(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/** "Aug 18, 2026" a partir de "2026-08-18". */
export function formatDateShort(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${MONTHS[m - 1].slice(0, 3)} ${d}, ${y}`;
}
