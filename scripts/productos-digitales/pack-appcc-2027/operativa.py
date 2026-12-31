"""Revisión operativa de las plantillas APPCC 2.0 para la edición de 2027."""

from copy import copy
from datetime import date, datetime

from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation


def _escribir(hoja, celdas):
    for ref, valor in celdas.items():
        hoja[ref] = valor


def _instrucciones(wb, textos):
    hoja = wb["Instrucciones"]
    for fila, texto in textos.items():
        celda = hoja[f"B{fila}"]
        prefijo = "▸ " if str(celda.value).startswith("▸ ") else ""
        celda.value = prefijo + texto


def _ampliar(hoja, cabecera, ultima, nuevas):
    """Conserva las columnas de la edición anterior y amplía los pies a todo el ancho."""
    izquierda = hoja.max_column
    derecha = izquierda + len(nuevas)
    for banda in list(hoja.merged_cells.ranges):
        if banda.min_col == 1 and banda.max_col == izquierda and banda.min_row == banda.max_row:
            fila = banda.min_row
            hoja.unmerge_cells(str(banda))
            hoja.merge_cells(start_row=fila, start_column=1, end_row=fila, end_column=derecha)
    for indice, (titulo, ancho, modelo) in enumerate(nuevas, izquierda + 1):
        letra = get_column_letter(indice)
        hoja.column_dimensions[letra].width = ancho
        for fila in range(cabecera, ultima + 1):
            hoja.cell(fila, indice)._style = copy(hoja[f"{modelo}{fila}"]._style)
        hoja.cell(cabecera, indice).value = titulo
    hoja.print_area = f"A1:{get_column_letter(derecha)}{hoja.max_row}"


def _fechas(hoja, columnas, ultima=44):
    """Las fechas completas de las muestras antiguas estaban guardadas como texto."""
    val = DataValidation(type="date", operator="between", formula1="DATE(2000,1,1)",
                         formula2="DATE(2100,12,31)", allow_blank=True, showErrorMessage=True)
    val.errorTitle = "Fecha no válida"
    val.error = "Escribe la fecha completa con día, mes y año."
    for col in columnas:
        val.add(f"{col}5:{col}{ultima}")
        for fila in range(5, ultima + 1):
            celda = hoja[f"{col}{fila}"]
            if isinstance(celda.value, str):
                celda.value = datetime.strptime(celda.value, "%d/%m/%Y").date()
            celda.number_format = "dd/mm/yyyy"
    hoja.add_data_validation(val)


def _lista(hoja, rango, opciones, titulo, mensaje):
    val = DataValidation(type="list", formula1='"' + ",".join(opciones) + '"',
                         allow_blank=True, showErrorMessage=True)
    val.errorTitle = titulo
    val.error = mensaje
    val.add(rango)
    hoja.add_data_validation(val)


def _alerta(hoja, rango, condicion, *, aviso=False):
    fondo, tinta = ("FFEB9C", "9C6500") if aviso else ("FFC7CE", "9C0006")
    hoja.conditional_formatting.add(rango, FormulaRule(
        formula=[condicion], stopIfTrue=True, font=Font(color=tinta, bold=True),
        fill=PatternFill("solid", fgColor=fondo)))


