"""Revisión de los ejemplos, los carteles y la autoevaluación de los libros 12 a 15."""

from copy import copy


def actualizar(n, wb):
    """Actualiza el libro en memoria, conservando su estructura y campos de entrada."""
    revisiones = {
        12: ("Análisis Peligros", _peligros),
        13: ("Higiene Personal", _higiene),
        14: ("14 Alérgenos", _alergenos),
        15: ("25 Puntos Inspección", _inspeccion),
    }
    nombre, revisar = revisiones[n]
    revisar(wb["Instrucciones"], wb[nombre])


def _columna(hoja, letra, valores):
    for fila, valor in valores.items():
        hoja[f"{letra}{fila}"] = valor


def _bloque(hoja, fila, columna, filas):
    for i, valores in enumerate(filas, fila):
        for j, valor in enumerate(valores, columna):
            hoja.cell(i, j).value = valor


def _riesgo(fila):
    # Una fila sin usar queda vacía. Pegar valores en Excel puede saltarse la validación.
    e, f = f"$E{fila}", f"$F{fila}"

    def valido(c):
        return f'OR({c}="Alta",{c}="Media",{c}="Baja")'

    def puntos(c):
        return f'IF({c}="Alta",3,IF({c}="Media",2,1))'

    producto = f"{puntos(e)}*{puntos(f)}"
    return (
        f'=IF(COUNTA($A{fila}:$F{fila},$H{fila}:$M{fila})=0,"",'
        f'IF(OR(ISERROR({e}),ISERROR({f})),"REVISAR",'
        f'IF(AND({valido(e)},{valido(f)}),'
        f'IF({producto}=9,"Crítico",IF({producto}=6,"Alto",'
        f'IF({producto}>=3,"Medio","Bajo"))),"REVISAR")))'
    )


def _peligros(guia, hoja):
    _columna(guia, "B", {
        2: "Análisis de peligros del plan APPCC",
        4: "Cómo adaptar el análisis a tu cocina",
        6: "Recorre el proceso con el equipo. Identifica qué puede salir mal en cada fase y qué medida evita el daño. Designa a la persona responsable del sistema.",
        7: "Las filas 5 a 25 son 21 ejemplos en siete fases. Sustituye lo que no hagas y añade los peligros que falten hasta la fila 35. Conserva las fórmulas de G.",
        8: "Adapta las medidas, frecuencias y responsables al local. Justifica las decisiones con las recetas, los equipos, los proveedores y el público al que sirves.",
        10: "Cómo interpretar el nivel de riesgo",
        12: "Elige la probabilidad y la gravedad en E y F. Alta vale 3, Media 2 y Baja 1. El producto da riesgo bajo (1 o 2), medio (3 o 4), alto (6) o crítico (9). Si aparece REVISAR, comprueba los dos datos.",
        13: "La puntuación orienta la evaluación. Decide en H si el control es esencial en esta fase, si hay otra etapa eficaz y cómo detectarías a tiempo una desviación.",
        14: "Justifica cada elección. Un peligro puede requerir un punto de control crítico (PCC), un prerrequisito operativo (PPRo) o medidas generales de higiene (NO).",
        16: "Los siete principios del APPCC en la tabla",
        18: "1. Identifica el peligro, su causa y la medida preventiva en A a D. Valora probabilidad y gravedad en E a G.",
        19: "2. Decide qué etapas son PCC y registra tu elección en H.",
        20: "3. Fija en I un límite crítico validado para cada PCC. Para los demás controles, indica qué criterio aplicar.",
        21: "4. Define en K quién vigila, qué mide, cómo y con qué frecuencia.",
        22: "5. En L indica cómo controlar el producto afectado y corregir la causa. Deja constancia en el registro 11.",
        23: "6. En M define quién verifica que la medida funciona, cuándo y con qué pruebas.",
        24: "7. En J indica dónde conservar cada comprobación. Añade a los registros del kit las evidencias propias del local.",
        26: "Normativa de referencia para España",
        28: "El art. 5 del Reglamento (CE) 852/2004 y el art. 20 del RD 1021/2022 permiten adaptar el sistema a la actividad y al tamaño del local.",
        29: "Consulta el art. 30 del RD 1086/2020 para conservación, enfriamiento, recalentamiento y comidas testigo. Los arts. 4, 5 y 9 del RD 1021/2022 regulan temperaturas, congelación y huevo.",
        30: "Los arts. 18 y 19 del Reglamento (CE) 178/2002 regulan la trazabilidad, retirada y comunicación de riesgos. Consulta el protocolo BONUS-02.",
        31: "Para los alérgenos, aplica el anexo II del Reglamento (UE) 1169/2011 y los arts. 4 y 6 del RD 126/2015. Contrasta cada receta con el registro 08.",
        32: "Para anisakis, consulta el art. 8 del RD 1021/2022 y el anexo III, sección VIII, capítulo III, parte D, del Reglamento (CE) 853/2004.",
        33: "Desde el 1 de julio de 2026, el Reglamento (UE) 2024/2895 modifica el criterio de Listeria del Reglamento (CE) 2073/2005 para determinados alimentos listos para el consumo. Revisa la vida útil que les asignas.",
        34: "Para el aceite de fritura, consulta el apartado 6.3 de la Orden de 26 de enero de 1989. Para el agua de consumo, revisa el RD 3/2023 y tu plan de control.",
    })
    hoja["A1"] = "Análisis de peligros del plan APPCC"
    hoja["A2"] = "Establecimiento ____________________    Fecha ___/___/______    Revisión n.º _____    Responsable del sistema ____________________"
    hoja.merge_cells("A2:M2")
    hoja["H4"] = "Tipo de control"
    hoja["I4"] = "Límite crítico o criterio de control"
    hoja["J4"] = "Registro o evidencia"
    hoja["K4"] = "Vigilancia y responsable"
    hoja["M4"] = "Verificación y responsable"
    _ejemplos(hoja)
    for fila in range(5, 36):
        hoja[f"G{fila}"] = _riesgo(fila)
    for dv in hoja.data_validations.dataValidation:
        if "E5" in dv:
            dv.error = "Elige Alta, Media o Baja en E y F. Corrige los valores que den REVISAR."
        elif "H5" in dv:
            dv.error = "Elige PCC, PPRo o NO según el análisis del proceso."
    _columna(hoja, "A", {
        37: "Peligros descritos",
        38: "Puntos de control crítico (PCC)",
        39: "Prerrequisitos operativos (PPRo)",
        41: "La columna G estima el riesgo. En H, elige PCC si el control en esa fase es esencial y tiene límites críticos validados. Usa PPRo para un prerrequisito que requiere vigilancia específica y NO para medidas generales de higiene.",
        42: "El nivel de riesgo por sí solo no decide el tipo de control. Si G indica REVISAR, completa o corrige E y F antes de cerrar el análisis. Justifica el control elegido y quién lo verifica.",
        43: "Ante una desviación, separa e identifica el lote, detén su uso y anota la causa, el destino y la verificación en el registro 11. Si el producto ya ha salido, aplica el protocolo BONUS-02.",
        44: "Revisa las filas de ejemplo con tu equipo antes de usarlas y siempre que cambien las recetas, los equipos, los proveedores o el proceso. Anota la fecha y el número de revisión.",
    })
    hoja["H37"] = '=COUNTA(C5:C35)'
    hoja["H38"] = '=COUNTIFS(C5:C35,"<>",H5:H35,"PCC")'
    hoja["H39"] = '=COUNTIFS(C5:C35,"<>",H5:H35,"PPRo")'


