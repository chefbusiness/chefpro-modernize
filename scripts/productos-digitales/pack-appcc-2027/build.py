"""Edición española de APPCC. Solo trabaja sobre copias de la edición 2.0."""
import argparse
import io
import json
import re
import subprocess
import textwrap
from copy import copy, deepcopy
from datetime import datetime
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

from docx import Document
from docx.oxml.ns import qn
from openpyxl.worksheet.pagebreak import Break, RowBreak
from lxml import etree
from openpyxl import load_workbook
from openpyxl.utils import get_column_letter
from openpyxl.utils.cell import coordinate_to_tuple
from openpyxl.workbook.properties import CalcProperties

from controles import CONTROLES

ROOT = Path(__file__).resolve().parents[3]
ASSETS = 'astro-site/public/dl/pack-appcc'
BASE = '571f8887c3bf4970949ad538cb71be92ca74dafc'
FECHA = datetime(2026, 12, 31)
VERSION = '2.1'
ARCHIVO = ('Fija y documenta el plazo de archivo según la actividad, la vida útil y las normas aplicables. '
           'Conserva las pruebas a disposición de la autoridad competente.')
EDICION = 'Edición 2027  |  Versión 2.1  |  Revisión técnica del 31/12/2026  |  AI Chef Pro'
BOE = 'https://www.boe.es/buscar/act.php?id=BOE-A-'
EUR = 'https://eur-lex.europa.eu/eli/reg/'
FUENTES = {
    'higiene': ('Reglamento (CE) 852/2004, art. 5 y anexo II. Higiene y autocontrol', EUR+'2004/852/oj/spa'),
    'traza': ('Reglamento (CE) 178/2002, arts. 18 y 19. Trazabilidad y retirada', EUR+'2002/178/oj/spa'),
    'comidas': ('RD 1086/2020, art. 30. Comidas preparadas y comidas testigo', BOE+'2020-15872#a3-2'),
    'minorista': ('RD 1021/2022, arts. 4, 5, 8, 9 y 20. Higiene en el comercio minorista', BOE+'2022-21681#a4'),
    'transporte': ('RD 1109/1991, art. 5. Transporte de ultracongelados', BOE+'1991-18407#art5'),
    'aceite': ('Orden de 26 de enero de 1989, apartado 6.3. Aceites de fritura', BOE+'1989-2265'),
    'agua': ('RD 3/2023, anexo I, parte C, nota 8. Cloro libre residual', BOE+'2023-628'),
    'alergenos': ('Reglamento (UE) 1169/2011, anexo II. Alérgenos', EUR+'2011/1169/oj/spa'),
    'oral': ('RD 126/2015, art. 6. Información de alimentos sin envasar', BOE+'2015-2293#a6'),
    'ley': ('Ley 17/2011, arts. 50 a 52. Infracciones y sanciones', BOE+'2011-11604#a52'),
    'listos': ('Reglamento (UE) 2024/2895. Determinados alimentos listos para el consumo', 'https://www.boe.es/buscar/doc.php?id=DOUE-L-2024-81723'),
}
MAPA = {
    1: 'comidas minorista', 2: 'minorista comidas transporte', 3: 'higiene', 4: 'higiene',
    5: 'minorista traza', 6: 'traza minorista', 7: 'higiene', 8: 'alergenos oral',
    9: 'aceite', 10: 'agua', 11: 'traza higiene', 12: 'higiene comidas minorista listos alergenos',
    13: 'higiene', 14: 'alergenos oral', 15: 'higiene minorista comidas ley',
    16: 'comidas minorista', 17: 'comidas minorista', 18: 'minorista', 19: 'higiene',
    20: 'higiene', 21: 'traza',
}


def originales(source=None):
    if source:
        for path in sorted(source.iterdir()):
            if path.suffix in ('.xlsx', '.docx'):
                yield path.name, path.read_bytes()
        return
    # Un clon parcial puede resolver estos 22 blobs sin descargar el resto del sitio.
    names = subprocess.check_output(['git', 'ls-tree', '-r', '--name-only', BASE, '--', ASSETS],
                                    cwd=ROOT, text=True).splitlines()
    for name in sorted(names):
        if name.endswith(('.xlsx', '.docx')):
            yield Path(name).name, subprocess.check_output(['git', 'cat-file', 'blob', BASE+':'+name], cwd=ROOT)


