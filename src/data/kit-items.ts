// Catálogo que comparten los paneles. Las direcciones de descarga quedan fuera del JS de cliente.
export const KIT_ITEMS = {
  'pack-appcc': [
    { key: 'temp-diario', title: 'Registro Temperaturas Diario', desc: 'Control 2x/día de cámaras, congeladores y exposición con alertas automáticas.', format: 'xlsx' },
    { key: 'temp-recepcion', title: 'Temperaturas Recepción', desc: 'Control de temperatura en recepción de mercancías con límites por producto.', format: 'xlsx' },
    { key: 'plan-limpieza', title: 'Plan de Limpieza y Desinfección', desc: 'Plan maestro L+D con 32 zonas pre-rellenadas y frecuencias, dentro y fuera del local.', format: 'xlsx' },
    { key: 'registro-limpieza', title: 'Registro Limpieza Diaria', desc: 'Checklist diario por turno con verificación y firma.', format: 'xlsx' },
    { key: 'recepcion', title: 'Checklist Recepción Mercancías', desc: 'Verificación de temperatura, caducidad, etiquetado y envase.', format: 'xlsx' },
    { key: 'trazabilidad', title: 'Registro de Trazabilidad', desc: 'Entrada/salida de productos con lote, proveedor y fechas.', format: 'xlsx' },
    { key: 'plagas', title: 'Control de Plagas (DDD)', desc: 'Registro de actuaciones DDD con certificados y calendario.', format: 'xlsx' },
    { key: 'alergenos', title: 'Matriz de Alérgenos', desc: 'Los 14 alérgenos × platos de tu carta con desplegables S/T/N.', format: 'xlsx' },
    { key: 'aceite', title: 'Control Aceite de Fritura', desc: 'Test de compuestos polares con alertas OK/VIGILAR/CAMBIAR.', format: 'xlsx' },
    { key: 'agua', title: 'Control de Agua Potable', desc: 'Cloro residual, aspecto y análisis externos.', format: 'xlsx' },
    { key: 'acciones', title: 'Acciones Correctivas', desc: 'Incidencias con causa, medida adoptada y verificación.', format: 'xlsx' },
    { key: 'haccp', title: 'Análisis Peligros HACCP', desc: 'Identificación de peligros en 7 fases con PCC y límites críticos.', format: 'xlsx' },
    { key: 'higiene', title: 'Checklist Higiene Personal', desc: 'Normas de indumentaria, manos y conducta para imprimir.', format: 'xlsx' },
    { key: 'fichas-alergenos', title: 'Fichas 14 Alérgenos', desc: 'Fichas imprimibles con descripción y dónde se encuentran.', format: 'xlsx' },
    { key: 'guia-inspeccion', title: 'Guía Inspección Sanidad', desc: 'Los 25 puntos que revisa el inspector con autoevaluación.', format: 'xlsx' },
    { key: 'coccion', title: 'Cocción y Regeneración', desc: 'Control de temperatura en el centro del producto con alerta OK/REPETIR.', format: 'xlsx' },
    { key: 'enfriamiento', title: 'Enfriamiento y Descongelación', desc: 'Enfriamiento en la zona de peligro (60→10 °C) y descongelación en cámara.', format: 'xlsx' },
    { key: 'anisakis', title: 'Congelación Anisakis', desc: 'Registro del PCC de congelación preventiva (−20 °C 24h o −35 °C 15h).', format: 'xlsx' },
    { key: 'termometros', title: 'Verificación de Termómetros', desc: 'Comprobación mensual de sondas con hielo fundente o ebullición.', format: 'xlsx' },
    { key: 'bonus-formacion', title: 'BONUS: Registro Formación', desc: 'Formación del personal en seguridad alimentaria.', format: 'xlsx' },
    { key: 'bonus-protocolo', title: 'BONUS: Protocolo Alerta', desc: 'Cartel imprimible con los 7 pasos ante alerta alimentaria.', format: 'xlsx' },
    { key: 'guia-equivalencias', title: 'Guía de Equivalencias para tu país', desc: 'Vocabulario, impuestos, sanidad, normas laborales y unidades de 20 países para adaptar tu producto.', format: 'docx' },
  ],
  'kit-escandallos': [
    { key: 'estandar', title: 'Escandallo Estándar', desc: 'Plantilla completa para platos a la carta con fórmulas automáticas.', format: 'xlsx' },
    { key: 'degustacion', title: 'Menú Degustación', desc: 'Para menús de 5 a 9 pases con resumen de coste global.', format: 'xlsx' },
    { key: 'menu-dia', title: 'Menú del Día', desc: 'Primer plato, segundo, postre y extras con rotación semanal.', format: 'xlsx' },
    { key: 'cocktails', title: 'Cocktails y Bebidas', desc: 'Escandallos de cocktails con medidas exactas y merma de destilados.', format: 'xlsx' },
    { key: 'pasteleria', title: 'Pastelería', desc: 'Mermas reales de pastelería y rendimiento por receta.', format: 'xlsx' },
    { key: 'catering', title: 'Catering', desc: 'Materia prima + personal + logística en un solo presupuesto.', format: 'xlsx' },
    { key: 'cafeteria', title: 'Cafetería / Brunch', desc: 'Food cost objetivo 25-30% con ejemplos reales de cafetería.', format: 'xlsx' },
    { key: 'food-truck', title: 'Food Truck', desc: 'Street food con punto de equilibrio diario incluido.', format: 'xlsx' },
    { key: 'mermas', title: 'Control de Mermas', desc: 'Registro semanal del desperdicio en 16 categorías, con semáforo y gráfico de evolución.', format: 'xlsx' },
    { key: 'calculadora-pvp', title: 'Calculadora de PVP', desc: 'PVP recomendado para 10 tipos de establecimiento.', format: 'xlsx' },
    { key: 'dashboard', title: 'Dashboard Mensual', desc: 'Seguimiento de food cost durante 12 meses consecutivos.', format: 'xlsx' },
    { key: 'test-rendimiento', title: 'Test de Rendimiento', desc: 'Despiece y cocción: pesa la pieza y obtén la merma real que llevas a tu escandallo.', format: 'xlsx' },
    { key: 'lista-precios', title: 'Lista de Precios de Ingredientes', desc: 'Precios de tus proveedores en una sola hoja, con alerta cuando un ingrediente sube.', format: 'xlsx' },
    { key: 'bonus-mermas', title: 'BONUS: Mermas + Inventario', desc: 'Plantilla avanzada de control de mermas con inventario integrado.', format: 'xlsx' },
    { key: 'bonus-guia', title: 'BONUS: Guía Food Cost en 30 Días', desc: 'Guía paso a paso en PDF para bajar tu food cost 3-7 puntos en un mes.', format: 'pdf' },
    { key: 'guia-equivalencias', title: 'Guía de Equivalencias para tu país', desc: 'Vocabulario, impuestos, sanidad, normas laborales y unidades de 20 países para adaptar tu producto.', format: 'docx' },
  ],
  'kit-gestion-personal': [
    { key: 'cuadrante', title: 'Cuadrante de Turnos', desc: 'Semanal y mensual con las 4 alertas legales: descansos y jornada máxima.', format: 'xlsx' },
    { key: 'horas-extra', title: 'Control de Horas Extra', desc: 'Registro y cálculo automático de coste según tu convenio (recargo editable).', format: 'xlsx' },
    { key: 'coste-laboral', title: 'Coste Laboral Mensual', desc: 'Ratio coste/ventas con semáforo por tipo de negocio y previsión por servicio.', format: 'xlsx' },
    { key: 'onboarding', title: 'Onboarding Nuevo Empleado', desc: '50 tareas: documentación, formación, equipamiento.', format: 'xlsx' },
    { key: 'vacaciones', title: 'Planificación Vacaciones', desc: 'Calendario anual por semanas, solicitudes y cobertura mínima.', format: 'xlsx' },
    { key: 'evaluacion', title: 'Evaluación de Desempeño', desc: '10 competencias, scoring 1-5, histórico trimestral.', format: 'xlsx' },
    { key: 'directorio', title: 'Directorio de Plantilla', desc: 'Base de datos, convenio, vencimientos de contrato y carnets.', format: 'xlsx' },
    { key: 'bonus-briefing', title: 'BONUS: Briefing Cambio de Turno', desc: 'Traspaso entre turnos + arqueo de caja con lectura Z y temperaturas al relevo (APPCC).', format: 'xlsx' },
    { key: 'bonus-calculadora', title: 'BONUS: Calculadora Plantilla Óptima', desc: 'Cuántos empleados necesitas según tus covers y días de apertura.', format: 'xlsx' },
    { key: 'guia-equivalencias', title: 'Guía de Equivalencias para tu país', desc: 'Vocabulario, impuestos, sanidad, normas laborales y unidades de 20 países para adaptar tu producto.', format: 'docx' },
  ],
} as const;

export type KitId = keyof typeof KIT_ITEMS;

// Solo el pie sigue el calendario. La edición del kit mantiene su fecha real.
export const kitCopyrightYear = (now = new Date()) =>
  new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', year: 'numeric' }).format(now);

export function kitCounts(id: KitId) {
  const items = KIT_ITEMS[id];
  const bonus = items.filter(item => item.key.startsWith('bonus-') || item.key === 'guia-equivalencias').length;
  return { main: items.length - bonus, bonus, total: items.length };
}