def _ejemplos(hoja):
    # Se conservan las fases y las valoraciones de partida. G se calcula en _peligros.
    hoja["B10"] = "B (Biológico)"
    _bloque(hoja, 5, 3, (
        ("Pérdida de frío durante el transporte", "Comprueba la temperatura interna de una muestra representativa y el historial de transporte."),
        ("Alérgeno sin identificar en un ingrediente", "Contrasta el lote y la etiqueta con la ficha técnica. Comprueba los cambios de composición."),
        ("Cuerpos extraños por rotura del envase", "Revisa embalajes y envases antes de almacenar."),
        ("Pérdida de frío en cámaras, vitrinas y congeladores", "Ajusta cada equipo al alimento más exigente. Comprueba el producto con una sonda verificada."),
        ("Contaminación del alimento listo para servir por goteo de crudos", "Guarda los crudos protegidos, separados y por debajo de los alimentos listos para consumo."),
        ("Uso de alimentos caducados o sin identificar", "Da salida primero a lo que antes caduca. Distingue caducidad de consumo preferente."),
        ("Contaminación por plagas en almacén, cocina o residuos", "Revisa las vías de entrada, cierra los residuos y mantén el plan de control de plagas."),
        ("Descongelación sin control de tiempo, temperatura o goteo", "Planifica las tandas. Descongela en cámara, con el alimento protegido y el exudado separado."),
        ("Anisakis en pescados marinos o cefalópodos crudos o con tratamiento insuficiente", "Acredita la congelación o la exención aplicable por lote. Informa al cliente de la congelación o de la exención por acuicultura."),
        ("Uso de huevo crudo sin tratamiento térmico suficiente", "En salsas frías y otras recetas sin tratamiento suficiente, utiliza ovoproductos de establecimientos autorizados."),
        ("Agua no apta para cocinar, lavar alimentos o producir hielo", "Identifica el suministro y los puntos de uso. Aplica tu plan de control del agua."),
        ("Contaminación por tablas, cuchillos o superficies", "Separa tareas. Limpia y desinfecta equipos y superficies entre usos incompatibles."),
        ("Contacto cruzado con alérgenos en cocina", "Revisa ingredientes y guarniciones. Separa útiles y equipos. Usa aceite y agua de cocción exclusivos."),
        ("Fragmentos de estropajo, metal o plástico", "Revisa el estado de los útiles antes del servicio y al terminar la limpieza."),
        ("Tratamiento térmico insuficiente en cocción o regeneración", "Aplica la ficha validada de la receta. Mide con sonda en el centro y registra los tiempos."),
        ("Degradación del aceite de fritura", "Controla temperatura y compuestos polares. Ajusta la frecuencia a la carga de trabajo."),
        ("Pérdida de temperatura durante el mantenimiento en caliente", "Precalienta el equipo y repón por tandas pequeñas. Comprueba el alimento con sonda."),
        ("Enfriamiento lento de la comida recién cocinada", "Usa abatidor o recipientes poco profundos. Protege el alimento y mide en el centro."),
        ("Conservación de elaborados más allá de su vida útil", "Justifica la vida útil y el frío según la receta. Revisa el criterio de Listeria cuando proceda."),
        ("Exposición sin control de temperatura durante el servicio", "Usa equipos adecuados. Repón pequeñas cantidades y separa cada tanda."),
        ("Información incompleta sobre alérgenos en sala", "Comprueba la matriz antes de ofrecer el plato y cada vez que cambie una receta o un ingrediente."),
    ))
    # Columnas I a M, desde la recepción hasta el servicio.
    _bloque(hoja, 5, 9, (
        ("Según la familia del 02. Pescado fresco 0–4 °C, carne picada ≤2 °C, aves ≤4 °C y congelados ≤−18 °C. Consulta la etiqueta cuando proceda.",
         "02 Temperaturas de recepción", "El receptor mide en cada entrega.",
         "RETENER y separar el lote. Verificar el transporte y documentar la aceptación o el rechazo.",
         "El responsable revisa cada desviación y contrasta el 02 con los albaranes cada mes."),
        ("Información legible de los alérgenos presentes según el anexo II del Reglamento (UE) 1169/2011.",
         "05 Recepción y fichas de proveedor", "El receptor contrasta cada entrega.",
         "Inmovilizar la referencia hasta confirmar la composición. Revisar la matriz 08 antes de usarla.",
         "El responsable contrasta fichas y matriz tras cada cambio de proveedor o receta."),
        ("Envases limpios e íntegros, sin fugas ni hinchazón anómala.",
         "05 Recepción de mercancías", "El receptor revisa cada entrega.",
         "Separar las unidades dañadas y comprobar el resto del lote.",
         "El responsable revisa el 05 y las incidencias de envases cada mes."),
        ("Respeta el límite del producto. Congelados ≤−18 °C. Objetivo interno de vitrina fría de 0 a 4 °C. Ajusta el equipo si el alimento exige más frío.",
         "01 Temperaturas y 19 Sondas", "El turno revisa cada equipo al abrir, al cerrar y tras una alarma.",
         "Trasladar a un equipo apto. Retener y evaluar el lote según tiempo y temperatura reales.",
         "El responsable contrasta semanalmente el 01 con las lecturas del producto."),
        ("Alimentos protegidos, separados e identificados. Sin goteos sobre otros productos.",
         "04 Limpieza y 11 Incidencias", "El personal de cocina comprueba la colocación tras cada reposición.",
         "Aislar los alimentos expuestos, limpiar y desinfectar. Descartar los contaminados.",
         "El jefe de cocina revisa la distribución de las cámaras al cierre."),
        ("Lote identificable, caducidad vigente y envase en condiciones de uso.",
         "06 Trazabilidad", "Almacén comprueba las fechas al reponer. Cocina revisa antes de usar.",
         "Separar y marcar los caducados para desecharlos. Bloquear los lotes sin identificar.",
         "El responsable comprueba cada semana etiquetas, existencias y salidas."),
        ("Sin indicios de actividad ni vías de entrada abiertas. Dispositivos de control íntegros.",
         "07 Control de plagas", "El encargado revisa las zonas sensibles al abrir y los dispositivos según el plan.",
         "Aislar la zona y retirar alimentos afectados. Corregir el acceso y solicitar intervención si procede.",
         "El responsable comprueba tras cada incidencia que el foco se ha eliminado."),
        ("Criterio interno del 17. Cámara a 0–4 °C y puesta en uso en ≤24 h desde el inicio. Respeta las condiciones más estrictas del producto.",
         "17 Descongelación", "Cocina anota el inicio, la puesta en uso y la temperatura de cámara por lote.",
         "Retener y evaluar el lote. Si no se acredita un proceso seguro, desechar.",
         "El jefe de cocina revisa semanalmente los tiempos del 17 y el frío del 01."),
        ("En todo el producto, ≤−20 °C durante ≥24 h o ≤−35 °C durante ≥15 h. Para inactivar anisakis por calor, ≥60 °C en el centro durante ≥1 min.",
         "18 Anisakis y justificantes del lote", "El jefe de cocina verifica el lote, el tiempo efectivo o el documento del proveedor.",
         "Bloquear el servicio en crudo si falta evidencia. Aplicar un tratamiento seguro y documentado o descartar.",
         "El responsable revisa el 18, las declaraciones de acuicultura por lote y la información al cliente."),
        ("Con huevo crudo, alcanza ≥70 °C durante 2 s en el centro o aplica un tratamiento equivalente. La opción de 63 °C durante 20 s exige consumo inmediato.",
         "05 Recepción, 16 Cocción y etiqueta", "Cocina verifica el ingrediente y la combinación de tiempo y temperatura por tanda.",
         "Apartar la tanda dudosa. Si falta un tratamiento seguro, desechar y rehacer con ovoproducto autorizado.",
         "En platos no estables del art. 9.1.a y con ovoproducto del 9.2, verifica fecha y hora de elaboración, ≤8 °C y consumo en ≤24 h desde entonces."),
        ("Agua apta en el punto de uso según el plan. El aspecto y el cloro por sí solos no acreditan potabilidad.",
         "10 Agua y boletines aplicables", "El responsable revisa los puntos según el suministro y tras incidencias.",
         "Suspender el uso, emplear agua apta y evaluar los alimentos y el hielo afectados.",
         "El responsable verifica los resultados y la aptitud antes de reabrir el punto."),
        ("Útiles limpios y desinfectados entre crudo y cocinado. Respeta la dosis y el tiempo de contacto del producto.",
         "03 Plan y 04 Limpieza", "El jefe de partida comprueba los útiles antes de cada cambio de tarea.",
         "Detener la tarea y retirar el alimento afectado. Repetir limpieza y desinfección.",
         "El jefe de cocina observa semanalmente la práctica y revisa el 04."),
        ("Ingredientes comprobados y medios sin contacto con el alérgeno declarado. Aplica la ficha 14.",
         "08 Alérgenos y 11 Incidencias", "El jefe de partida confirma con sala cada comanda con alergia.",
         "Parar la salida, avisar a sala y rehacer el plato solo si se controla el riesgo.",
         "El responsable comprueba el procedimiento al cambiar la carta y tras una incidencia."),
        ("Utensilios íntegros, sin filamentos ni piezas sueltas.",
         "04 Limpieza y 11 Incidencias", "Cocina revisa los útiles antes de utilizarlos.",
         "Retirar el utensilio y aislar el producto afectado. Desechar si hay riesgo de fragmentos.",
         "El jefe de cocina comprueba las sustituciones antes del siguiente uso."),
        ("Cocción a ≥75 °C en el centro como objetivo interno del 16. Regeneración ordinaria a ≥74 °C durante ≥15 s en el centro en ≤60 min desde la salida del frigorífico.",
         "16 Cocción y regeneración", "Cocina comprueba cada tanda y cronometra la regeneración.",
         "Parar la salida. Corregir dentro del plazo seguro o desechar. Descartar siempre lo recalentado que sobre.",
         "El encargado revisa el 16 con las fichas y el 19. Documenta cualquier tratamiento equivalente."),
        ("Compuestos polares <25 %. Criterios internos del 09 para vigilar desde el 20 % y limitar la temperatura a 180 °C.",
         "09 Aceite de fritura", "El jefe de partida controla cada freidora según el uso y tras incidencias.",
         "CAMBIAR el aceite al alcanzar el 25 % de polares o si se superan 180 °C. Comprobar la freidora.",
         "El responsable revisa el 09 y los justificantes de recogida cada mes."),
        ("Producto a ≥63 °C. El ajuste de 65 °C del equipo es un margen interno. Comprueba la temperatura real del alimento.",
         "01 Equipo y lectura del alimento con sonda", "Cocina mide en el montaje, en cada reposición y durante el servicio según el plan.",
         "Retirar y aislar la tanda. Evaluar la exposición y desechar si no se acredita su seguridad.",
         "El jefe de cocina contrasta las temperaturas del alimento y del equipo durante el servicio."),
        ("De 60 °C a 10 °C en el centro en menos de 120 min. Continuar sin demora hasta alcanzar la temperatura de conservación.",
         "17 Enfriamiento", "Cocina anota horas y temperaturas por tanda y comprueba el centro antes del límite.",
         "Si tarda 120 min o más, bloquear la tanda y registrar la desviación. Descartar si no se acredita seguridad.",
         "El jefe de cocina revisa los tiempos y la temperatura final de conservación al cierre."),
        ("Comida preparada refrigerada con vida útil <24 h a ≤8 °C y >24 h a ≤4 °C. Para 24 h exactas se propone ≤4 °C. Revisa las reglas específicas.",
         "06 Trazabilidad, 01 y ficha técnica", "Cocina verifica etiquetas, tiempos y temperaturas antes de cada servicio.",
         "Apartar lo mal identificado. Desechar si ha caducado o no se acredita su seguridad.",
         "El responsable revisa la vida útil al cambiar la receta, el proceso o el envase."),
        ("En caliente ≥63 °C en el alimento. En frío aplica el límite del producto y el objetivo interno de vitrina de 0 a 4 °C.",
         "01 Equipo, lectura con sonda y 11 Incidencias", "Sala comprueba el producto en cada reposición y durante la exposición.",
         "Retirar la tanda y comprobar el tiempo fuera de control. Desechar si falta evidencia de seguridad.",
         "El encargado coteja las lecturas con las tandas servidas al acabar el turno."),
        ("Información accesible antes de comprar, sin coste. Si es oral, respaldo escrito o electrónico y aviso visible cuando corresponda.",
         "08 Matriz y ficha 14", "Sala contrasta la oferta con cocina antes del servicio y ante cada cambio.",
         "Suspender la oferta hasta aclarar la composición. Ante una posible reacción, seguir la ficha 14.",
         "El responsable contrasta carta, matriz y etiquetas tras cada cambio."),
    ))


