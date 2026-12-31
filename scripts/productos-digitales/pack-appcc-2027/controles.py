"""Vigilancia de tiempos, cadena de frío y controles instrumentales."""
from datetime import datetime, time
from copy import copy
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import PatternFill, Font
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.cell_range import CellRange
from openpyxl.workbook.defined_name import DefinedName
from openpyxl.utils import get_column_letter


def poner(ws, valores):
    for ref, valor in valores.items():
        ws[ref] = valor


def instrucciones(ws, frases):
    for fila, frase in frases.items():
        ws[f'B{fila}'] = frase


def semaforo(ws, rango, estados, nivel, condicion=None):
    fondo, tinta = {
        'verde': ('C6EFCE', '006100'), 'ambar': ('FFEB9C', '9C6500'),
        'rojo': ('FFC7CE', '9C0006'), 'gris': ('E3ECF5', '294459')
    }[nivel]
    celda = rango.split(':')[0]
    formula = condicion or 'OR(' + ','.join(f'{celda}="{v}"' for v in estados) + ')'
    ws.conditional_formatting.add(rango, FormulaRule(
        formula=[formula], stopIfTrue=True, font=Font(bold=True, color=tinta),
        fill=PatternFill('solid', fgColor=fondo)))


def columna_estado(ws, col, last=44, inicio=5, bien=('OK',), mal=('ALERTA',)):
    r = f'{col}{inicio}:{col}{last}'
    ws.column_dimensions[col].width = 17
    semaforo(ws, r, bien, 'verde')
    semaforo(ws, r, mal, 'rojo')
    semaforo(ws, r, ['INCOMPLETO', 'REVISAR', 'VIGILAR'], 'ambar')
    semaforo(ws, r, ['N/A'], 'gris')


def validar(ws, rango, tipo, a, b=None, pista='Elige un valor de la lista.'):
    dv = DataValidation(type=tipo, formula1=a, formula2=b, allow_blank=True,
                        operator='between' if b is not None else None, showErrorMessage=True,
                        errorStyle='stop', errorTitle='Revisa el dato', error=pista,
                        showInputMessage=True, promptTitle='Cómo rellenar el campo', prompt=pista)
    dv.sqref = rango
    ws.add_data_validation(dv)


def anadir(ws, titulo, ancho, patron):
    # Amplía la tabla sin desplazar las columnas que usan los registros antiguos.
    col = get_column_letter(ws.max_column + 1)
    n = ws.max_column
    for union in list(ws.merged_cells.ranges):
        if union.max_col == n and union.min_col == 1:
            region = CellRange(str(union))
            ws.unmerge_cells(str(union))
            region.max_col += 1
            ws.merge_cells(str(region))
    ws.column_dimensions[col].width = ancho
    for r in range(4, 45):
        ws[f'{col}{r}']._style = copy(ws[f'{patron}{r}']._style)
    ws[f'{col}4'] = titulo
    ws.print_area = f'A1:{col}{ws.max_row}'