def _plan_limpieza(wb):
    hoja = wb["Plan Maestro L+D"]
    _instrucciones(wb, {
        6: "Adapta el plan a tus equipos y productos antes de aprobarlo. Asigna cada tarea y comprueba el resultado.",
        7: "Las 32 tareas de las seis zonas son ejemplos. Añade las de tu local en las filas libres.",
        8: "Elige la frecuencia según el uso y el riesgo. Distingue las tareas de cada uso de las de cada servicio.",
        9: "En «Productos químicos», identifica cada producto por su nombre comercial y anota dónde está la ficha de datos de seguridad (FDS).",
        11: "Uso seguro",
        13: "Nunca mezcles productos de limpieza. Mantén la lejía separada de ácidos y amoniaco. Respeta las precauciones de la etiqueta y de la FDS.",
        17: "Copia de la etiqueta la dilución, el tiempo de contacto y el aclarado que correspondan a cada uso. Comprueba que el producto sirve para esa superficie.",
        18: "Marca S tras verificar la documentación aplicable, N si está pendiente y N/A cuando no proceda. No uses un producto sin instrucciones seguras.",
        20: "Registro y revisión",
        22: "Anota las tareas en el registro 04. Si hay más usos o servicios que casillas, adjunta un parte con la hora y la firma de cada intervención.",
        23: "Revisa el plan cuando cambien los productos, los equipos o la distribución del local. Anota la fecha y quién lo ha revisado.",
    })
    _escribir(hoja, {
        "A1": "Plan de limpieza y desinfección para adaptar al establecimiento",
        "F4": "Documentación revisada (S/N/N/A)",
        "D6": "Limpiador y desinfectante aptos para la superficie",
        "G6": "Retirar restos y limpiar. Desinfectar por separado y aclarar según la etiqueta.",
        "G11": "Limpiar las partes accesibles y programar la revisión de los conductos con personal cualificado.",
        "D14": "Limpiador apto para el fregadero",
        "G14": "Limpiar y aclarar por completo. Nunca mezclar ácido y lejía. Seguir el procedimiento del local.",
        "A16": "Cortafiambres", "A17": "Picadora y batidora",
        "G17": "Desconectar el equipo y desmontar según el manual. Lavar, desinfectar y secar.",
        "G18": "Vaciar, limpiar, desinfectar y aclarar según el manual de la máquina.",
        "G19": "Separar los paños de cada zona. Lavar según el procedimiento del local o desechar los de un solo uso.",
        "G23": "Limpiar y desinfectar según la etiqueta. Respetar el tiempo de contacto.",
        "G24": "Limpiar y desinfectar según la etiqueta. Seguir el manual de los tiradores.",
        "D26": "Productos para el lavavajillas en sus dosificadores",
        "G26": "Verificar el ciclo y las temperaturas según la ficha técnica del equipo.",
        "D28": "Producto específico para sanitarios",
        "G28": "Usar útiles exclusivos de los aseos. Seguir la etiqueta sin mezclar productos.",
        "D29": "Producto adecuado para cada superficie",
        "D37": "Producto para sanitarios", "G37": "Limpiar y aclarar según la etiqueta.",
        "A51": "Tareas con documentación pendiente (N)",
        "A53": "Nunca mezcles productos. Separa la lejía de los ácidos y del amoniaco.",
        "A54": "Antes de empezar, sustituye los ejemplos por los productos del local y anota la dosis y el tiempo de contacto de la etiqueta.",
        "A55": "Revisa la autorización del biocida para el uso previsto y la FDS cuando corresponda. El contador solo suma las marcas N.",
        "A56": "Anota la ejecución en el registro 04 y comunica las incidencias en el 11.",
    })
    for fila in (7, 41):
        hoja[f"D{fila}"] = "Desengrasante para suelos"
    for fila in (21, 30, 40, 42):
        hoja[f"D{fila}"] = "Desinfectante para esta superficie"
    # Una plantilla sin adaptar no acredita tiempos de contacto ni documentos revisados.
    for fila in range(6, 43):
        if hoja[f"F{fila}"].value in ("S", "N"):
            hoja[f"F{fila}"] = "N"
            if fila != 26:
                hoja[f"E{fila}"] = "Por definir"
    for val in hoja.data_validations.dataValidation:
        if "F6" in val:
            val.errorTitle = "Documentación"
            val.error = "Elige S si se ha revisado, N si está pendiente o N/A si no procede."
        if "C6" in val:
            val.error = "Elige una frecuencia de la lista."
    productos = wb["Productos químicos"]
    _escribir(productos, {
        "A2": "Sustituye los ejemplos por los productos del local. Consulta la etiqueta y solicita al proveedor la documentación aplicable.",
        "C4": "N.º de autorización si procede",
        "A30": "Guarda los productos en su envase etiquetado, separados de los alimentos. No uses envases de bebidas para productos químicos.",
    })
    for fila in range(5, 9):
        for col in "CDE":
            productos[f"{col}{fila}"] = None
        productos[f"F{fila}"] = "N"
        productos[f"G{fila}"] = "Pendiente de revisión"
        productos[f"H{fila}"] = "Completar antes del uso (ejemplo)"


def _registro_limpieza(wb):
    _instrucciones(wb, {
        6: "Prepara una hoja por semana. Marca ✓ si se ha hecho la tarea, ✗ si falta o N/A si no corresponde.",
        7: "M indica mañana y T, tarde. Sigue la frecuencia del plan 03. Si hay más servicios o usos, adjunta un parte con horas y firmas.",
        9: "Programa las tareas periódicas en el bloque inferior. Registra la fecha, el resultado, el responsable y la firma.",
        10: "Al cerrar cada turno, revisa las casillas pendientes y firma el bloque de verificación.",
        14: "El contador suma las tareas marcadas con ✗. Revisa también las casillas vacías antes de dar el turno por cerrado.",
        15: "Registra el fallo en el 11. Corrige la tarea y comprueba el resultado antes de volver a usar la zona o el equipo.",
        19: "Guarda cada hoja semanal con los partes adicionales y los datos de las incidencias.",
    })
    _escribir(wb["Limpieza Diaria"], {
        "A9": "Fregaderos limpios según el plan 03",
        "A10": "Jabón, papel y papelera del lavamanos repuestos",
        "A14": "Orden, exterior y juntas de las cámaras revisados",
        "A29": "Suelo y mesa de recepción de mercancías",
        "A36": "Tareas periódicas del plan 03",
        "A38": "Interior, estantes y juntas de cámaras de refrigeración",
        "A40": "Estantes, baldas y suelos del almacén", "A41": "Taquillas y bancos del vestuario",
        "A43": "Vaciado y limpieza de la cuba de las freidoras",
        "A45": "Máquina de hielo (mensual)", "A46": "Campana y conductos según el plan 03",
        "A47": "Interior, estantes y juntas del congelador (trimestral)",
        "A49": "Tareas marcadas con ✗ esta semana",
        "A51": "Registra cada tarea en su turno de mañana o tarde. Marca N/A si no corresponde. Adjunta partes para los usos adicionales.",
        "A52": "Borra las marcas de ejemplo de B7 a C9 y los datos de la primera tarea periódica de la fila 38 antes de empezar.",
        "A53": "Ante un ✗, abre una incidencia en el registro 11 y verifica la corrección antes de reanudar el uso.",
    })