def _higiene(guia, hoja):
    _columna(guia, "B", {
        2: "Lista de control de higiene personal",
        6: "Adapta la lista al puesto. Deja una copia visible en el vestuario o en el acceso a la cocina.",
        7: "Comprueba la ropa y el estado de salud al empezar el turno. Observa el lavado de manos y los cambios de tarea durante el servicio.",
        8: "El encargado marca lo comprobado, fecha y firma. Una revisión semanal es una propuesta interna. Corrige de inmediato cualquier riesgo y anótalo en el registro 11.",
        10: "Formación y supervisión",
        12: "La empresa debe supervisar e instruir o formar al personal según sus tareas. Quien gestione el APPCC necesita formación adecuada. Anota en BONUS-01 qué se enseñó y cómo se comprobó en el puesto.",
        14: "Cuándo detener la manipulación",
        16: "Comunica de inmediato cualquier síntoma que pueda contaminar los alimentos, como diarrea, vómitos o una herida infectada. Si hay riesgo, deja de manipular y sal de la zona.",
        17: "El responsable evalúa el riesgo, protege los alimentos afectados y decide la reincorporación conforme al protocolo y las indicaciones sanitarias. Evita anotar datos de salud en el cartel.",
    })
    _columna(hoja, "B", {
        2: "Higiene personal en la zona de manipulación",
        3: "Comprueba estos puntos al empezar y durante el turno.",
        6: "Uniforme limpio y reservado para el trabajo",
        7: "Cabello recogido y cubierto según la tarea",
        9: "Sin objetos que puedan caer en los alimentos",
        10: "Delantal limpio y cambiado cuando se ensucia",
        14: "Manos lavadas con agua y jabón antes de manipular",
        15: "Lavado y secado higiénico tras usar el baño",
        16: "Lavado al cambiar de tarea y tras tocar crudos",
        17: "Lavado después de tocar basura, cajas o dinero",
        18: "Manos lavadas antes de usar guantes y al cambiarlos",
        19: "Cortes leves limpios y con apósito impermeable",
        22: "Comida, bebida y tabaco fuera de la zona de trabajo",
        23: "Tras toser o estornudar, lavado de manos",
        24: "Lavarse las manos tras tocarse la cara o el pelo",
        25: "Aviso inmediato ante vómitos, diarrea o infección",
        26: "Sin acceso a la zona si hay riesgo de contaminar",
        30: "Formación y supervisión adaptadas al puesto",
        31: "Práctica del protocolo de alérgenos de la ficha 14",
        32: "Cada persona sabe cuándo detener la tarea y a quién avisar",
        33: "Formación y comprobación práctica en BONUS-01",
        35: "Responsable ____________________________",
        36: "Fecha ___/___/______     Firma ____________________",
    })
    hoja["A38"] = "Corrige los fallos al detectarlos y registra las medidas en el 11. Cambia los guantes entre tareas y mantén el lavado de manos."
    hoja["A39"] = "El anexo II del Reglamento (CE) 852/2004 trata la higiene personal en el capítulo VIII y la formación en el XII."