def coccion(wb):
    ayuda, w = wb.worksheets
    instrucciones(ayuda, {
        6: 'Elige el proceso que corresponda a tu elaboración. El resultado solo evalúa el control seleccionado. Documenta en el análisis de peligros (12) qué tratamientos aplicas y cómo verificas su eficacia.',
        10: 'Usa una fila por elaboración o lote. Anota la fecha, la hora al terminar, la sonda y quién mide. Identifica el producto y registra cualquier desviación en el archivo 11.',
        11: 'Mide en el centro con la sonda limpia y desinfectada. Espera una lectura estable. En K escribe cuántos segundos seguidos mantuviste la temperatura indicada en E.',
        12: 'En regeneración cuenta en F los minutos totales desde que sacas la comida del frigorífico hasta completar el tratamiento. Redondea cada fracción de minuto hacia arriba. Registra siempre los segundos en K.',
        13: 'Si faltan datos o aparece una alerta, retén la elaboración. El responsable evaluará el lote y anotará la decisión. No repitas el recalentamiento ni vuelvas a enfriar los sobrantes.',
        15: 'Cómo interpretar el resultado',
        17: 'Cocción general usa 75 °C en el centro como objetivo interno. Ajusta el tratamiento al alimento y a tu plan. Para huevo y tratamientos específicos elige su opción en la lista.',
        18: 'Regeneración requiere al menos 74 °C durante 15 segundos o más, dentro de una hora. Documenta por separado cualquier combinación equivalente con temperatura inferior. Sirve enseguida y desecha lo que sobre.',
        19: 'Con huevo crudo, 70 °C durante 2 s o un tratamiento equivalente. La opción de 63 °C durante 20 s solo sirve para consumo inmediato. Sin tratamiento suficiente, usa ovoproducto de un establecimiento autorizado. Consulta el registro 12 para la conservación.',
        20: 'El tratamiento térmico contra anisakis exige al menos 60 °C durante un minuto en el centro. Los demás peligros precisan sus propios controles. Para la vía de congelación, usa el registro 18.',
        24: 'La hoja tiene 40 filas. Conserva junto a cada lote la prueba de los tratamientos equivalentes. Consulta el artículo 30.7 del RD 1086/2020 y los artículos 8 y 9 del RD 1021/2022.'
    })
    anadir(w, 'Segundos a la T.ª indicada', 17, 'F')
    w.data_validations.dataValidation = [d for d in w.data_validations.dataValidation
                                        if not any(k in d for k in ('C5', 'F5'))]
    procesos = ('Cocción', 'Regeneración', 'Huevo 70 °C', 'Huevo inmediato', 'Anisakis térmico')
    validar(w, 'C5:C44', 'list', '"' + ','.join(procesos) + '"')
    validar(w, 'F5:F44', 'decimal', 0, 1440, 'Minutos totales. En regeneración incluye también la espera fuera del frigorífico y el tratamiento completo.')
    validar(w, 'K5:K44', 'whole', 0, 86400, 'Segundos consecutivos en el centro. Obligatorio salvo en cocción general.')
    w.column_dimensions['C'].width = 23
    w.column_dimensions['D'].width = 13
    w.column_dimensions['F'].width = 17
    w.conditional_formatting = type(w.conditional_formatting)()
    columna_estado(w, 'H')
    poner(w, {
        'B4': 'Plato y lote', 'D4': 'Hora final', 'F4': 'Minutos totales', 'I4': 'Acción e incidencia',
        'K6': 15, 'E6': 74, 'K7': 20, 'F7': 61, 'I7': 'Desechado sin servir. INC-007 (ejemplo)',
        'A46': 'Si el resultado no es OK, aparta el producto, avisa al responsable y registra la decisión. Un OK solo cubre el criterio elegido. Contrasta también los demás peligros del plato.',
        'A47': 'Regeneración. Mide en el centro al menos 74 °C durante 15 s. En F incluye el tiempo total fuera del frigorífico hasta completar el tratamiento, con un máximo de 60 min. Sirve de inmediato y desecha los sobrantes.',
        'A48': 'El objetivo de cocción general de 75 °C es interno. Con huevo, usa 70 °C y 2 s o, solo para consumo inmediato, 63 °C y 20 s. Documenta las equivalencias aparte. Para anisakis por calor se exigen 60 °C y 60 s en el centro.',
        'A49': 'RD 1086/2020, art. 30.7. RD 1021/2022, arts. 8 y 9. Consulta el análisis de peligros (12) y registra las incidencias en el 11.'
    })
    for i in range(5, 45):
        w[f'K{i}'].number_format = '0'
        w[f'F{i}'].number_format = '0.00'
        # Se valida el proceso incluso al pegar datos que eluden los desplegables.
        calor = 'IF(C@="Huevo 70 °C",70,IF(C@="Huevo inmediato",63,IF(C@="Anisakis térmico",60,74)))'
        segundos = 'IF(C@="Huevo 70 °C",2,IF(C@="Huevo inmediato",20,IF(C@="Anisakis térmico",60,15)))'
        procesos_ok = 'OR(' + ','.join(f'C@="{p}"' for p in procesos) + ')'
        f = (
            '=IF(COUNTA(A@:G@,I@:K@)=0,"",'
            'IF(OR(C@="",E@=""),"INCOMPLETO",'
            f'IF(OR(NOT({procesos_ok}),COUNT(E@)<>1,E@<0,E@>250),"REVISAR",'
            'IF(C@="Cocción",IF(E@>=75,"OK","ALERTA"),'
            f'IF(OR(E@<{calor},AND(C@="Regeneración",COUNT(F@)=1,OR(F@<=0,F@>60))),"ALERTA",'
            'IF(OR(K@="",AND(C@="Regeneración",F@="")),"INCOMPLETO",'
            'IF(OR(COUNT(K@)<>1,AND(C@="Regeneración",COUNT(F@)<>1)),"REVISAR",'
            'IF(OR(K@<>INT(K@),K@>86400,AND(C@="Regeneración",K@>F@*60)),"REVISAR",'
            f'IF(K@>={segundos},"OK","ALERTA")))))))))'
        )
        w[f'H{i}'] = f.replace('@', str(i))


def intervalo(w, a, b, temp, minimo, maximo):
    """Marcas de fecha y hora UTC con precisión de un segundo. Sin MOD ni horas redondeadas."""
    w.data_validations.dataValidation = [d for d in w.data_validations.dataValidation
                                        if not any(k+'5' in d for k in (a, b, *temp))]
    validar(w, f'{a}5:{a}44 {b}5:{b}44', 'date', 'DATE(2000,1,1)', 'DATE(2100,12,31)',
            'Fecha y hora completas en UTC. Introduce los segundos si el intervalo se aproxima al límite.')
    validar(w, ' '.join(f'{c}5:{c}44' for c in temp), 'decimal', minimo, maximo, 'Introduce una temperatura en °C.')
    for c in [a, b]:
        w.column_dimensions[c].width = 25
    w.column_dimensions['G'].width = 16
    w.conditional_formatting = type(w.conditional_formatting)()
    columna_estado(w, 'H')
    for i in range(5, 45):
        for c in [a, b]:
            w[c+str(i)].number_format = 'dd/mm/yyyy hh:mm:ss'
        w[f'G{i}'].number_format = '[h]:mm:ss'
        start, end = a+str(i), b+str(i)
        condiciones = [f'{start}>={end}']
        for t in (start, end):
            condiciones += [f'{t}<DATE(2000,1,1)', f'{t}>DATE(2100,12,31)',
                            f'ABS({t}*86400-ROUND({t}*86400,0))>0.00001']
        w[f'G{i}'] = (f'=IF(COUNT({start},{end})<>2,"",IF(OR({",".join(condiciones)}),"",'
                      f'(ROUND({end}*86400,0)-ROUND({start}*86400,0))/86400))')