def _recepcion(wb):
    hoja = wb["Recepción Mercancías"]
    _instrucciones(wb, {
        6: "Registra una fila por producto y lote. Anota el proveedor, la fecha y quién recibió la mercancía.",
        7: "Copia el albarán y el lote en K y L. Usa el mismo lote en los registros 02 y 06.",
        8: "Confirma siempre la etiqueta y la fecha en F. Para envase, aspecto o cantidad usa ✓ o ✗. Si un control no procede, elige N/A y explica el motivo en N.",
        9: "Aísla el producto si hay dudas. No lo uses hasta resolverlas. Anota la incidencia en el 11 y su número en N.",
        13: "Comprueba la temperatura con una sonda verificada en el 19. Copia en D la lectura y en O el resultado del 02.",
        14: "Distingue caducidad de consumo preferente. Copia la fecha de la etiqueta, comprueba el plazo aplicable y anota cualquier duda.",
        15: "En F comprueba la fecha y el etiquetado, incluidos lote, conservación, ingredientes y alérgenos cuando proceda.",
        16: "Revisa la integridad del envase y busca roturas, abombamientos o fugas.",
        17: "Comprueba aspecto, olor y cantidad. Si usas ovoproducto, verifica su identificación y conserva el albarán.",
        21: "El registro 02 decide el control térmico. En O solo cabe N/A si el producto admite conservación a temperatura ambiente. Verifica la etiqueta y justifícalo en N.",
        25: "J recoge tu decisión. P avisa de datos incompletos o contradictorios. «Completo» indica que has registrado los controles. Borra A5:O7 antes de usar la plantilla.",
    })
    _ampliar(hoja, 4, 44, [
        ("Estado del 02", 17, "J"), ("Revisión de la ficha", 19, "J"),
    ])
    _fechas(hoja, "A")
    _lista(hoja, "O5:O44", ["OK", "RETENER", "INCOMPLETO", "REVISAR", "N/A"],
           "Control térmico", "Copia el resultado del registro 02 para ese mismo lote.")
    _escribir(hoja, {
        "E4": "Fecha de etiqueta", "F4": "Etiqueta y fecha", "N4": "Motivo o incidencia",
        "O5": "OK", "O6": "OK", "O7": "RETENER",
        "N7": "Envase roto y temperatura fuera del límite. INC-002 (ejemplo)",
        "A46": "Copia en O el resultado del registro 02. Si aparece RETENER, REVISAR o INCOMPLETO, separa el lote y aclara la incidencia antes de aceptar. Justifica cada N/A en N.",
    })
    hoja.column_dimensions["E"].width = 16
    # La aceptación es una decisión humana. La marca SÍ por sí sola no acredita el control.
    del hoja.conditional_formatting["J5:J44"]
    for fila in range(5, 45):
        celda = hoja[f"P{fila}"]
        celda.fill = PatternFill()
        celda.number_format = "General"
        celda.value = (
            f'=IF(COUNTA(A{fila}:O{fila})=0,"",'
            f'IF(OR(COUNTIF(F{fila}:I{fila},"✗")>0,O{fila}="RETENER"),"RETENER",'
            f'IF(OR(O{fila}="REVISAR",AND(O{fila}="OK",D{fila}<>"",COUNT(D{fila})=0),'
            f'AND(O{fila}="N/A",D{fila}<>"")),'
            f'"REVISAR",IF(OR(COUNT(A{fila})<>1,TRIM(B{fila})="",TRIM(C{fila})="",'
            f'TRIM(E{fila})="",TRIM(K{fila})="",TRIM(L{fila})="",TRIM(M{fila})="",'
            f'COUNTIF(F{fila}:I{fila},"✓")+COUNTIF(F{fila}:I{fila},"N/A")<>4,'
            f'AND(J{fila}<>"SÍ",J{fila}<>"NO"),AND(O{fila}<>"OK",O{fila}<>"N/A"),'
            f'AND(O{fila}="OK",COUNT(D{fila})<>1),'
            f'AND(OR(O{fila}="N/A",COUNTIF(F{fila}:I{fila},"N/A")>0),'
            f'OR(TRIM(N{fila})="",TRIM(N{fila})="(ejemplo)"))),'
            f'"INCOMPLETO",IF(OR(J{fila}="NO",F{fila}<>"✓"),'
            f'"REVISAR","Completo")))))'
        )
    _alerta(hoja, "J5:J44", 'OR(J5="NO",AND(J5="SÍ",P5<>"Completo"))')
    _alerta(hoja, "P5:P44", 'OR(P5="RETENER",P5="REVISAR")')
    _alerta(hoja, "P5:P44", 'P5="INCOMPLETO"', aviso=True)
    for val in hoja.data_validations.dataValidation:
        if "J5" in val:
            val.error = "Elige SÍ o NO después de comprobar el lote."
        if "F5" in val:
            val.error = "Marca ✓, ✗ o N/A. Explica las excepciones en N."
    _alerta(hoja, "D5:D44", 'AND($O5="OK",COUNT($D5)<>1)')