def ejemplos(wb):
    for w in wb:
        for c in list(w._cells.values()):
            v = c.value
            if isinstance(v, datetime) and v.year == 2026:
                c.value = v.replace(year=2027)
            elif isinstance(v, str) and c.data_type == 's':
                if 'Versión 2.0' in v:
                    c.value = EDICION
                elif 'Conservar al menos 2 años' in v:
                    c.value = v.split('Conservar al menos')[0].removeprefix('▸ ') + ARCHIVO
                elif '2026' in v:
                    # Solo fechas y códigos de los ejemplos. Se conservan las fechas de las normas.
                    v = re.sub(r'([0-3]\d/[01]\d/)2026', r'\g<1>2027', v)
                    v = re.sub(r'([A-Z]+-)2026-', r'\g<1>2027-', v)
                    v = re.sub(r'([0-3]\d-[01]\d-)26\b', r'\g<1>27', v)
                    c.value = v


def enlaces(ws, n):
    ultima = ws.max_row
    inicio = ultima + 2
    ws[f'B{inicio}']._style = copy(ws['B4']._style)
    ws[f'B{inicio}'] = 'Referencias oficiales para España'
    for k, codigo in enumerate(MAPA[n].split(), inicio+1):
        texto, url = FUENTES[codigo]
        c = ws[f'B{k}']
        c._style = copy(ws['B6']._style)
        c.value, c.hyperlink = texto, url
        font = copy(c.font)
        font.color, font.underline, font.sz = '155565', 'single', 10
        c.font = font
    nota = ws[f'B{k+2}']
    nota._style = copy(ws['B6']._style)
    nota.value = ('Antes de usar la plantilla, guarda una copia, retira los ejemplos y adapta los controles '
                  'con el responsable de tu establecimiento. Comprueba los requisitos de tu territorio.')
    ws.print_area = f'A1:B{k+2}'


def ajustar(w, instrucciones):
    # Respeta celdas combinadas, áreas de impresión y códigos de color de la edición anterior.
    if not instrucciones:
        for i in range(1, 4):
            entrada = [c for c in w[i] if c.value is not None]
            if len(entrada) == 1 and entrada[0].coordinate not in w.merged_cells:
                w.merge_cells(start_row=i, end_row=i, start_column=entrada[0].column, end_column=w.max_column)
        if w.title == 'Registro Semanal':
            w.row_breaks = RowBreak(brk=[Break(id=24), Break(id=44)])
        if w.title in ('Higiene Personal', 'Protocolo Alerta', 'Límites', 'Retirada de aceite usado'):
            w.page_setup.fitToWidth = w.page_setup.fitToHeight = 1
            w.sheet_properties.pageSetUpPr.fitToPage = True
    anchos = {i: w.column_dimensions[get_column_letter(i)].width for i in range(1, w.max_column+1)}
    zonas = {(r.min_row, r.min_col): r for r in w.merged_cells.ranges}
    if instrucciones:
        w.column_dimensions['B'].width = anchos[2] = 100
    for fila in w:
        r = fila[0].row
        altura = 0
        for c in fila:
            if c.value is None or c.data_type == 'f':
                continue
            region = zonas.get((r, c.column))
            width = sum(anchos[i] for i in range(region.min_col, region.max_col+1)) if region else anchos[c.column]
            if isinstance(c.value, str):
                formato = copy(c.alignment)
                formato.wrap_text = True
                if formato.vertical not in ('center', 'top'):
                    formato.vertical = 'center'
                c.alignment = formato
                pt = c.font.sz or 11
                if formato.textRotation:
                    continue
                ancho = max(4, int((width-1.6) * (9.1 if c.font.bold else 10.1) / pt))
                lineas = sum(max(1, len(textwrap.wrap(s, width=ancho, break_on_hyphens=False)))
                             for s in c.value.splitlines())
                altura = max(altura, lineas * pt * 1.48 + 7)
        if altura:
            dim = w.row_dimensions[r]
            dim.height = min(405, max(dim.height or 15, round(altura, 1)))
    if instrucciones:
        w.page_setup.fitToWidth = 1
        w.page_setup.fitToHeight = 1
        w.sheet_properties.pageSetUpPr.fitToPage = True
    w.oddFooter.left.text = 'APPCC 2027  |  v2.1'
    w.oddFooter.left.size = 8