def frio(wb):
    ayuda, w, d = wb.worksheets
    instrucciones(ayuda, {
        6: 'Conserva una fila por lote. En ambas hojas anota la fecha y hora completas en UTC, por ejemplo 05/09/2027 16:00:00. Así se cuenta el tiempo transcurrido incluso a medianoche o con cambios de hora.',
        10: 'Mide en el centro del alimento. Debe pasar de 60 °C a 10 °C en menos de dos horas. Comienza al llegar a 60 °C o antes para aplicar un margen prudente. Comprueba el descenso con antelación.',
        11: 'Anota el instante en que compruebas 10 °C o menos. A las dos horas exactas ya estás fuera del plazo. Si la primera lectura fue inferior a 60 °C, revisa el registro continuo antes de dar el tramo por acreditado.',
        12: 'Sigue enfriando hasta la temperatura de conservación. Reducir el volumen de las porciones y usar el abatidor favorece el descenso. Evita la contaminación del alimento durante el proceso.',
        13: 'Si el tramo no está acreditado, inmoviliza el lote y registra la incidencia en el 11. El responsable documenta la evaluación y el destino. Consulta el RD 1086/2020, art. 30.6.',
        17: 'Esta hoja usa un criterio interno de refrigeración de 0 a 4 °C y un máximo de 24 horas desde el inicio hasta la puesta en uso. Comprueba también las condiciones del fabricante y las del alimento concreto.',
        18: 'Evita contaminación cruzada y contacto con el líquido de descongelación. Anota las dos fechas con hora y la temperatura máxima de la cámara. Si se usa microondas o agua corriente fría, cocina de inmediato y documenta esa vía por separado.',
        19: 'La descongelación a temperatura ambiente requiere una razón tecnológica debidamente justificada. La recongelación solo se permite tras una transformación posterior a la primera congelación. RD 1021/2022, art. 5.8 y 5.9.',
        23: 'Cada hoja tiene 40 filas. Revisa las celdas vacías, las horas invertidas y las temperaturas dudosas antes de decidir el destino del producto.'
    })
    poner(w, {
        'A2': 'Mide el centro del alimento. De 60 a 10 °C en menos de 2 h. Anota inicio y fin con la fecha completa, en UTC.',
        'C4': 'Inicio en UTC', 'E4': 'Control final en UTC', 'F4': 'T.ª final (°C)', 'G4': 'Duración',
        'C5': datetime(2027, 9, 5, 16), 'E5': datetime(2027, 9, 5, 17, 35),
        'C6': datetime(2027, 9, 6, 13, 30), 'E6': datetime(2027, 9, 6, 15, 20),
        'C7': datetime(2027, 9, 7, 17), 'E7': datetime(2027, 9, 7, 19),
        'K7': 'Lote descartado. INC-005 (ejemplo)',
        'A46': 'Mide en el centro al llegar a 60 °C o antes. Registra otra lectura al alcanzar 10 °C o menos. Si empiezas por debajo de 60 °C, hace falta otra prueba del tramo completo.',
        'A47': 'Dos horas exactas ya quedan fuera del plazo. Retén el lote ante una desviación. Documenta la evaluación y el destino en el registro 11. RD 1086/2020, art. 30.6.',
        'A48': 'Después sigue enfriando hasta la temperatura de conservación que corresponda al producto y a su vida útil.',
        'A49': 'Usa la fecha y hora completas en UTC en ambas columnas. La duración se muestra en horas, minutos y segundos.'
    })
    intervalo(w, 'C', 'E', 'DF', -30, 130)
    poner(d, {
        'A2': 'Descongelación en refrigeración. Objetivo interno de 0 a 4 °C y hasta 24 h desde el inicio. Mantén el alimento separado del líquido que desprende.',
        'D4': 'Inicio en UTC', 'E4': 'Uso en UTC', 'F4': 'Máx. cámara (°C)', 'G4': 'Duración',
        'A46': 'Comprueba las condiciones de la etiqueta, el producto y el plan del local. La regla de 0 a 4 °C y 24 h es el criterio de esta hoja para refrigeración.',
        'A47': 'Usa fechas y horas completas en UTC, incluso después de medianoche. Registra las vías de descongelación distintas de la refrigeración por separado.',
        'A48': 'Evita contaminación cruzada y contacto con el exudado. Consulta en Instrucciones las condiciones del RD 1021/2022, arts. 5.8 y 5.9.'
    })
    intervalo(d, 'D', 'E', 'F', -5, 20)
    for i in range(5, 45):
        w[f'H{i}'] = (
            '=IF(COUNTA(A@:F@,I@:K@)=0,"",IF(OR(C@="",D@="",E@="",F@=""),"INCOMPLETO",'
            'IF(OR(COUNT(C@:G@)<>5,D@<60,D@>130,F@< -30),"REVISAR",'
            'IF(AND(F@<=10,ROUND(G@*86400,0)>0,ROUND(G@*86400,0)<7200),"OK","ALERTA"))))'
        ).replace('@', str(i))
        d[f'H{i}'] = (
            '=IF(COUNTA(A@:F@,I@:J@)=0,"",IF(OR(D@="",E@="",F@=""),"INCOMPLETO",'
            'IF(COUNT(D@:G@)<>4,"REVISAR",IF(AND(F@>=0,F@<=4,ROUND(G@*86400,0)>0,'
            'ROUND(G@*86400,0)<=86400),"OK","ALERTA"))))'
        ).replace('@', str(i))