def _trazabilidad(wb):
    entradas = wb["Trazabilidad"]
    salidas = wb["Salida y uso interno"]
    _instrucciones(wb, {
        6: "Identifica cada entrada por producto, lote, proveedor y fecha. Guarda el albarán y anota su referencia en Observaciones.",
        7: "En «Salida y uso interno» apunta las cantidades de cada lote usadas en cada elaboración o servicio, incluidas las mermas y retiradas.",
        8: "Usa el mismo lote que en el registro 05. Si se repite el código, añade el proveedor y el albarán a las observaciones de salida.",
        9: "Para localizar una partida, busca el lote en ambas hojas y contrasta las cantidades con las existencias.",
        11: "Trazabilidad y retirada de alimentos",
        13: "El art. 18 del Reglamento (CE) 178/2002 exige identificar proveedores y empresas destinatarias y facilitar esos datos a la autoridad cuando los solicite.",
        14: "Si sospechas que un alimento comercializado puede ser nocivo, avisa de inmediato a la autoridad competente y activa la retirada según el art. 19. Sigue el protocolo de alertas.",
        18: "Cada hoja admite 40 movimientos. Conserva los justificantes que identifican al proveedor y a la empresa destinataria. Borra los ejemplos antes de empezar.",
    })
    _escribir(entradas, {
        "E4": "Fecha de etiqueta", "F4": "Fecha de uso o baja", "I4": "Albarán y observaciones",
        "G5": "4,2 kg", "I5": "ALB-2027-4471 (ejemplo)",
        "G6": "9 kg", "H6": "Estofado para catering", "I6": "ALB-2027-4472 (ejemplo)",
        "F7": "08/09/2027", "H7": "Desecho tras incidencia", "I7": "INC-001 (ejemplo)",
        "A46": "Si el lote está afectado, detén su uso. Localiza las elaboraciones, servicios y entregas relacionados. Sigue el protocolo de alerta y registra las medidas en el 11.",
        "A47": "Comprueba si la fecha de la etiqueta es de caducidad o de consumo preferente. Si divides una partida, conserva la referencia al lote original.",
    })
    _escribir(salidas, {
        "B4": "Lote de entrada", "C4": "Elaboración o motivo de baja",
        "A7": "08/09/2027", "B7": entradas["C7"].value, "C7": "Nata retirada por incidencia",
        "D7": entradas["G7"].value, "E7": "Desecho", "F7": "A.R.", "G7": "INC-001 (ejemplo)",
        "A46": "Registra cada salida por separado. Un lote en rojo no coincide con una única entrada de esta hoja de cálculo. Contrasta el proveedor, el albarán y el registro del periodo anterior.",
    })
    _fechas(entradas, "AF")
    _fechas(salidas, "A")
    # El origen puede pertenecer a otro mes. Destacar las dudas sin bloquear el registro.
    _alerta(entradas, "F5:F44", 'AND(COUNT($A5,$F5)=2,$F5<$A5)')
    _alerta(entradas, "C5:C44", 'AND($C5<>"",SUMPRODUCT(--($C$5:$C$44=$C5))>1)', aviso=True)
    # Excel no admite referencias directas a otra pestaña en todas las reglas de formato.
    _ampliar(salidas, 4, 44, [("Lote en entradas", 18, "B")])
    for fila in range(5, 45):
        celda = salidas[f"H{fila}"]
        celda.fill = PatternFill()
        celda.number_format = "General"
        celda.value = (
            f'=IF(COUNTA(A{fila}:G{fila})=0,"",IF(TRIM(B{fila})="","FALTA LOTE",'
            f'IF(SUMPRODUCT(--(Trazabilidad!$C$5:$C$44=B{fila}))=1,"Localizado","REVISAR")))'
        )
    _alerta(salidas, "H5:H44", 'OR(H5="REVISAR",H5="FALTA LOTE")')


