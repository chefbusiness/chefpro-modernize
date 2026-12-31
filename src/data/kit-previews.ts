// Recortes del área de impresión con datos ficticios. El cliente recibe las plantillas originales.
import type { KitId } from './kit-items.ts';

interface Preview {
  key: string;
  src: string;
  title: string;
  alt: string;
  highlight: string;
  caption: string;
}

const base = '/images/productos-digitales/pack-appcc/v2-1';

export const KIT_PREVIEWS = {
  'pack-appcc': [
    {
      key: 'temp-diario', src: `${base}/temp-diario.webp`, title: 'Temperaturas por turno',
      alt: 'Registro de una semana con lecturas de mañana y tarde. El miércoles la cámara marca 6,5 °C.',
      highlight: 'Una alerta en 14 lecturas',
      caption: 'El miércoles la cámara llega a 6,5 °C. El turno de mañana abre la incidencia INC-001 y el de tarde registra 3,5 °C.',
    },
    {
      key: 'aceite', src: `${base}/aceite.webp`, title: 'Aceite de fritura',
      alt: 'Dos freidoras con porcentajes de componentes polares, temperaturas y avisos para vigilar o cambiar el aceite.',
      highlight: 'Del 21 % al aviso de cambio',
      caption: 'El equipo refuerza la vigilancia de la primera freidora. En la segunda, al llegar al 25 %, anota el cambio de aceite y la limpieza.',
    },
    {
      key: 'temp-recepcion', src: `${base}/temp-recepcion.webp`, title: 'Recepción de mercancías',
      alt: 'La fila de guisantes congelados muestra −14 °C frente a un máximo de −18 °C y el aviso RETENER.',
      highlight: 'Una entrega a −14 °C',
      caption: 'Los guisantes llegan por encima del límite. El responsable identifica el lote y deja constancia de la devolución al proveedor.',
    },
    {
      key: 'acciones', src: `${base}/acciones.webp`, title: 'Acciones correctivas',
      alt: 'Registro de incidencias con causas, actuaciones, responsables y estado de cierre.',
      highlight: 'Qué pasó tras la alerta de la cámara',
      caption: 'La incidencia INC-001 identifica la nata afectada, la causa del fallo y quién comprobó que la cámara volvía a funcionar.',
    },
    {
      key: 'alergenos', src: `${base}/alergenos.webp`, title: 'Alérgenos de la carta',
      alt: 'Matriz de platos y catorce grupos de alérgenos con columnas separadas para cereales y frutos de cáscara.',
      highlight: 'El detalle detrás de cada plato',
      caption: 'En la tarta de queso de ejemplo se distingue el trigo de las posibles trazas de almendra. Sala puede consultar la ficha antes de responder.',
    },
    {
      key: 'coccion', src: `${base}/coccion.webp`, title: 'Cocción y regeneración',
      alt: 'Controles de temperatura en el centro, duración y segundos de mantenimiento para varias elaboraciones.',
      highlight: '74 °C durante 15 segundos',
      caption: 'Las croquetas alcanzan el objetivo dentro del plazo. El estofado lleva 61 minutos fuera del frío y queda marcado con una alerta.',
    },
    {
      key: 'enfriamiento', src: `${base}/enfriamiento.webp`, title: 'Enfriamiento rápido',
      alt: 'Tabla de enfriamiento con las dos horas de control, temperaturas, duración y destino de cada lote.',
      highlight: 'El tiempo exacto cambia la decisión',
      caption: 'El caldo llega a 6 °C en 1 h 35 min. El estofado sigue a 14 °C tras dos horas y queda registrada la incidencia INC-005.',
    },
    {
      key: 'anisakis', src: `${base}/anisakis.webp`, title: 'Congelación por anisakis',
      alt: 'Registro de congelación por lotes. La fila del calamar a −20 °C señala un minuto pendiente para completar las 24 horas.',
      highlight: '23 h 59 min siguen siendo insuficientes',
      caption: 'A −20 °C, un minuto de diferencia mantiene el lote de calamar en alerta. La hoja conserva el inicio, el fin y la prueba del tratamiento.',
    },
    {
      key: 'guia-inspeccion', src: `${base}/guia-inspeccion.webp`, title: 'Autoevaluación de higiene',
      alt: 'Primeros controles de la autoevaluación de higiene. La revisión de incidencias está señalada para mejorar.',
      highlight: '25 puntos para revisar con el equipo',
      caption: 'Cada punto indica qué comprobar y dónde encontrar el registro de apoyo. El responsable identifica qué debe mejorar antes del siguiente servicio.',
    },
  ],
} as const satisfies Partial<Record<KitId, readonly Preview[]>>;