def anisakis(wb):
    ayuda, w = wb.worksheets
    instrucciones(ayuda, {
        6: 'Registra la congelación preventiva por lote de pescado marino o cefalópodos cuando la preparación prevista deje riesgo de anisakis. Incluye las elaboraciones crudas, marinadas, escabechadas o en salazón con tratamiento insuficiente.',
        10: 'En D anota cuándo toda la pieza ha alcanzado la temperatura objetivo. La entrada en el congelador puede ser anterior. En E registra el final del tramo continuo acreditado.',
        11: 'Usa fecha y hora UTC en ambos campos. Copia la hora UTC del registrador o convierte ambos instantes antes de anotarlos. El horario local puede sumar una hora ficticia al cambiar la hora en primavera.',
        12: 'En F usa la temperatura más alta del producto durante el tramo. Conserva la evidencia de todo el lote, por ejemplo el registro de un proceso validado. La lectura del aire del congelador por sí sola resulta insuficiente.',
        13: 'En L elige S solo si puedes demostrar la continuidad en toda la pieza. En K identifica el justificante. Ante una interrupción, retén el lote y registra la incidencia. Calcula únicamente tramos continuos acreditados.',
        15: 'Tratamientos por congelación',
        17: 'A −20 °C o menos en todo el producto durante un mínimo de 24 horas continuas.',
        18: 'A −35 °C o menos en todo el producto durante un mínimo de 15 horas continuas.',
        19: 'Una alerta exige inmovilizar y evaluar el lote antes de destinarlo a una preparación de riesgo. Conserva el registro del tratamiento o de la alternativa documentada.',
        21: 'Otras vías que debes documentar',
        23: 'Si el proveedor ya realizó el tratamiento, conserva su justificante vinculado al lote. Para la vía térmica contra anisakis acredita al menos 60 °C en el centro durante un minuto en el registro 16.',
        24: 'La exención de acuicultura marina exige una declaración del operador de origen por lote. Debe acreditar cría desde embriones, dieta libre de parásitos viables peligrosos y verificación de su ausencia mediante procedimientos aprobados por la autoridad competente.',
        28: 'Informa del tratamiento de congelación o, si procede, del origen en acuicultura que garantiza la ausencia de anisakis. Puedes indicarlo en la carta o en un cartel. Consulta el RD 1021/2022, art. 8.',
        32: 'Hay 40 filas para lotes tratados en el local. Las otras vías se acreditan con sus documentos y se vinculan al lote en el registro 06.'
    })
    anadir(w, 'Continuidad acreditada (S/N)', 18, 'J')
    validar(w, 'L5:L44', 'list', '"S,N"', pista='S si la evidencia acredita el tratamiento continuo en todo el producto. Identifícala en Observaciones.')
    poner(w, {
        'A2': 'Congelación en el local. Empieza a contar cuando toda la pieza alcance el objetivo. Consulta las vías alternativas en Instrucciones.',
        'B4': 'Especie', 'D4': 'Inicio efectivo UTC', 'E4': 'Fin efectivo UTC',
        'F4': 'Máx. producto (°C)', 'G4': 'Duración', 'K4': 'Prueba y observaciones',
        'K5': 'Registro FR-05 (ejemplo)', 'K6': 'Registro FR-09 (ejemplo)', 'L5': 'S', 'L6': 'S',
        'F6': -35, 'E6': datetime(2027, 9, 10, 0),
        'A7': datetime(2027, 9, 12), 'B7': 'Calamar', 'C7': 'L-2027-0956',
        'D7': datetime(2027, 9, 12, 9), 'E7': datetime(2027, 9, 13, 8, 59), 'F7': -20,
        'I7': 'Lote inmovilizado', 'J7': 'A.R.', 'K7': 'FR-12. Falta 1 min (ejemplo)', 'L7': 'S',
        'A46': 'RD 1021/2022, art. 8. Registra ≤−20 °C durante al menos 24 h o ≤−35 °C durante al menos 15 h en todo el producto. Cuenta desde que se alcance el objetivo en la última parte de la pieza.',
        'A47': 'Anota las dos fechas y horas en UTC. Confirma la continuidad y conserva una prueba identificada por lote. Si solo tienes el dato del aire del congelador, deja el lote en revisión.',
        'A48': 'Vincula al lote el documento de congelación previa, la declaración válida de acuicultura marina o el registro de tratamiento térmico cuando corresponda.',
        'A49': 'Informa al consumidor de la congelación o de la exención acreditada de acuicultura. Consulta los detalles en Instrucciones.'
    })
    intervalo(w, 'D', 'E', 'F', -80, 0)
    for i in range(5, 45):
        w[f'H{i}'] = (
            '=IF(COUNTA(A@:F@,I@:L@)=0,"",IF(L@="N","ALERTA",'
            'IF(OR(D@="",E@="",F@=""),"INCOMPLETO",'
            'IF(OR(COUNT(D@:G@)<>4,F@< -80),"REVISAR",'
            'IF(NOT(OR(AND(F@<=-20,ROUND(G@*86400,0)>=86400),'
            'AND(F@<=-35,ROUND(G@*86400,0)>=54000))),"ALERTA",'
            'IF(OR(L@="",LEN(TRIM(C@))=0,LEN(TRIM(K@))=0),"INCOMPLETO",'
            'IF(L@="S","OK","REVISAR")))))))'
        ).replace('@', str(i))