def _plagas(wb):
    hoja = wb["Control Plagas DDD"]
    plano = wb["Plano de cebos"]
    _instrucciones(wb, {
        6: "Usa una fila por intervención o revisión interna. Identifica la zona, el resultado y quién intervino.",
        7: "Si contratas un servicio biocida, verifica su inscripción y anota la referencia que corresponda.",
        8: "Si se aplica un biocida, copia del parte el producto, la autorización, el plazo y las condiciones de reentrada. Registra la hora de aplicación.",
        9: "Une el «Plano de cebos» al croquis de tu local. Usa la misma numeración para los dispositivos y el registro.",
        11: "Calendario de vigilancia",
        13: "Fija las revisiones según el riesgo del local y el historial de cada zona.",
        14: "Comprueba entradas, desagües, almacén y residuos. Busca roeduras, excrementos o insectos.",
        15: "Ante un indicio, protege los alimentos, separa el producto afectado y avisa al responsable.",
        16: "Anota el incidente en el registro 11, corrige el punto de entrada y programa una revisión de seguimiento.",
        20: "Archiva el plano y las revisiones. Si interviene una empresa, guarda el contrato, los partes de servicio y la documentación de los biocidas utilizados.",
    })
    _escribir(hoja, {
        "A3": "Adjunta el parte de cada actuación y comprueba la inscripción de la empresa en el registro correspondiente.",
        "H4": "Resultado y hora de aplicación",
        "B5": "Revisión de cebos", "D5": "Sin aplicación", "E5": "No aplica", "F5": None,
        "H5": "Cinco estaciones sin consumo (ejemplo)",
        "B6": "Inspección visual", "D6": "Sin aplicación", "E6": "No aplica", "F6": None,
        "H6": "Trampas sin capturas (ejemplo)",
        "A7": "18/09/2027", "F7": None, "I7": "19/09/2027",
        "H7": "Harina roída. Lote desechado y aviso a la empresa. INC-004 (ejemplo)",
        "A86": "Adjunta el parte y el plano actualizado. Usa la misma referencia en los dos documentos.",
        "A87": "Antes de reabrir la zona, verifica el plazo de seguridad y las condiciones de reentrada del producto aplicado. Si faltan datos, consulta al servicio responsable.",
        "A88": "Si detectas indicios, separa los productos afectados, avisa al responsable y abre una incidencia en el registro 11.",
        "A89": "Borra las tres primeras intervenciones de ejemplo y los ocho dispositivos de muestra antes de usar el registro.",
    })
    _fechas(hoja, "AI", 84)
    hoja.column_dimensions["F"].width = 19
    for fila in range(5, 85):
        hoja[f"F{fila}"].number_format = "0.00"
    for val in hoja.data_validations.dataValidation:
        if "F5" in val:
            val.operator = "greaterThanOrEqual"
            val.formula2 = None
            val.error = "Anota el plazo real en horas según el parte de tratamiento."
    _escribir(plano, {
        "B11": "Zona de paso alejada del emplatado",
        "A46": "Dispositivos con consumo o captura en la última revisión",
        "A48": "Comunica los hallazgos al responsable y abre la incidencia en el registro 11.",
        "A49": "Registra también los dispositivos dañados o ausentes y verifica su reposición. El contador solo suma consumos y capturas.",
    })
    _fechas(plano, "DE")
    for val in plano.data_validations.dataValidation:
        if "F5" in val:
            val.formula1 = '"Sin consumo,Sin captura,Consumo parcial,Consumo total,Captura,Dañado,Ausente"'
    for fila in (10, 11, 12):
        plano[f"F{fila}"] = "Sin captura"


def _alergenos(wb):
    hoja = wb["Matriz Alérgenos"]
    _instrucciones(wb, {
        6: "Revisa la receta completa con las etiquetas y fichas de proveedor. Incluye salsas, guarniciones, aceites y cada sustitución.",
        7: "Marca S si está presente como ingrediente. Usa T para un riesgo de presencia accidental identificado tras revisar el proceso y los avisos del proveedor.",
        8: "Marca N solo tras comprobar que no has identificado presencia ni riesgo de contacto cruzado. Si falta información, deja la casilla vacía y resuelve la duda con cocina.",
        9: "La columna S comprueba que has rellenado la ficha. Antes de informar al cliente, contrasta cada dato y deja constancia de la revisión.",
        10: "Los ocho platos de ejemplo son ficticios. Borra B6:R13 y T6:T13 antes de introducir la carta. Conserva las fórmulas de A y S.",
        12: "Cómo identificar cereales y frutos de cáscara",
        14: "Indica el cereal concreto en R y el fruto de cáscara en T. Si una tarta lleva trigo y puede contener almendra, marca D con S y K con T. Escribe «trigo» en R y «almendra» en T.",
        15: "Si hay varios, identifica cada uno y distingue los ingredientes de las posibles trazas. Comprueba las excepciones del anexo II del Reglamento (UE) 1169/2011.",
        17: "Los 14 grupos del anexo II",
        19: "Cereales con gluten, crustáceos, huevos y pescado.",
        20: "Cacahuetes, soja, leche y frutos de cáscara.",
        21: "Apio, mostaza, sésamo y dióxido de azufre o sulfitos cuando superen 10 mg/kg o 10 mg/l de SO₂ total en el producto listo para consumir.",
        22: "Altramuces y moluscos.",
        26: "Revisa la matriz con cada cambio de receta, ingrediente o proveedor. Actualiza la fecha, identifica a quien revisa y avisa a sala.",
        27: "Si informas de palabra, conserva la ficha escrita o electrónica accesible e indica dónde consultarla. El cliente debe poder informarse sin coste antes de comprar (art. 6 del RD 126/2015).",
    })
    # S sigue siendo la columna calculada para mantener las referencias de la edición 2.0.
    _ampliar(hoja, 5, 205, [("Frutos de cáscara si K es S o T", 24, "R")])
    hoja.column_dimensions["R"].width = 23
    hoja.column_dimensions["S"].width = 22
    _escribir(hoja, {
        "A2": "Establecimiento ____________   Fecha de revisión ___/___/______   Revisado por ____________________",
        "A3": "S indica presencia. T indica posible presencia accidental. N indica ausencia tras la revisión. Una casilla vacía queda pendiente.",
        "A4": "Borra los ejemplos de B6:R13 y T6:T13 antes de usar la carta. Conserva las columnas A y S.",
        "D5": "Cereales con gluten", "J5": "Leche y derivados", "K5": "Frutos de cáscara",
        "O5": "SO₂ y sulfitos", "R5": "Cereales si D es S o T", "S5": "Datos de la ficha",
        "R6": "Trigo", "R7": "Trigo", "D8": "S", "R8": "Trigo (picatostes)",
        "R9": "Trigo (posibles trazas)", "R11": "Trigo", "R12": "Trigo",
        "T12": "Almendra (posibles trazas)", "R13": None, "T13": "Avellana y almendra (posibles trazas)",
        "B207": "Platos con S o T", "B208": "Fichas pendientes de revisar",
        "A210": "«Completo» solo indica que se han rellenado las casillas. Verifica los datos con cocina, las recetas, las etiquetas y las condiciones de elaboración antes de informar al cliente.",
        "A211": "Si cambian los ingredientes o el proceso, revisa la ficha y avisa a sala. No garantices la ausencia de un alérgeno si quedan dudas.",
        "A212": "Los totales incluyen las filas de ejemplo hasta que las borres. Revisa las fichas pendientes antes de imprimir la carta.",
    })
    for val in hoja.data_validations.dataValidation:
        if "D6" in val:
            val.error = "Elige S, T o N. Si faltan datos, deja la casilla vacía hasta verificarlos."
    for fila in range(6, 206):
        marcas = "+".join(f'COUNTIF($D{fila}:$Q{fila},"{m}")' for m in "STN")
        # No basta con rellenar una de las dos especies. Una marca N y una especie
        # escrita en la misma categoría también exigen revisar esa fila.
        hoja[f"S{fila}"] = (
            f'=IF(COUNTA($B{fila}:$R{fila},$T{fila})=0,"",'
            f'IF(OR(TRIM($B{fila})="",{marcas}<>14,'
            f'AND($D{fila}="N",TRIM($R{fila})<>""),AND($K{fila}="N",TRIM($T{fila})<>"")),'
            f'"⚠ SIN VERIFICAR",IF(OR('
            f'AND($D{fila}<>"N",OR(NOT(ISTEXT($R{fila})),TRIM($R{fila})="")),'
            f'AND($K{fila}<>"N",OR(NOT(ISTEXT($T{fila})),TRIM($T{fila})=""))),'
            f'"⚠ FALTA ESPECIE","Completo")))'
        )