def _alergenos(guia, hoja):
    _columna(guia, "B", {
        2: "Los 14 grupos de alérgenos en cocina y sala",
        6: "Coloca la ficha donde cocina y sala puedan consultarla. Los ejemplos ayudan a detectar ingredientes que conviene comprobar en cada receta.",
        7: "Informa de los alérgenos presentes antes de la compra y sin coste. Si informas de palabra, conserva el detalle escrito o electrónico accesible para el personal, la autoridad y el cliente que lo solicite.",
        8: "Indica con un aviso visible en cada zona de venta dónde consultar la información o a quién pedirla, salvo las excepciones del art. 6.5 del RD 126/2015.",
        10: "Cómo actuar durante el servicio",
        12: "Comprueba el plato completo en la matriz 08, incluidos los cambios de marca y las guarniciones. Identifica el cereal y el fruto de cáscara concretos. Consulta las excepciones del anexo II.",
        13: "Ante sospecha de anafilaxia, ayuda a usar de inmediato el autoinyector prescrito según su pauta y pide una ambulancia al 112. Repartid las tareas si sois dos. Hace falta atención urgente aunque mejore.",
        14: "Consulta las indicaciones de la AEMPS sobre el autoinyector de adrenalina, apartados 4.2 y 4.4.",
        16: "Antes de confirmar una comanda",
        18: "Comprueba también los ingredientes compuestos. El mismo plato puede cambiar de composición si cambia el pan, el caldo o la salsa.",
        19: "Distingue los ingredientes de la receta del riesgo de contacto cruzado. Revisa freidora, aceite, agua, tostadora, superficies y utensilios.",
        20: "Si faltan datos o no puedes controlar el contacto, explica el riesgo antes de aceptar el pedido. Ofrece otra preparación solo si la has comprobado.",
    })
    enlace = guia["B14"]
    enlace.hyperlink = "https://cima.aemps.es/cima/dochtml/ft/67264"
    fuente = copy(enlace.font)
    fuente.underline, fuente.color = "single", "FF155784"
    enlace.font = fuente
    hoja["B1"] = "Los 14 grupos de alérgenos de declaración obligatoria"
    hoja["B2"] = "Reglamento (UE) 1169/2011, anexo II, y RD 126/2015, arts. 4 y 6"
    hoja["C4"] = "Qué comprobar"
    hoja["D4"] = "Ejemplos que conviene revisar"
    _bloque(hoja, 5, 2, (
        ("Cereales con gluten", "Trigo, incluida espelta y trigo khorasan, centeno, cebada, avena e híbridos.", "Pan, pasta, rebozados, cerveza, cuscús, seitán y salsas con harina."),
        ("Crustáceos", "Gamba, langostino, cangrejo, cigala y sus derivados.", "Fumet, arroces, croquetas de marisco y algunos surimis."),
        ("Huevos", "Huevos de ave y sus derivados, como clara, yema y albúmina de huevo.", "Tortillas, rebozados, mayonesa, pasta fresca, merengue y flanes."),
        ("Pescado", "Pescados y sus derivados. Revisa también los condimentos.", "Caldos, surimi, anchoas en salsa César y salsas de pescado."),
        ("Cacahuetes", "Cacahuete y sus derivados. Identifícalo aparte de los frutos de cáscara.", "Salsa satay, aceite y crema de cacahuete, aperitivos y postres."),
        ("Soja", "Soja y derivados. Comprueba el origen de la lecitina y las excepciones del anexo II.", "Salsa de soja, tofu, lecitina de soja, miso, tempeh y edamame."),
        ("Leche", "Leche y derivados, incluida la lactosa. La leche sin lactosa conserva proteínas de leche.", "Queso, nata, mantequilla, yogur, bechamel, helados y suero de leche."),
        ("Frutos de cáscara", "Almendra, avellana, nuez, anacardo, pacana, nuez de Brasil, pistacho y macadamia.", "Praliné, pesto, turrón, mazapán y cremas de frutos de cáscara."),
        ("Apio", "Raíz, tallos, hojas, semillas y derivados del apio.", "Caldos concentrados, ensaladas, sal de apio y mezclas de especias."),
        ("Mostaza", "Mostaza y derivados. Comprueba las excepciones del anexo II.", "Salsas, vinagretas, encurtidos, marinados y mezclas de especias."),
        ("Sésamo", "Granos de sésamo o ajonjolí y sus derivados.", "Pan, hummus con tahini, aceite de sésamo, sushi y ensaladas."),
        ("Dióxido de azufre y sulfitos", "Más de 10 mg/kg o 10 mg/L de SO₂ total en el producto listo para consumir o reconstituido según el fabricante.", "Vino, vinagre, fruta desecada, crustáceos tratados y patatas procesadas."),
        ("Altramuces", "Altramuces y derivados, incluida la harina de altramuz.", "Panes, bollería, mezclas de harinas y aperitivos."),
        ("Moluscos", "Mejillón, almeja, ostra, calamar, pulpo, caracol y derivados.", "Arroces, fideuá, ensaladas de marisco y tinta de calamar."),
    ))
    hoja["A20"] = "Cuando el cliente declara una alergia"
    _columna(hoja, "B", {
        21: "Anota el alérgeno en la comanda. Confirma con el cliente qué debe evitar y avisa a cocina.",
        22: "Contrasta el plato con la matriz 08 y las etiquetas. Revisa pan, salsas, aliños y guarnición.",
        23: "Si faltan datos o hay riesgo de contacto, detén el pedido. Explica el riesgo y valora una alternativa comprobada.",
        24: "Lávate y sécate las manos. Prepara la zona y los útiles limpios. Si usas guantes, ponte unos nuevos.",
        25: "Usa freidora, aceite y agua de cocción exclusivos. Evita planchas o tostadoras donde puedan quedar restos.",
        26: "Identifica y protege el plato. Confirma la comanda con sala y entrégalo directamente a la persona indicada.",
        29: "Si cuesta respirar, se hincha la lengua, hay desmayo o empeora rápido, sospecha anafilaxia. Actúa de inmediato.",
        30: "Ayuda a usar su autoinyector de adrenalina prescrito según su pauta. Llama al 112 y pide una ambulancia por posible anafilaxia. Si sois dos, actuad a la vez.",
        31: "Quédate con la persona, vigila su respiración y sigue las instrucciones del 112. Mantén la asistencia aunque mejore.",
        32: "Sin retrasar la atención, detén el servicio del plato, conserva el alimento y sus etiquetas e identifica el lote. Registra el incidente en el 11.",
    })
    hoja["A28"] = "Ante una posible reacción alérgica"
    hoja["A34"] = "Comprueba las etiquetas y la receta vigente. Las excepciones de declaración figuran en el anexo II del Reglamento (UE) 1169/2011."
    hoja["A35"] = "Actualiza el registro 08 antes de servir una receta modificada. Si informas de palabra, mantén el detalle escrito o electrónico a disposición del cliente."