def sondas(wb):
    ayuda, w = wb.worksheets
    hielo, agua = 'Hielo fundente (0 °C)', 'Agua en ebullición'
    instrucciones(ayuda, {
        6: 'Verifica cada sonda frente a una referencia conocida. Utiliza la tolerancia y la frecuencia que correspondan a tu equipo y al plan de autocontrol. La comprobación de uso no sustituye una calibración cuando sea necesaria.',
        10: 'Identifica el instrumento, la fecha, el método y la lectura estabilizada. Escribe el resultado observado sin redondear para que entre en el margen.',
        11: 'Para la ebullición, escribe en B3 la altitud en metros. Pon cero si estás a nivel del mar. Si la desconoces, utiliza el hielo fundente.',
        12: 'La columna D estima la referencia. F muestra la desviación absoluta y G la compara antes de redondear con el margen interno de ±1 °C.',
        13: 'Si cambias la altitud, también se recalculan las filas anteriores. Usa una hoja distinta por local. Retira los dos ejemplos de uso y el de fallo antes de empezar.',
        18: 'La referencia de ebullición se estima restando 1 °C por cada 300 m. A 667 m son unos 97,8 °C. La presión atmosférica también influye. Sigue las instrucciones del fabricante y protégete de las quemaduras.',
        23: 'Revisa las mediciones del instrumento desde la última comprobación satisfactoria. Valora los lotes afectados y registra la decisión y la nueva verificación en el 11.'
    })
    poner(w, {
        'A2': 'Frecuencia mensual de ejemplo. La hoja compara la lectura con una tolerancia interna de ±1 °C.',
        'A3': 'Altitud del local (m)', 'C3': 'Escribe 0 solo a nivel del mar. La ebullición usa una aproximación. Si desconoces la altitud, usa el hielo.',
        'C6': agua, 'A47': 'En ebullición la referencia depende de la presión. La fórmula estima 100 °C menos 1 °C por cada 300 m de altitud. Comprueba el dato de B3 antes de usar este método.',
        'A48': 'Si el resultado es NO APTO, retira el instrumento y evalúa las lecturas anteriores. Documenta el ajuste o la sustitución y verifica de nuevo antes de usarlo.',
        'A49': 'Identifica cada instrumento con un código visible y conserva el vínculo entre la sonda, las mediciones y las incidencias del registro 11.'
    })
    w.data_validations.dataValidation = [d for d in w.data_validations.dataValidation if 'C5' not in d]
    validar(w, 'C5:C44', 'list', f'"{hielo},{agua}"')
    validar(w, 'B3', 'decimal', -500, 5000, 'Metros sobre el nivel del mar. Si no conoces el dato, usa hielo fundente.')
    w.conditional_formatting = type(w.conditional_formatting)()
    columna_estado(w, 'G', bien=('APTO',), mal=('NO APTO',))
    for i in range(5, 45):
        w[f'D{i}'] = (
            f'=IF(C@="{hielo}",0,IF(AND(C@="{agua}",COUNT($B$3)=1,$B$3>=-500,$B$3<=5000),100-$B$3/300,""))'
        ).replace('@', str(i))
        w[f'F{i}'] = f'=IF(COUNT(D{i},E{i})=2,ABS(E{i}-D{i}),"")'
        w[f'G{i}'] = (
            '=IF(COUNTA(A@:C@,E@,H@:J@)=0,"",IF(OR(C@="",E@=""),"INCOMPLETO",'
            'IF(COUNT(F@)<>1,"REVISAR",IF(F@<=1,"APTO","NO APTO"))))'
        ).replace('@', str(i))
        for c in 'DEF':
            w[c+str(i)].number_format = '0.00#'