def plantilla(n, data, out):
    wb = load_workbook(io.BytesIO(data))
    if not any('Versión 2.0' in str(c.value) for c in wb.worksheets[0]['B']):
        raise ValueError(f'La plantilla {n} no es la original 2.0')
    ejemplos(wb)
    if n in CONTROLES:
        CONTROLES[n](wb)
    elif n in (12, 13, 14, 15):
        import criterios
        criterios.actualizar(n, wb)
    else:
        import operativa
        operativa.actualizar(n, wb)
    enlaces(wb.worksheets[0], n)
    for i, w in enumerate(wb):
        ajustar(w, i == 0)
    wb.properties.subject = f'Pack de Plantillas APPCC v{VERSION} | Edición 2027'
    wb.properties.version = VERSION
    wb.properties.description = 'https://aichef.pro/productos-digitales/pack-appcc'
    wb.properties.language = 'es-ES'
    wb.calculation = CalcProperties(calcMode='auto', fullCalcOnLoad=True, forceFullCalc=True)
    wb.save(out)


def equivalencias(data, out):
    doc = Document(io.BytesIO(data))
    # Conserva el esquema de navegación sin que Writer duplique los números de capítulo.
    estilo = deepcopy(doc.styles['Heading 1'].element)
    estilo.set(qn('w:styleId'), 'AppccCapitulo')
    estilo.find(qn('w:name')).set(qn('w:val'), 'Capítulo APPCC')
    doc.styles.element.append(estilo)
    for p in doc.paragraphs:
        if p.style.name == 'Heading 1':
            p.style = doc.styles['Capítulo APPCC']
    cambios = {
        '4. Tu país, en una página': '4. Fichas por país',
        'Edición octubre 2026': 'APPCC 2027  |  Fichas de país de octubre de 2026',
        'Los productos de AI Chef Pro se construyeron': (
            'Busca el código de tu país en la tabla. La sección 1 te ayuda a nombrar los registros como lo hace tu equipo. '
            'La sección 3 recoge conversiones de unidades y la 4 reúne veinte fichas de contexto. '
            'Los datos de cada ficha se consultaron en octubre de 2026. Confirma su vigencia con la autoridad local antes de tomar decisiones.\n'
            'Las plantillas de APPCC parten de los requisitos de España. Antes de usarlas, pide a la persona responsable de seguridad alimentaria '
            'que valide los límites, los controles y los plazos aplicables en tu localidad. Conserva una copia del original.'
        ),
        'Tu kit de Excel funciona con parámetros': (
            'Empieza por una entrega real. Identifica el documento del proveedor, el lote, el producto y la temperatura. '
            'Anota en una copia del registro 02 las palabras que usa tu equipo y vincula la entrega con los registros 05 y 06. '
            'Al cambiar de unidad, convierte también los valores. Las fórmulas trabajan en grados Celsius. '
            'Cambiar el encabezado a °F sin convertir las lecturas alteraría el resultado.'
        ),
        'Todo el mundo hispanohablante cocina': (
            'Comprueba la unidad de cada equipo y la del registro antes de copiar una medida. '
            'Para convertir una lectura de Fahrenheit a Celsius, resta 32 y divide entre 1,8. Por ejemplo, 41 °F equivalen a 5 °C. '
            'Las unidades de compra locales pueden variar. Consulta la ficha correspondiente en la sección 4.'
        )
    }
    for inicio, texto in cambios.items():
        p, = [p for p in doc.paragraphs if p.text.startswith(inicio)]
        if len(p.runs) != 1:
            raise ValueError('Revisar el formato de ' + inicio)
        p.runs[0].text = texto
    # Ejemplos prácticos. Las demás filas mantienen las fuentes y fechas de cada país.
    casos = [
        ('Argentina', 'Para una tanda de empanadas, vincula el remito de la carne con su lote, el relleno y el servicio. Anota el enfriamiento del relleno si lo preparas con antelación.'),
        ('Bolivia', 'Si preparas salteñas, registra por separado la cocción y el enfriamiento del relleno. Identifica la tanda y los platos a los que se destinó.'),
        ('Brasil', 'Para el pão de queijo, revisa la ficha del queso y de la mezcla. Traslada a la matriz los alérgenos declarados por el proveedor y verifícalos si cambia la marca.'),
        ('Chile', 'En una entrega de pescado, anota especie, procedencia, temperatura y lote. Si lo vas a servir crudo, comprueba los tratamientos exigibles y conserva los justificantes.'),
        ('Colombia', 'Asocia cada lote de queso al turno en que se utilizó para preparar arepas. Si cambia el proveedor, comprueba la composición antes de actualizar la ficha de alérgenos.'),
        ('Costa Rica', 'Si preparas arroz para el servicio siguiente, identifica las bandejas y registra las horas y temperaturas reales del enfriamiento. Contrasta los límites con tu plan local.'),
        ('Ecuador', 'Para el ceviche de pescado, relaciona cada partida con la documentación del proveedor. Verifica los controles locales para el consumo en crudo antes del servicio.'),
        ('El Salvador', 'En una elaboración de pupusas, separa los lotes de relleno y revisa los utensilios compartidos. Registra los ingredientes y los riesgos de contacto cruzado.'),
        ('Estados Unidos', 'Si el termómetro marca grados Fahrenheit, conserva la lectura original y conviértela a Celsius antes de anotarla en los registros. Valida los límites estatales y locales.'),
        ('Guatemala', 'Si compras carne por libra, conserva la unidad del documento de entrega. Usa la misma unidad en las entradas y salidas o documenta la conversión para cuadrar el lote.'),
        ('Honduras', 'En las baleadas, relaciona el lote de cada relleno con el servicio. Comprueba los ingredientes de las tortillas y los lácteos antes de responder a una consulta por alergia.'),
        ('México', 'Relaciona la nota de remisión con el lote recibido y la preparación. Para una salsa elaborada por tandas, identifica qué lote usó cada turno y registra el destino de los sobrantes.'),
        ('Nicaragua', 'Para el gallo pinto preparado por tandas, vincula el arroz y los frijoles con la fecha de elaboración. Si se enfrían, registra por separado los tiempos de cada recipiente.'),
        ('Panamá', 'En una entrega de marisco, identifica la especie y conserva la documentación del lote. Registra temperatura y destino y comprueba los criterios locales de aceptación.'),
        ('Paraguay', 'Para una tanda de chipá, verifica las etiquetas del queso y de los ingredientes de la mezcla. Vincula cualquier cambio de marca con una revisión de la matriz de alérgenos.'),
        ('Perú', 'Antes de preparar cebiche, identifica la especie, el lote y el tratamiento del pescado. Confirma los requisitos locales y conserva la evidencia junto al documento de entrega.'),
        ('Puerto Rico', 'Comprueba si la sonda muestra °F o °C antes de registrar una lectura. Usa la tabla de conversión de la sección 3 y revisa los límites que se aplican al establecimiento.'),
        ('República Dominicana', 'Si preparas pollo por tandas, vincula cada lote con su registro de cocción y el turno de servicio. Identifica la sonda utilizada y cuándo se verificó.'),
        ('Uruguay', 'Cruza el remito de la carne con la fecha de entrada y la elaboración. Registra la temperatura de recepción y documenta cualquier devolución al proveedor.'),
        ('Venezuela', 'Para las arepas, identifica cada relleno y los utensilios que comparte con otros platos. Revisa los ingredientes y la información al cliente cuando cambie la receta.')
    ]
    fichas = [t for t in doc.tables if t.rows[-1].cells[0].text == 'Cómo adaptar tus productos']
    if len(fichas) != len(casos):
        raise ValueError('Revisar el número de fichas de país')
    for tabla, (pais, caso) in zip(fichas, casos):
        contexto = tabla._tbl.xpath('preceding-sibling::w:p[position() <= 4]//w:t/text()')
        if not any(pais in t for t in contexto):
            raise ValueError('Revisar el orden de las fichas de ' + pais)
        titulo, ejemplo = tabla.rows[-1].cells
        titulo.paragraphs[0].runs[0].text = 'Ejemplo de uso en cocina'
        ejemplo.paragraphs[0].runs[0].text = caso
    doc.core_properties.subject = 'APPCC 2027 | Fichas consultadas en octubre de 2026'
    doc.core_properties.modified = FECHA
    doc.save(out)