def _inspeccion(guia, hoja):
    _columna(guia, "B", {
        2: "Autoevaluación de higiene y seguridad alimentaria",
        4: "Cómo preparar la revisión del local",
        6: "Recorre el local con la persona responsable del APPCC. Los 25 controles sirven de guía. Adapta el recorrido a tu actividad y a los requisitos autonómicos y locales.",
        7: "En cada punto compara lo que ocurre en el turno con el documento indicado en D. Marca «✓ Cumple» si tienes evidencia suficiente.",
        8: "Usa «⚠ Mejorar» si hay que reforzar una práctica y «✗ No cumple» si falla el control. Anota en el 11 la medida, el responsable, el plazo y la verificación.",
        9: "Reserva «No aplica» para procesos que el local no realiza. Justifica la exclusión en tu plan. Si aún no lo has comprobado, déjalo pendiente.",
        10: "Si existe riesgo para el consumidor, interrumpe la actividad afectada, separa el lote y avisa al responsable sin esperar al resultado de la tabla.",
        11: "Identifica la fecha de revisión y quién la hizo. Conserva las evidencias de las correcciones y comprueba su eficacia.",
        13: "Cómo leer el resumen",
        15: "En E40 se cuentan las respuestas vacías o ajenas a la lista. Revisa las celdas resaltadas y completa las pendientes.",
        16: "E42 suma los controles que hay que mejorar y los que fallan. Actúa primero ante el riesgo más inmediato para el consumidor.",
        17: "E43 muestra el porcentaje de puntos que cumplen cuando los 25 tienen una respuesta válida. Excluye «No aplica». Si ninguno es aplicable, queda en blanco.",
        19: "Alcance de la revisión",
        21: "El resultado permite seguir el trabajo del equipo. La autoridad competente valora los hechos y el riesgo en cada caso. Esta tabla no predice la calificación ni el resultado de una inspección.",
    })
    hoja["A1"] = "Autoevaluación de 25 controles de higiene y seguridad alimentaria"
    hoja["A2"] = "Establecimiento ____________________    Fecha ___/___/______    Responsable ____________________"
    hoja.merge_cells("A2:E2")
    hoja["B4"] = "Control"
    hoja["C4"] = "Qué comprobar en el local"
    hoja["D4"] = "Registro o apoyo"
    hoja["E4"] = "Resultado"
    _bloque(hoja, 6, 2, (
        ("Plan APPCC", "El plan refleja el proceso real, los peligros, los controles y quién los vigila y verifica.", "12"),
        ("Registros e incidencias", "Las anotaciones identifican fecha, responsable, desviación, medida y verificación de cierre.", "01, 02, 04 y 11"),
        ("Formación en el puesto", "El equipo demuestra cómo actúa ante una desviación. La supervisión se adapta a sus tareas.", "BONUS-01"),
        ("Información de alérgenos", "El cliente puede consultar la información antes de comprar. Si es oral, hay respaldo escrito o electrónico y aviso cuando procede.", "08 y 14"),
        ("Prevención de plagas", "Revisa vías de entrada, indicios y actuaciones. Comprueba los documentos del servicio externo si interviene.", "07"),
    ))
    _bloque(hoja, 12, 2, (
        ("Frío en recepción y conservación", "Comprueba el límite de cada producto. El objetivo interno de vitrina fría es de 0 a 4 °C. Respeta los límites más estrictos.", "01, 02 y 05"),
        ("Alimentos congelados", "Verifica ≤−18 °C en el alimento almacenado. Revisa envases, identificación y fechas de congelación.", "01 y 06"),
        ("Mantenimiento en caliente", "El alimento permanece a ≥63 °C. Los 65 °C del equipo son un margen interno.", "01"),
        ("Uso de la sonda", "El personal sabe dónde medir y cómo limpiar y desinfectar la sonda entre alimentos.", "03, 04 y 19"),
        ("Verificación de termómetros", "Cada equipo tiene una referencia de contraste, una tolerancia y una actuación ante desvíos.", "19"),
    ))
    _bloque(hoja, 18, 2, (
        ("Limpieza del local", "Comprueba el estado real de superficies, equipos, desagües y zonas de difícil acceso.", "03 y 04"),
        ("Superficies de trabajo", "Las superficies en contacto con alimentos están íntegras y permiten la limpieza y desinfección.", "03 y 04"),
        ("Lavamanos", "Hay agua corriente fría y caliente, medios de lavado y secado higiénico y acceso libre.", "04, 10 y 13"),
        ("Separación de tareas", "Se separan las tareas incompatibles en el espacio o en el tiempo, con limpieza eficaz entre usos.", "03, 04 y 12"),
        ("Ropa y objetos personales", "La ropa de calle y los objetos personales quedan separados de los alimentos y la ropa limpia.", "13"),
    ))
    _bloque(hoja, 24, 2, (
        ("Caducidad y rotación", "Se utiliza primero lo que antes caduca. Los caducados se identifican y apartan para desecharlos.", "05 y 06"),
        ("Crudos y listos para consumo", "Los crudos están protegidos y separados, sin riesgo de goteo sobre otros alimentos.", "04 y 12"),
        ("Identificación y vida útil", "Cada elaboración se vincula a su lote, fecha y plazo de uso. Hay una justificación de la vida útil.", "06 y 12"),
        ("Protección de existencias", "Los envases y alimentos están protegidos de salpicaduras, suciedad y contacto con el suelo.", "04 y 05"),
        ("Productos de limpieza", "Están identificados y separados de los alimentos. Se respetan las instrucciones de uso.", "03 y 04"),
    ))
    _bloque(hoja, 30, 2, (
        ("Higiene personal", "El personal se lava las manos, usa ropa limpia y sabe cómo comunicar un riesgo para los alimentos.", "13"),
        ("Aceite de fritura", "Cambia el aceite al llegar al 25 % de polares o si supera el límite interno de 180 °C.", "09"),
        ("Descongelación en cámara", "El método interno del 17 prevé 0–4 °C y uso en ≤24 h desde el inicio. Se recoge el exudado.", "17"),
        ("Anisakis", "Cuando proceda, acredita ≤−20 °C durante ≥24 h o ≤−35 °C durante ≥15 h en todo el producto. Verifica las alternativas y la información al cliente.", "12 y 18"),
        ("Comandas con alergias", "Sala y cocina comprueban ingredientes, aceites, útiles y entrega del plato. El equipo conoce el protocolo de reacción.", "08 y 14"),
    ))
    _resumen_inspeccion(hoja)
    _columna(hoja, "A", {
        45: "Comprobaciones durante el turno",
        55: "Documentación que conviene tener localizada",
        68: "Situaciones que requieren una decisión del equipo",
        79: "Comprueba si debes guardar comidas testigo. El art. 30.8 del RD 1086/2020 incluye determinadas colectividades, comedores colectivos con menú común, transportes, empresas dedicadas principalmente a eventos y encargos para grupos o eventos de más de 40 personas.",
        80: "Si corresponde, recoge una ración de al menos 100 g de cada preparación al servir. Si se elabora en otro centro, este toma también su muestra antes de la salida. Identifica, fecha y protege cada muestra durante al menos 7 días a ≤4 °C o congelada a ≤−18 °C.",
        81: "Los apartados 8 a 10 del art. 30 regulan las comidas testigo. Revisa además los requisitos de tu comunidad autónoma y conserva constancia de cada control aplicable.",
    })
    _columna(hoja, "B", {
        46: "Recorre el circuito de un plato desde la entrega de ingredientes hasta el servicio. Anota qué has visto y dónde se registró.",
        47: "Si falta una medición, deja constancia de la omisión y evalúa el producto afectado. Evita reconstruir lecturas de memoria.",
        48: "Comprueba la temperatura del alimento con una sonda verificada. Contrasta el resultado con la lectura del equipo.",
        49: "Revisa caducidad, consumo preferente y vida útil tras la apertura o elaboración.",
        50: "Comprueba que los envases protegen los alimentos y que los crudos no gotean sobre los platos preparados.",
        51: "Comprueba la limpieza de desagües, juntas, campanas y partes traseras de los equipos.",
        52: "Verifica dónde se guardan los productos de limpieza y cómo se consultan sus instrucciones.",
        53: "Identifica quién atiende una visita de control y quién mantiene la vigilancia del servicio.",
        56: "Plan APPCC adaptado al establecimiento (12) y plan de limpieza con sus productos (03).",
        57: "Registros de temperatura de equipos y alimentos (01) y de recepción por familia (02).",
        58: "Control de mercancías (05), albaranes y fichas de proveedor actualizadas.",
        59: "Trazabilidad de entradas, uso y salidas (06) y protocolo de alerta alimentaria (BONUS-02).",
        60: "Limpieza realizada (04), verificación del resultado y correcciones pendientes.",
        61: "Plan de control de plagas (07), ubicación de dispositivos e informes de intervención cuando proceda.",
        62: "Control de aceite de fritura (09) y justificantes de recogida del aceite usado.",
        63: "Plan de control del agua (10) y resultados de las comprobaciones aplicables al suministro.",
        64: "Matriz de alérgenos (08), etiquetas y fichas de los ingredientes utilizados en la carta.",
        65: "Registros de tratamiento térmico (16), enfriamiento y descongelación (17) y control de anisakis (18).",
        66: "Verificación de termómetros (19), seguimiento de incidencias (11) y formación del personal (BONUS-01).",
        69: "Si falta la trazabilidad, inmoviliza el lote y comprueba sus entradas y salidas antes de utilizarlo.",
        70: "Si un producto inseguro ha salido del control del local, inicia la retirada e informa a la autoridad sin demora. Consulta BONUS-02.",
        71: "En la cocción usa la combinación validada para la receta. Los 75 °C del registro 16 son un objetivo interno.",
        72: "En regeneración ordinaria comprueba ≥74 °C durante ≥15 s en el centro en ≤60 min desde que sale del frigorífico. Desecha lo recalentado que sobre.",
        73: "Enfría de 60 a 10 °C en el centro en menos de 120 min y continúa hasta la temperatura de conservación. Si se alcanza el límite de tiempo, retén la tanda.",
        74: "Con huevo crudo exige ≥70 °C durante 2 s en el centro o equivalente. La opción de 63 °C durante 20 s requiere consumo inmediato. Sin tratamiento suficiente usa ovoproducto autorizado.",
        75: "En las elaboraciones del art. 9.3 del RD 1021/2022, registra fecha y hora de elaboración, conserva a ≤8 °C y sirve para consumo en un máximo de 24 h.",
        76: "Para los alimentos listos para el consumo afectados, revisa el criterio de Listeria durante la vida útil según el Reglamento (UE) 2024/2895.",
        77: "Si cambia una receta o una marca, revisa la información de alérgenos con cocina y sala antes de ofrecer el plato.",
    })