def diario(wb):
    ayuda, w = wb.worksheets
    instrucciones(ayuda, {
        6: 'Elige los equipos y la frecuencia según tu actividad. La hoja propone dos lecturas del equipo al día. Mide también la temperatura interna de los alimentos según el procedimiento de tu establecimiento.',
        8: 'El estado corresponde al equipo. Una lectura de aire o del baño maría dentro del objetivo no acredita la temperatura del alimento.',
        10: 'C65 suma las alertas de la semana. Comprueba también las lecturas pendientes y las firmas antes de archivar la hoja.',
        13: 'Objetivos internos para los equipos',
        15: 'Cámaras y vitrina entre 0 y 4 °C. Ajusta la consigna a los productos guardados. Por ejemplo, la carne picada necesita una temperatura interna de 2 °C o menos.',
        16: 'Para los congeladores usa −18 °C o menos. La congelación preventiva por anisakis tiene requisitos específicos en el registro 18.',
        17: 'En España, las comidas preparadas refrigeradas con vida útil inferior a 24 h se conservan a 8 °C o menos. Si supera 24 h, el máximo son 4 °C. Para 24 h exactas la hoja adopta por prudencia 4 °C salvo regla específica.',
        18: 'El baño maría usa 65 °C como margen interno. Comprueba que la comida preparada se mantiene al menos a 63 °C en el centro. Consulta el RD 1086/2020, art. 30, y el RD 1021/2022, art. 4.',
        22: 'Anota cada desviación en el registro 11. Comprueba la temperatura del producto, aísla los lotes que puedan estar afectados y documenta la decisión.'
    })
    w.conditional_formatting = type(w.conditional_formatting)()
    w['A66'] = 'Ante una alerta, comprueba los alimentos, avisa al responsable y anota la incidencia en el 11. Mide también el centro de la comida caliente. Debe mantenerse a 63 °C o más.'
    equipos = [('Cámara 1', 'de 0 a 4 °C'), ('Cámara 2', 'de 0 a 4 °C'),
               ('Congelador 1', '≤−18 °C'), ('Congelador 2', '≤−18 °C'),
               ('Vitrina fría', 'de 0 a 4 °C'), ('Baño maría', '≥65 °C. Comprueba también el centro del alimento a ≥63 °C')]
    semaforo(w, 'C65', [], 'rojo', 'C65>0')
    for k, (nombre, objetivo) in enumerate(equipos):
        base = 5 + k*10
        w[f'A{base}'] = f'{nombre}   |   Objetivo del equipo {objetivo}'
        for col, estado, hora in [('B', 'C', 'D'), ('G', 'H', 'I')]:
            columna_estado(w, estado, base+8, base+2)
            w.column_dimensions[hora].width = 11
            validar(w, f'{hora}{base+2}:{hora}{base+8}', 'time', 'TIME(0,0,0)', 'TIME(23,59,59)',
                    'Escribe la hora de la medición, por ejemplo 08:15.')
            for row in range(base+2, base+9):
                x = col+str(row)
                regla = f'AND({x}>=0,{x}<=4)'
                if k in (2, 3):
                    regla = f'{x}<=-18'
                if k == 5:
                    regla = f'AND({x}>=65,{x}<=130)'
                w[estado+str(row)] = f'=IF({x}="","",IF(AND(COUNT({x})=1,{regla}),"OK","ALERTA"))'
                dato = w[hora+str(row)]
                if isinstance(dato.value, str):
                    dato.value = time.fromisoformat(dato.value)
                dato.number_format = 'hh:mm'