def finalizar(path, out):
    """Inserta únicamente los resultados. Calc nunca reescribe los originales ni sus formatos."""
    libro = path.suffix == '.xlsx'
    values = json.loads(Path(str(path)+'.json').read_text('utf8')) if libro else []
    count = 0
    with ZipFile(path) as src, ZipFile(out, 'w', compression=ZIP_DEFLATED) as dst:
        for name in src.namelist():
            data = src.read(name)
            match = re.fullmatch(r'xl/worksheets/sheet(\d+)\.xml', name)
            if name == 'docProps/core.xml':
                data = re.sub(rb'(<dcterms:modified[^>]*>).*?(</dcterms:modified>)',
                              rb'\g<1>2026-12-31T00:00:00Z\2', data)
            if match:
                tab = values[int(match.group(1))-1]
                sheet = etree.fromstring(data)
                ns = '{http://schemas.openxmlformats.org/spreadsheetml/2006/main}'
                for formula in sheet.iter(ns+'f'):
                    c = formula.getparent()
                    r, k = coordinate_to_tuple(c.get('r'))
                    v = tab[r-1][k-1]
                    if v is None or v in ('#REF!', '#N/A', '#VALUE!', '#DIV/0!', '#NAME?', '#NUM!', '#NULL!'):
                        raise ValueError(f'{path.name}, hoja {match[1]}, {c.get("r")}: {v}')
                    valor = c.find(ns+'v')
                    if valor is None:
                        valor = etree.SubElement(c, ns+'v')
                    c.set('t', 'str' if isinstance(v, str) else 'n')
                    valor.text = str(v)
                    count += 1
                data = etree.tostring(sheet, encoding='utf-8')
            from zipfile import ZipInfo
            zi = ZipInfo(name, FECHA.timetuple()[:6])
            dst.writestr(zi, data, compress_type=ZIP_DEFLATED)
    return count


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('stage', type=Path, help='Carpeta temporal, fuera de public/dl')
    parser.add_argument('--source', type=Path, help='Originales v2.0 para clones sin historial')
    parser.add_argument('--final', type=Path, help='Genera la entrega a partir de las copias ya recalculadas')
    args = parser.parse_args()
    stage = args.stage.resolve()
    if stage == (ROOT/ASSETS).resolve() or args.final and stage == args.final.resolve():
        parser.error('Usa una carpeta temporal separada de la entrega')
    stage.mkdir(exist_ok=True, parents=True)
    if args.final:
        args.final.mkdir(exist_ok=True, parents=True)
        paths = sorted(stage.glob('*.xlsx')) + sorted(stage.glob('*.docx'))
        if len(paths) != 22:
            raise ValueError('Se requieren exactamente las 21 plantillas y la guía de equivalencias')
        total = sum(finalizar(p, args.final/p.name) for p in paths)
        print(f'{len(paths)} archivos. {total} fórmulas recalculadas.')
        return
    archivos = list(originales(args.source))
    if len(archivos) != 22:
        raise ValueError('Faltan originales de la versión 2.0')
    for n, (name, data) in enumerate(archivos, 1):
        path = stage/name
        if name.endswith('.xlsx'):
            plantilla(n, data, path)
        else:
            equivalencias(data, path)
    print(f'{len(archivos)} archivos preparados para recalcular y verificar en {stage}.')


if __name__ == '__main__':
    main()