def _resumen_inspeccion(hoja):
    estados = ("✓ Cumple", "⚠ Mejorar", "✗ No cumple", "No aplica")
    for dv in hoja.data_validations.dataValidation:
        dv.formula1 = '"' + ",".join(estados) + '"'
        dv.error = "Elige un resultado de la lista. Usa «No aplica» solo si el proceso no existe en el local."
    # La antigua columna de sanciones ahora identifica el registro de apoyo.
    # Las reglas comunes del kit también daban verde a «OK» aunque aquí no sea válido.
    formato = hoja.conditional_formatting
    for inicio in (6, 12, 18, 24, 30):
        del formato[f"D{inicio}:D{inicio + 4}"]
        rojo, ambar, verde = formato[f"E{inicio}:E{inicio + 4}"]
        celda = f"E{inicio}"
        rojo.formula = [
            f'IF(ISERROR({celda}),TRUE,AND({celda}<>"",'
            f'{celda}<>"{estados[0]}",{celda}<>"{estados[1]}",{celda}<>"{estados[3]}"))'
        ]
        ambar.formula = [f'{celda}="{estados[1]}"']
        verde.formula = [f'{celda}="{estados[0]}"']
    del formato["E41"]
    _columna(hoja, "A", {
        37: "Puntos que cumplen",
        38: "Puntos que se deben mejorar",
        39: "Puntos que no cumplen",
        40: "Pendientes o con respuesta no válida",
        41: "Puntos que no aplican",
        42: "Total por corregir o mejorar",
        43: "Cumplimiento de los puntos aplicables con la revisión completa",
    })
    for fila, estado in zip((37, 38, 39, 41), estados):
        hoja[f"E{fila}"] = f'=COUNTIF($E$6:$E$34,"{estado}")'
    hoja["E40"] = "=COUNT($A$6:$A$34)-SUM(E37:E39)-E41"
    hoja["E42"] = "=SUM(E38:E39)"
    hoja["E43"] = '=IF(OR(E40<>0,SUM(E37:E39)=0),"",E37/SUM(E37:E39))'