def recepcion(wb):
    ayuda, w, tabla = wb.worksheets
    instrucciones(ayuda, {
        6: 'Comprueba la temperatura del alimento con el método previsto en tu plan. Una medida entre envases es orientativa. Si dudas, verifica la temperatura interna con un procedimiento higiénico.',
        7: 'Elige la familia en E. El máximo aparece en F. La hoja también comprueba el mínimo para pescado fresco y leche cruda. Consulta siempre las condiciones del producto y de la etiqueta.',
        8: 'RETENER significa separar el lote y comprobar el caso antes de aceptarlo o devolverlo. Si ves INCOMPLETO o REVISAR, completa o corrige la información. N/A exige revisar que el producto admita conservación a temperatura ambiente.',
        9: 'Un OK se refiere a la temperatura. Marca la decisión en I y comprueba el albarán, el envase y la fecha en el registro 05. Si aceptas con una incidencia pendiente, la fila se destaca en rojo.',
        11: 'Referencias de temperatura interna en España',
        13: 'Productos de la pesca frescos de 0 a 4 °C. Leche cruda de 1 a 4 °C.',
        14: 'Carne picada a 2 °C o menos.',
        15: 'Preparados de carne a 4 °C o menos.',
        16: 'Despojos a 3 °C o menos.',
        17: 'Aves, lagomorfos, caza menor y ratites a 4 °C o menos.',
        18: 'Carne de ungulados domésticos y caza mayor, salvo ratites, a 7 °C o menos.',
        19: 'Comidas preparadas refrigeradas con vida útil inferior a 24 h a 8 °C o menos. Si supera las 24 h, el máximo es 4 °C. Para 24 h exactas usa 4 °C por prudencia salvo norma específica.',
        20: 'Pastelería rellena que precise refrigeración a 4 °C o menos. Para productos con otras condiciones usa la regla aplicable y documenta la comprobación.',
        21: 'Congelados a −18 °C o menos. En transporte de ultracongelados se admiten oscilaciones breves de hasta +3 °C. Retén y comprueba la evidencia antes de decidir. Para el almacenamiento sigue rigiendo −18 °C o menos.',
        22: 'Los productos vivos tienen condiciones propias. Evita usar la categoría de ambiente para un alimento que necesite frío.',
        23: 'Para otros productos con un único máximo de etiqueta, añade en Límites un nombre distinto, el máximo numérico y la fuente en las filas 18 a 20. Si hay un mínimo, compruébalo aparte.',
        27: 'Registra cada entrega sujeta a control. Si hay una incidencia, vincula el lote, el albarán y la decisión con los archivos 05, 06 y 11.',
        28: 'RD 1021/2022, art. 4. RD 1086/2020, art. 30. RD 1109/1991, art. 5. Conserva los justificantes que acrediten cualquier excepción aplicable.'
    })
    familias = [
        ('Pescado fresco (en hielo fundente)', 4, 'De 0 a 4 °C. Incluye pesca no transformada descongelada y crustáceos o moluscos cocidos y refrigerados.'),
        ('Carne picada', 2, 'RD 1021/2022, art. 4. Distingue la carne picada de los preparados.'),
        ('Preparados de carne', 4, 'RD 1021/2022, art. 4. Comprueba la categoría del proveedor.'),
        ('Despojos', 3, 'RD 1021/2022, art. 4.'),
        ('Aves y caza menor', 4, 'Incluye lagomorfos y ratites. RD 1021/2022, art. 4.'),
        ('Caza mayor silvestre', 7, 'También caza mayor de cría, salvo ratites. RD 1021/2022, art. 4.'),
        ('Comidas preparadas de 24 h o más', 4, 'Más de 24 h según el RD 1086/2020, art. 30. Para 24 h exactas se usa el criterio interno prudente salvo norma específica.'),
        ('Canales y despieces de vacuno, ovino y porcino', 7, 'Carne de ungulados domésticos. RD 1021/2022, art. 4.'),
        ('Congelados', -18, 'RD 1021/2022, art. 4. Consulta las condiciones de transporte de ultracongelados en Instrucciones.'),
        ('Ambiente (sin control de temperatura)', 'N/A', 'Verifica que se admite a temperatura ambiente. Revisa envase, etiqueta y caducidad en el 05.'),
        ('Leche cruda', 4, 'De 1 a 4 °C. RD 1021/2022, art. 4.'),
        ('Comidas preparadas de menos de 24 h', 8, 'RD 1086/2020, art. 30. Comprueba los requisitos específicos.'),
        ('Pastelería rellena refrigerada', 4, 'Salvo si es estable a temperatura ambiente. RD 1021/2022, art. 4.')
    ]
    for i, datos in enumerate(familias, 5):
        for col, valor in zip('ABC', datos):
            tabla[f'{col}{i}'] = valor
            if i >= 15:
                tabla[f'{col}{i}']._style = copy(tabla[f'{col}6']._style)
    poner(tabla, {
        'A1': 'Temperatura interna en recepción',
        'A3': 'Consulta el intervalo completo en la última columna. Las tres últimas filas admiten un máximo de etiqueta adicional.',
        'A22': 'N/A deja pendiente la comprobación documental. Verifica que la etiqueta y la categoría permiten conservar a temperatura ambiente.',
        'A23': 'Escribe otros máximos en las filas 18 a 20. Usa nombres únicos sin asteriscos ni interrogaciones. Conserva las familias de referencia y su orden.'
    })
    validar(tabla, 'B18:B20', 'decimal', -80, 100, 'Introduce el máximo numérico de la etiqueta en °C.')
    w.data_validations.dataValidation = [d for d in w.data_validations.dataValidation if 'E5' not in d]
    wb.defined_names.add(DefinedName('FamiliasAPPCC', attr_text="'Límites'!$A$5:$A$20"))
    validar(w, 'E5:E44', 'list', 'FamiliasAPPCC')
    w.conditional_formatting = type(w.conditional_formatting)()
    semaforo(w, 'A5:J44', [], 'rojo', 'AND($I5="S",$G5<>"OK",$G5<>"N/A")')
    columna_estado(w, 'G', mal=('RETENER',))
    w['A46'] = 'Retén cualquier lote dudoso. Anota en el 11 la decisión y el motivo. El OK solo se refiere a la temperatura. Completa el control de recepción del registro 05.'
    w.column_dimensions['E'].width = 41
    for i in range(5, 45):
        # MATCH(...,0) permite comodines. Se exige también coincidencia literal y única.
        buscar = "MATCH(E@,'Límites'!$A$5:$A$20,0)"
        etiqueta = f"INDEX('Límites'!$A$5:$A$20,{buscar})"
        maximo = f"INDEX('Límites'!$B$5:$B$20,{buscar})"
        w[f'F{i}'] = (
            '=IF(E@="","",IF(COUNTIF(\'Límites\'!$A$5:$A$20,E@)<>1,"",'
            f'IF(OR({etiqueta}<>E@,{maximo}=""),"",{maximo})))'
        ).replace('@', str(i))
        w[f'G{i}'] = (
            '=IF(COUNTA(A@:E@,H@:J@)=0,"",IF(E@="","INCOMPLETO",'
            'IF(AND(E@=\'Límites\'!$A$14,F@="N/A"),"N/A",'
            'IF(OR(COUNT(F@)<>1,F@< -80,F@>100),"REVISAR",'
            'IF(D@="","INCOMPLETO",IF(COUNT(D@)<>1,"REVISAR",'
            'IF(OR(D@>F@,AND(E@=\'Límites\'!$A$5,D@<0),AND(E@=\'Límites\'!$A$15,D@<1)),'
            '"RETENER","OK")))))))'
        ).replace('@', str(i))