def _incidencias(wb):
    hoja = wb["Acciones Correctivas"]
    _instrucciones(wb, {
        6: "Anota cada desviación en cuanto la detectes. Si hay riesgo, inmoviliza el producto y avisa al responsable sin esperar a completar la ficha.",
        7: "Copia el código INC de la columna A en el registro de origen. En el 01 usa el campo del turno y en el 02, Observaciones.",
        8: "Borra las muestras de B5:M11 antes de registrar casos reales. Conserva la numeración de A y el control automático de N.",
        9: "En D selecciona el registro de origen. Si eliges «Otro», identifícalo en la descripción.",
        11: "Datos de cada incidencia",
        13: "Identifica el producto y el lote. Si no hay producto afectado, explica el motivo.",
        14: "Registra el destino. Para liberar un lote, deja constancia de la evaluación, las pruebas y quién autorizó la decisión.",
        15: "Explica qué has hecho para corregir el problema y qué comprobación permite reanudar la actividad.",
        16: "Anota la causa probable y el cambio previsto para evitar que vuelva a ocurrir.",
        20: "El responsable comprueba la corrección y anota quién la verificó y en qué fecha. Solo entonces marca «Verificado OK».",
        21: "El contador suma las filas iniciadas que siguen abiertas o tienen un cierre incompleto. Revisa los avisos en N antes de archivar.",
    })
    _ampliar(hoja, 4, 44, [("Control de cierre", 17, "M")])
    _escribir(hoja, {
        "K4": "Responsable y verificador",
        "B5": "08/09/2027", "L5": "08/09/2027", "F5": "Nata, 6 l. Lote L-2027-0915",
        "G5": "Desechado", "I5": "Se aisló y desechó la nata al desconocer el tiempo fuera de control. Se comprobó la cámara antes de reponer.",
        "E7": "Agua turbia en el grifo de cocina antes de medir el cloro (ejemplo)",
        "F7": "Punto cerrado antes de usar el agua",
        "F8": "Harina de trigo, 25 kg. Lote H-2027-0930",
        "I8": "Se desechó el saco y se limpió la zona. La empresa revisó los cinco cebaderos.",
        "E9": "Estofado a 14 °C en el centro a los 120 min de enfriamiento (ejemplo)",
        "I9": "Se desechó la tanda. En la siguiente se comprobó el paso de 60 a 10 °C en menos de 120 min.",
        "F10": "Cámara vacía desde la última verificación correcta",
        "H10": "Golpe en un equipo sin opción de recalibración",
        "I10": "Se sustituyó el termómetro y se contrastó la cámara con la sonda S-01 antes de volver a usarla.",
        "E11": "Estofado a 70 °C tras 61 min fuera del frigorífico durante la regeneración (ejemplo)",
        "G11": "Desechado",
        "I11": "Se desechó la ración sin servirla. Se comprobó la temperatura de la siguiente tanda con sonda.",
        "J11": "Controlar el tiempo desde la salida del frío y verificar 74 °C durante 15 s en el centro dentro de 60 min.",
        "A46": "Incidencias abiertas o con cierre pendiente de revisión",
        "A48": "Separa el producto afectado. Anota qué se hizo, la causa probable y las medidas preventivas.",
        "A49": "Antes de liberar un lote, documenta quién lo autoriza y en qué pruebas se basa. Una incidencia con destino pendiente sigue abierta.",
        "A50": "Usa el mismo código INC en el registro de origen y en esta hoja. En el 02 puedes escribirlo en Observaciones.",
        "A51": "Borra los datos de ejemplo de B5:M11 antes de empezar. La columna N comprueba los datos del cierre. La evaluación corresponde al responsable.",
    })
    _fechas(hoja, "BL")
    for fila in (5, 6, 8, 9, 10, 11):
        responsable = hoja[f"K{fila}"].value
        verifica = "M.S." if responsable == "A.R." else "A.R."
        hoja[f"K{fila}"] = f"{responsable} / {verifica}"
    for val in hoja.data_validations.dataValidation:
        if "M5" in val:
            val.error = "Elige Pendiente, Requiere seguimiento o Verificado OK."
        if "D5" in val:
            val.formula1 = val.formula1.replace("17 Enfriamiento,", "17 Enfriamiento,17 Descongelación,")
            val.error = "Elige el registro donde detectaste la incidencia."
    del hoja.conditional_formatting["M5:M44"]
    for fila in range(5, 45):
        celda = hoja[f"N{fila}"]
        celda.fill = PatternFill()
        celda.number_format = "General"
        faltan = ",".join(f'TRIM({col}{fila})=""' for col in "CDEFGHIJK")
        celda.value = (
            f'=IF(COUNTA(B{fila}:M{fila})=0,"",'
            f'IF(M{fila}<>"Verificado OK","ABIERTA",'
            f'IF(OR(COUNT(B{fila},L{fila})<>2,B{fila}<=0,L{fila}<B{fila},'
            f'G{fila}="Pendiente de decisión",{faltan}),"REVISAR","CERRADA")))'
        )
    hoja["M46"] = '=COUNTIF(N5:N44,"ABIERTA")+COUNTIF(N5:N44,"REVISAR")'
    _alerta(hoja, "M5:N44", '$N5="REVISAR"')
    _alerta(hoja, "M5:N44", '$N5="ABIERTA"', aviso=True)