def aceite(wb):
    ayuda, w, retirada = wb.worksheets
    instrucciones(ayuda, {
        6: 'En cada control anota la freidora, el método, el porcentaje de componentes polares y la temperatura máxima. En la columna D escribe 24,5 para un resultado del 24,5 %. Omite el signo de porcentaje.',
        7: 'El objetivo interno de vigilancia empieza en el 20 %. CAMBIAR aparece desde el 25 % o al superar el máximo interno de 180 °C.',
        8: 'Usa un medidor o tiras aptas para estimar componentes polares y sigue sus instrucciones. Un control visual no permite calcular el porcentaje. Si el resultado es dudoso, interrumpe el uso y verifica.',
        13: 'Los componentes polares deben estar por debajo del 25 %. El 25,0 % ya está fuera de límite. Consulta el apartado 6.3 de la Orden de 26 de enero de 1989.',
        14: 'El criterio de cambio por encima de 180 °C es una decisión preventiva de este modelo. Adáptalo al plan de tu establecimiento.',
        15: 'INCOMPLETO indica que faltan datos. REVISAR pide comprobar el método o la escala. Los valores menores que 1 requieren verificación para evitar confundir 0,25 con 25 %.',
        16: 'Entrega el residuo a un gestor autorizado y guarda el justificante con la hoja de retirada.',
        20: 'Fija la frecuencia en función del uso de la freidora y del tipo de producto. Aumenta la vigilancia si cambian las condiciones o se detectan desviaciones.'
    })
    poner(w, {
        'D4': 'Polares en % (escribe 24,5)', 'G6': 'Control reforzado (ejemplo)',
        'A46': 'La Orden de 26 de enero de 1989, apartado 6.3, exige menos del 25 % de componentes polares. A partir del 25 % cambia el aceite.',
        'A47': 'Vigila desde el 20 % y cambia por encima de 180 °C como criterios internos. Si falta el método, el porcentaje o la temperatura, completa el control antes de seguir.',
        'A48': 'Escribe 24,5 para un 24,5 %. Si pegas el porcentaje como fracción, comprueba la escala. La observación visual por sí sola resulta insuficiente.'
    })
    retirada['A2'] = 'Conserva el justificante de cada entrega al gestor autorizado junto con la fecha y el volumen retirado.'
    w.conditional_formatting = type(w.conditional_formatting)()
    columna_estado(w, 'F', mal=('CAMBIAR',))
    w.column_dimensions['D'].width = 19
    for i in range(5, 45):
        w[f'D{i}'].number_format = '0.00" %"'
        w[f'F{i}'] = (
            '=IF(COUNTA(A@:E@,G@:H@)=0,"",'
            'IF(OR(AND(COUNT(D@)=1,D@>=25),AND(COUNT(E@)=1,E@>180)),"CAMBIAR",'
            'IF(OR(C@="",D@="",E@=""),"INCOMPLETO",'
            'IF(OR(AND(C@<>"Tiras reactivas",C@<>"Medidor digital"),COUNT(D@:E@)<>2,D@<1,E@<=0),'
            '"REVISAR",IF(D@>=20,"VIGILAR","OK")))))'
        ).replace('@', str(i))


def agua(wb):
    ayuda, w = wb.worksheets
    instrucciones(ayuda, {
        6: 'Identifica el origen del agua y el desinfectante. La hoja se aplica al control de cloro libre residual. Para otros desinfectantes utiliza los parámetros que correspondan.',
        7: 'Mide el cloro libre residual en mg/L y selecciona el aspecto y el olor. El resultado orienta sobre estos dos controles. Por sí solo no demuestra la potabilidad.',
        8: 'Determina con el responsable del abastecimiento los controles y análisis que te corresponden. Guarda los boletines externos y registra la fecha y el punto de muestreo.',
        13: 'OK indica aspecto normal y cloro libre residual de 0,2 a 1 mg/L. El modelo usa la recomendación general de 0,2 y el valor paramétrico de 1. Comprueba las indicaciones de la autoridad sanitaria local.',
        14: 'INCOMPLETO indica que falta la medición, el aspecto o ambos.',
        15: 'REVISAR aparece ante un aspecto anómalo, un dato inválido o una medida fuera del intervalo. Una desviación prevalece aunque falte otro dato.',
        16: 'Si dudas de la aptitud, interrumpe el uso del punto afectado, avisa al responsable y sigue el protocolo de incidencias. Un resultado de 5 mg/L de cloro libre residual alcanza el valor de no aptitud.',
        18: 'Cómo fijar la frecuencia',
        20: 'Establece puntos y frecuencia en el plan de control del agua según la fuente, la instalación y la evaluación del riesgo.',
        21: 'Rota los puntos cuando corresponda y comprueba la información del gestor del agua.',
        26: 'RD 3/2023, anexo I, parte C, parámetro 45 y nota 8. Aplica también los requisitos del abastecimiento local.'
    })
    poner(w, {
        'C4': 'Cloro libre residual (mg/L)',
        'A37': 'El intervalo operativo de 0,2 a 1 mg/L combina una recomendación y un valor paramétrico. Contrasta los límites aplicables con la autoridad sanitaria. RD 3/2023, anexo I, parte C.',
        'A38': 'Ante una desviación comprueba el suministro y registra la incidencia. Un control de cloro y aspecto por sí solo resulta insuficiente para certificar la potabilidad.'
    })
    w.data_validations.dataValidation = [d for d in w.data_validations.dataValidation if 'C5' not in d]
    validar(w, 'C5:C35', 'decimal', 0, 100, 'Escribe la medición de cloro libre residual en mg/L, incluso si supera el valor de referencia.')
    w.conditional_formatting = type(w.conditional_formatting)()
    columna_estado(w, 'E', 35, mal=('REVISAR',))
    for i in range(5, 36):
        w[f'C{i}'].number_format = '0.00#'
        w[f'E{i}'] = (
            '=IF(COUNTA(A@:D@,F@:G@)=0,"",'
            'IF(OR(AND(D@<>"",D@<>"Normal"),AND(C@<>"",OR(COUNT(C@)<>1,C@<0.2,C@>1))),'
            '"REVISAR",IF(OR(C@="",D@=""),"INCOMPLETO","OK")))'
        ).replace('@', str(i))


CONTROLES = {1: diario, 2: recepcion, 9: aceite, 10: agua, 16: coccion, 17: frio, 18: anisakis, 19: sondas}