def _formacion(wb):
    hoja = wb["Formación Personal"]
    _instrucciones(wb, {
        6: "Dedica una fila a cada formación y persona. Registra el puesto, el contenido, las fechas, las horas y quién la impartió.",
        7: "Escribe en I la fecha de revisión fijada por el plan del local. Usa una fecha fija para que el plazo no se desplace cada día.",
        8: "VIGENTE indica 60 días o más hasta la revisión. RENOVAR cubre los últimos 59 días y el día previsto. CADUCADO señala un plazo interno vencido.",
        9: "INCOMPLETO avisa de datos pendientes y REVISAR, de fechas u horas incoherentes. Comprueba también la asistencia y la firma.",
        10: "Conserva el programa y las pruebas de asistencia o evaluación. En H puedes indicar la referencia de un acta interna o certificado.",
        12: "Formación adecuada al puesto",
        14: "La empresa debe supervisar e instruir o formar al personal en higiene según sus tareas. Quien gestione el APPCC necesita formación adecuada en sus principios (Reglamento (CE) 852/2004, anexo II, capítulo XII).",
        15: "Programa el reciclaje según los riesgos del puesto, los cambios y las necesidades observadas. El plazo de la hoja pertenece al plan del local.",
        16: "Practica con cocina y sala cómo revisar la matriz de alérgenos, identificar cambios y responder a las consultas.",
        18: "Cómo se actualizan los avisos",
        20: "La hoja compara la fecha de revisión con la de hoy al recalcular. Una vista previa puede mostrar datos antiguos. Comprueba las fechas al abrir el archivo.",
        24: "Revisa las próximas fechas al incorporar personal o cambiar las funciones de un puesto. Conserva una fila por formación realizada.",
    })
    _escribir(hoja, {
        "H4": "Acta o certificado", "I4": "Revisión prevista", "J4": "Plazo interno",
        "A46": "Plazos vencidos", "C46": "Revisión en menos de 60 días",
        "E46": "Fichas pendientes", "F46": '=COUNTIF(J5:J44,"INCOMPLETO")+COUNTIF(J5:J44,"REVISAR")',
        "A48": "Introduce la fecha de revisión prevista en I. Si el plazo cambia, anota el motivo en el plan de formación.",
        "A49": "La empresa adapta la formación a cada puesto. Los plazos de esta hoja son internos y no determinan la validez legal de un certificado.",
        "A50": "Guarda la evidencia de asistencia y comprueba que la persona sabe aplicar lo aprendido.",
        "A51": "Las filas 5 a 7 son ejemplos con fechas fijas. Borra A5:I7 y K5:K7 antes de usar la hoja. Conserva las fórmulas de J.",
    })
    for dest, modelo in (("E46", "C46"), ("F46", "D46")):
        hoja[dest]._style = copy(hoja[modelo]._style)
    _alerta(hoja, "F46", "F46>0", aviso=True)
    # El calendario aprobado se introduce como dato. Solo el estado depende de HOY().
    muestras = [
        (date(2025, 11, 15), date(2027, 11, 15)),
        (date(2025, 1, 30), date(2027, 1, 30)),
        (date(2023, 10, 10), date(2025, 10, 10)),
    ]
    for fila, (curso, revision) in enumerate(muestras, 5):
        hoja[f"D{fila}"] = hoja[f"E{fila}"] = curso
        hoja[f"I{fila}"] = revision
        hoja[f"H{fila}"] = f"ACTA-{curso.year}-{fila - 4:02d}"
    for val in hoja.data_validations.dataValidation:
        if val.type == "date":
            val.error = "Escribe una fecha completa con día, mes y año."
        if "F5" in val:
            val.error = "Introduce las horas de formación. La duración debe ser mayor que cero."
        if "C5" in val:
            val.error = "Elige un curso de la lista o detalla el contenido de «Otra» en el acta."
    for fila in range(5, 45):
        hoja[f"J{fila}"] = (
            f'=IF(COUNTA(A{fila}:I{fila},K{fila})=0,"",'
            f'IF(OR(TRIM(A{fila})="",TRIM(B{fila})="",TRIM(C{fila})="",'
            f'TRIM(G{fila})="",AND(TRIM(H{fila})="",TRIM(K{fila})=""),'
            f'COUNT(D{fila}:F{fila},I{fila})<>4),"INCOMPLETO",'
            f'IF(OR(D{fila}<DATE(2000,1,1),E{fila}<D{fila},E{fila}>TODAY(),'
            f'F{fila}<=0,F{fila}>500,I{fila}<E{fila},I{fila}>DATE(2100,12,31)),"REVISAR",'
            f'IF(I{fila}<TODAY(),"CADUCADO",IF(I{fila}-TODAY()<60,"RENOVAR","VIGENTE")))))'
        )


def _alerta_alimentaria(wb):
    _instrucciones(wb, {
        6: "Completa los contactos del cartel y comprueba los números con el equipo.",
        7: "Imprime en A4 o amplía a A3 y coloca el cartel en una zona visible.",
        8: "Ensaya la retirada de un lote. Reparte las tareas y anota la formación en el registro de personal.",
        10: "Cómo actuar sin demoras",
        12: "Ante una emergencia llama al 112. En paralelo, detén el uso del alimento. Si hay motivos para pensar que un alimento comercializado puede ser nocivo, informa de inmediato a la autoridad competente y explica las medidas adoptadas.",
        23: "Con el registro 06 identifica al proveedor, los lotes, las elaboraciones, los servicios y las empresas destinatarias.",
        24: "En el registro 11 documenta la incidencia, el destino del producto y la verificación de la retirada.",
    })
    _escribir(wb["Protocolo Alerta"], {
        "B3": "Ante una emergencia, llama al 112. Detén el servicio del producto y avisa al responsable.",
        "B5": "1. Detener el uso y aislar",
        "B6": "Aparta el producto y los platos afectados. Suspende el servicio y la distribución.",
        "C6": "Señaliza «NO USAR» y evita que vuelvan a la cocina o a la venta.",
        "B8": "2. Identificar el lote",
        "B9": "Anota el producto, lote, proveedor y fecha de entrada. Conserva envases y etiquetas.",
        "C9": "Consulta el 06. No retrases el aviso si aún te faltan datos.",
        "B11": "3. Avisar de inmediato a la autoridad competente",
        "B12": "Si sospechas que un alimento comercializado puede ser nocivo, avisa ya a Salud Pública. Explica las medidas tomadas.",
        "C12": "Avisa también al proveedor. La llamada al 112 no sustituye la notificación alimentaria.",
        "B14": "4. Localizar y retirar",
        "B15": "Retira el lote afectado. Avisa de inmediato a los negocios que lo recibieron.",
        "C15": "Registra las cantidades recibidas, servidas, distribuidas y retenidas.",
        "B17": "5. Informar al consumidor",
        "B18": "Si pudo llegar al consumidor, comunica el motivo de la retirada y cómo actuar.",
        "C18": "Coordina el aviso y la recuperación del producto con la autoridad sanitaria.",
        "B20": "6. Verificar la retirada",
        "B21": "Comprueba cámaras, almacén, cocina, sala y entregas. Revisa también los platos elaborados.",
        "C21": "Confirma las cantidades recuperadas y aclara cualquier diferencia.",
        "B23": "7. Documentar y corregir",
        "B24": "Registra en el 11 las fechas, horas, avisos, acciones y destino del lote.",
        "C24": "Comprueba las medidas correctoras antes de cerrar la incidencia.",
        "B28": "Salud Pública de tu comunidad autónoma", "C28": "(teléfono y canal de aviso)",
        "B29": "Emergencias", "A35": "El artículo 19 del Reglamento (CE) 178/2002 regula la retirada, la comunicación a la autoridad y el aviso a los consumidores.",
        "A36": "Mantén el cartel visible y los teléfonos actualizados.",
    })


def actualizar(n, wb):
    """Actualiza el libro en memoria. El generador se encarga de guardarlo y recalcularlo."""
    funciones = {
        3: _plan_limpieza, 4: _registro_limpieza, 5: _recepcion, 6: _trazabilidad,
        7: _plagas, 8: _alergenos, 11: _incidencias, 20: _formacion, 21: _alerta_alimentaria,
    }
    funciones[n](wb)
